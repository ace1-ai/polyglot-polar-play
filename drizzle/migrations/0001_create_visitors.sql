CREATE TABLE public.visitors (id uuid PRIMARY KEY, created_at timestamptz NOT NULL DEFAULT now());
GRANT ALL ON public.visitors TO service_role;
ALTER TABLE public.visitors ENABLE ROW LEVEL SECURITY;
CREATE POLICY "No direct client access to visitors" ON public.visitors FOR SELECT TO authenticated USING (false);