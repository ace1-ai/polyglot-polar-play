CREATE TABLE public.players (
  id uuid NOT NULL PRIMARY KEY,
  name text NOT NULL,
  flag text NOT NULL DEFAULT '🐻‍❄️',
  xp integer NOT NULL DEFAULT 0,
  streak integer NOT NULL DEFAULT 0,
  learning text,
  last_seen timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX players_last_seen_idx ON public.players (last_seen DESC);
CREATE INDEX players_xp_idx ON public.players (xp DESC);

GRANT ALL ON public.players TO service_role;

ALTER TABLE public.players ENABLE ROW LEVEL SECURITY;

CREATE POLICY "No direct client access to players"
  ON public.players FOR SELECT TO authenticated
  USING (false);