CREATE TABLE public.lesson_cache (
  cache_key text PRIMARY KEY,
  sentences jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.lesson_cache TO service_role;
ALTER TABLE public.lesson_cache ENABLE ROW LEVEL SECURITY;
CREATE POLICY "No direct client access to lesson_cache" ON public.lesson_cache FOR SELECT TO authenticated USING (false);