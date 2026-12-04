CREATE TABLE public.friend_cards (user_id uuid PRIMARY KEY, code uuid NOT NULL UNIQUE DEFAULT gen_random_uuid(), name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 24), avatar text NOT NULL DEFAULT 'bear');
GRANT SELECT ON public.friend_cards TO authenticated;
GRANT ALL ON public.friend_cards TO service_role;
ALTER TABLE public.friend_cards ENABLE ROW LEVEL SECURITY;
CREATE POLICY own_card ON public.friend_cards FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE TABLE public.friend_requests (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), sender uuid NOT NULL, recipient uuid NOT NULL, status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','accepted')), created_at timestamptz NOT NULL DEFAULT now(), CHECK (sender <> recipient));
CREATE UNIQUE INDEX friend_pair_unique ON public.friend_requests (least(sender, recipient), greatest(sender, recipient));
GRANT SELECT ON public.friend_requests TO authenticated;
GRANT ALL ON public.friend_requests TO service_role;
ALTER TABLE public.friend_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY own_friendships ON public.friend_requests FOR SELECT TO authenticated USING (auth.uid() IN (sender, recipient));
CREATE OR REPLACE FUNCTION public.manage_friends(action text, target uuid DEFAULT NULL, display_name text DEFAULT 'Learner', avatar_code text DEFAULT 'bear') RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE me uuid := auth.uid(); other_id uuid; result jsonb;
BEGIN
IF me IS NULL THEN RAISE EXCEPTION 'Sign in required'; END IF;
IF action = 'register' THEN
INSERT INTO public.friend_cards(user_id,name,avatar) VALUES(me,left(display_name,24),avatar_code) ON CONFLICT (user_id) DO UPDATE SET name = excluded.name, avatar = excluded.avatar;
ELSIF action = 'request' THEN
SELECT user_id INTO other_id FROM public.friend_cards WHERE code = target;
IF other_id IS NULL OR other_id = me THEN RAISE EXCEPTION 'Invalid friend code'; END IF;
INSERT INTO public.friend_requests(sender,recipient) VALUES(me,other_id) ON CONFLICT DO NOTHING;
ELSIF action = 'accept' THEN
UPDATE public.friend_requests SET status = 'accepted' WHERE id = target AND recipient = me AND status = 'pending';
IF NOT FOUND THEN RAISE EXCEPTION 'Request unavailable'; END IF;
ELSIF action = 'remove' THEN
DELETE FROM public.friend_requests WHERE id = target AND me IN(sender,recipient);
ELSIF action <> 'list' THEN RAISE EXCEPTION 'Invalid action'; END IF;
SELECT jsonb_build_object('code',(SELECT code FROM public.friend_cards WHERE user_id = me),'items',coalesce((SELECT jsonb_agg(jsonb_build_object('id',r.id,'incoming',r.recipient=me,'status',r.status,'name',c.name,'avatar',c.avatar)) FROM public.friend_requests r JOIN public.friend_cards c ON c.user_id = CASE WHEN r.sender = me THEN r.recipient ELSE r.sender END WHERE me IN(r.sender,r.recipient)), '[]'::jsonb)) INTO result;
RETURN result;
END $$;
REVOKE ALL ON FUNCTION public.manage_friends(text,uuid,text,text) FROM public,anon;
GRANT EXECUTE ON FUNCTION public.manage_friends(text,uuid,text,text) TO authenticated,service_role;