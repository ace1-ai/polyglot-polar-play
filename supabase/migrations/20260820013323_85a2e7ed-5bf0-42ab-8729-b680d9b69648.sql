CREATE TABLE public.chat_messages (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  author_id uuid NOT NULL,
  name text NOT NULL,
  flag text NOT NULL DEFAULT '🐻‍❄️',
  body text NOT NULL,
  likes integer NOT NULL DEFAULT 0,
  reports integer NOT NULL DEFAULT 0,
  hidden boolean NOT NULL DEFAULT false,
  created_at timestamp with time zone NOT NULL DEFAULT now()
);
GRANT ALL ON public.chat_messages TO service_role;
ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "No direct client access to chat_messages" ON public.chat_messages FOR SELECT TO authenticated USING (false);
CREATE INDEX chat_messages_created_at_idx ON public.chat_messages (created_at DESC);

CREATE TABLE public.chat_reactions (
  message_id uuid NOT NULL REFERENCES public.chat_messages(id) ON DELETE CASCADE,
  actor_id uuid NOT NULL,
  kind text NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  PRIMARY KEY (message_id, actor_id, kind)
);
GRANT ALL ON public.chat_reactions TO service_role;
ALTER TABLE public.chat_reactions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "No direct client access to chat_reactions" ON public.chat_reactions FOR SELECT TO authenticated USING (false);

CREATE TABLE public.chat_bans (
  user_id uuid NOT NULL PRIMARY KEY,
  until timestamp with time zone NOT NULL,
  reason text NOT NULL DEFAULT 'report',
  created_at timestamp with time zone NOT NULL DEFAULT now()
);
GRANT ALL ON public.chat_bans TO service_role;
ALTER TABLE public.chat_bans ENABLE ROW LEVEL SECURITY;
CREATE POLICY "No direct client access to chat_bans" ON public.chat_bans FOR SELECT TO authenticated USING (false);