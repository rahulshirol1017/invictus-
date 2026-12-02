-- INVICTUS TECH CLUB - Initial Supabase Schema, Constraints, RLS & RPCs
-- Target: Supabase PostgreSQL (Free Plan compatible)

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ---------------------------------------------------------------------------
-- 1. Human-readable Registration ID sequence (atomic, race-condition free)
-- ---------------------------------------------------------------------------
CREATE SEQUENCE IF NOT EXISTS public.team_registration_seq
  START WITH 1001
  INCREMENT BY 1
  NO MAXVALUE
  CACHE 1;

-- ---------------------------------------------------------------------------
-- 2. Teams Table
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.teams (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  registration_id TEXT NOT NULL UNIQUE,
  team_name TEXT NOT NULL CHECK (CHAR_LENGTH(BTRIM(team_name)) BETWEEN 2 AND 100),
  team_name_normalized TEXT GENERATED ALWAYS AS (LOWER(BTRIM(team_name))) STORED UNIQUE,
  selected_domain TEXT NOT NULL CHECK (
    selected_domain IN ('Healthcare', 'Open Innovation', 'AI/ML', 'Education')
  ),
  college_name TEXT NOT NULL CHECK (CHAR_LENGTH(BTRIM(college_name)) BETWEEN 2 AND 160),
  branch TEXT NOT NULL CHECK (CHAR_LENGTH(BTRIM(branch)) BETWEEN 2 AND 100),
  problem_statement TEXT NOT NULL CHECK (CHAR_LENGTH(BTRIM(problem_statement)) BETWEEN 10 AND 1500),
  proposed_solution TEXT NOT NULL CHECK (CHAR_LENGTH(BTRIM(proposed_solution)) BETWEEN 10 AND 2000),
  ideation_description TEXT NOT NULL CHECK (CHAR_LENGTH(BTRIM(ideation_description)) BETWEEN 15 AND 3000),
  status TEXT NOT NULL DEFAULT 'Registered' CHECK (
    status IN ('Registered', 'Under Review', 'Shortlisted', 'Not Shortlisted')
  ),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_teams_status ON public.teams (status);
CREATE INDEX IF NOT EXISTS idx_teams_domain ON public.teams (selected_domain);
CREATE INDEX IF NOT EXISTS idx_teams_created_at ON public.teams (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_teams_registration_id ON public.teams (registration_id);

-- ---------------------------------------------------------------------------
-- 3. Team Members Table (Exactly 3 members per team, 1 team leader)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.team_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  team_id UUID NOT NULL REFERENCES public.teams (id) ON DELETE CASCADE,
  full_name TEXT NOT NULL CHECK (CHAR_LENGTH(BTRIM(full_name)) BETWEEN 2 AND 100),
  email TEXT NOT NULL CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
  email_normalized TEXT GENERATED ALWAYS AS (LOWER(BTRIM(email))) STORED UNIQUE,
  mobile_number TEXT NOT NULL,
  mobile_normalized TEXT GENERATED ALWAYS AS (
    REGEXP_REPLACE(mobile_number, '[^0-9]', '', 'g')
  ) STORED UNIQUE CHECK (CHAR_LENGTH(mobile_normalized) BETWEEN 10 AND 15),
  is_team_leader BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_team_members_team_id ON public.team_members (team_id);

CREATE UNIQUE INDEX IF NOT EXISTS idx_team_members_one_leader_per_team
  ON public.team_members (team_id)
  WHERE is_team_leader = TRUE;

-- ---------------------------------------------------------------------------
-- 4. Admin Profiles Table (Linked strictly to pre-created Supabase Auth users)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.admin_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users (id) ON DELETE CASCADE,
  full_name TEXT NOT NULL CHECK (CHAR_LENGTH(BTRIM(full_name)) BETWEEN 2 AND 100),
  role TEXT NOT NULL DEFAULT 'admin' CHECK (role IN ('super_admin', 'admin')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ---------------------------------------------------------------------------
-- 5. Triggers: Updated Timestamp, Exact-3-Member Integrity, 16-Team Shortlist Cap
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at := NOW();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_teams_set_updated_at ON public.teams;
CREATE TRIGGER trg_teams_set_updated_at
  BEFORE UPDATE ON public.teams
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- Enforce at commit time that every existing team always has exactly 3 members & 1 leader
CREATE OR REPLACE FUNCTION public.verify_team_member_triplet()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
  v_team_id UUID;
  v_member_count INTEGER;
  v_leader_count INTEGER;
BEGIN
  v_team_id := COALESCE(NEW.team_id, OLD.team_id);

  IF v_team_id IS NULL THEN
    RETURN NULL;
  END IF;

  -- Skip check if parent team was cascade-deleted in this transaction
  IF NOT EXISTS (SELECT 1 FROM public.teams WHERE id = v_team_id) THEN
    RETURN NULL;
  END IF;

  SELECT
    COUNT(*),
    COUNT(*) FILTER (WHERE is_team_leader = TRUE)
  INTO v_member_count, v_leader_count
  FROM public.team_members
  WHERE team_id = v_team_id;

  IF v_member_count <> 3 THEN
    RAISE EXCEPTION 'Every team must contain exactly 3 members (found %).', v_member_count
      USING ERRCODE = 'check_violation';
  END IF;

  IF v_leader_count <> 1 THEN
    RAISE EXCEPTION 'Every team must designate exactly 1 team leader (found %).', v_leader_count
      USING ERRCODE = 'check_violation';
  END IF;

  RETURN NULL;
END;
$$;

DROP TRIGGER IF EXISTS trg_verify_team_member_triplet ON public.team_members;
CREATE CONSTRAINT TRIGGER trg_verify_team_member_triplet
  AFTER INSERT OR UPDATE OR DELETE ON public.team_members
  DEFERRABLE INITIALLY DEFERRED
  FOR EACH ROW
  EXECUTE FUNCTION public.verify_team_member_triplet();

-- Enforce maximum 16 Shortlisted teams with advisory lock against race conditions
CREATE OR REPLACE FUNCTION public.enforce_shortlist_cap()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
  v_shortlisted_count INTEGER;
BEGIN
  IF NEW.status = 'Shortlisted' AND (TG_OP = 'INSERT' OR OLD.status IS DISTINCT FROM 'Shortlisted') THEN
    PERFORM pg_advisory_xact_lock(hashtext('invictus_shortlist_cap_lock'));

    SELECT COUNT(*)
    INTO v_shortlisted_count
    FROM public.teams
    WHERE status = 'Shortlisted'
      AND id <> NEW.id;

    IF v_shortlisted_count >= 16 THEN
      RAISE EXCEPTION 'Shortlist limit reached: maximum 16 teams may be shortlisted.'
        USING ERRCODE = 'check_violation';
    END IF;
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_enforce_shortlist_cap ON public.teams;
CREATE TRIGGER trg_enforce_shortlist_cap
  BEFORE INSERT OR UPDATE OF status ON public.teams
  FOR EACH ROW
  EXECUTE FUNCTION public.enforce_shortlist_cap();

-- ---------------------------------------------------------------------------
-- 6. Admin Authorisation Helper & Row Level Security (RLS)
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_profiles ap
    WHERE ap.id = auth.uid()
      AND ap.role IN ('admin', 'super_admin')
  );
$$;

REVOKE ALL ON FUNCTION public.is_admin() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated, service_role;

ALTER TABLE public.teams ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_profiles ENABLE ROW LEVEL SECURITY;

-- Drop any legacy policies cleanly if re-running
DROP POLICY IF EXISTS "Admins can read teams" ON public.teams;
DROP POLICY IF EXISTS "Admins can update teams" ON public.teams;
DROP POLICY IF EXISTS "Admins can delete teams" ON public.teams;
DROP POLICY IF EXISTS "Admins can read team members" ON public.team_members;
DROP POLICY IF EXISTS "Admins can read own profile" ON public.admin_profiles;

-- NOTE: ZERO public/anon policies are defined for SELECT, INSERT, UPDATE, or DELETE.
-- Public registrations execute strictly through the validated register-team Edge Function.

CREATE POLICY "Admins can read teams"
  ON public.teams
  FOR SELECT
  TO authenticated
  USING (public.is_admin());

CREATE POLICY "Admins can update teams"
  ON public.teams
  FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can delete teams"
  ON public.teams
  FOR DELETE
  TO authenticated
  USING (public.is_admin());

CREATE POLICY "Admins can read team members"
  ON public.team_members
  FOR SELECT
  TO authenticated
  USING (public.is_admin());

CREATE POLICY "Admins can read own profile"
  ON public.admin_profiles
  FOR SELECT
  TO authenticated
  USING (id = auth.uid() AND public.is_admin());

-- Lock down direct privilege grants for anon
REVOKE ALL ON public.teams FROM anon;
REVOKE ALL ON public.team_members FROM anon;
REVOKE ALL ON public.admin_profiles FROM anon;

GRANT SELECT, UPDATE, DELETE ON public.teams TO authenticated;
GRANT SELECT ON public.team_members TO authenticated;
GRANT SELECT ON public.admin_profiles TO authenticated;

-- ---------------------------------------------------------------------------
-- 7. Atomic Registration RPC (Invoked ONLY by register-team Edge Function via service_role)
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.register_team_with_members(
  p_team_name TEXT,
  p_college_name TEXT,
  p_branch TEXT,
  p_selected_domain TEXT,
  p_problem_statement TEXT,
  p_proposed_solution TEXT,
  p_ideation_description TEXT,
  p_members JSONB
)
RETURNS TABLE (
  team_id UUID,
  registration_id TEXT,
  team_name TEXT,
  selected_domain TEXT,
  status TEXT,
  created_at TIMESTAMPTZ
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_team_id UUID;
  v_reg_id TEXT;
  v_created_at TIMESTAMPTZ;
  v_member JSONB;
  v_member_count INTEGER;
  v_leader_count INTEGER := 0;
  v_seq BIGINT;
BEGIN
  IF p_members IS NULL OR jsonb_typeof(p_members) <> 'array' THEN
    RAISE EXCEPTION 'Team members payload must be an array.' USING ERRCODE = 'invalid_parameter_value';
  END IF;

  v_member_count := jsonb_array_length(p_members);
  IF v_member_count <> 3 THEN
    RAISE EXCEPTION 'Exactly 3 team members are required.' USING ERRCODE = 'check_violation';
  END IF;

  -- Check leader count before inserting
  FOR v_member IN SELECT * FROM jsonb_array_elements(p_members)
  LOOP
    IF COALESCE((v_member ->> 'is_team_leader')::BOOLEAN, FALSE) THEN
      v_leader_count := v_leader_count + 1;
    END IF;
  END LOOP;

  IF v_leader_count <> 1 THEN
    RAISE EXCEPTION 'Exactly 1 member must be designated as team leader.' USING ERRCODE = 'check_violation';
  END IF;

  -- Generate unique human-readable registration ID atomically (never capped at 16!)
  v_seq := nextval('public.team_registration_seq');
  v_reg_id := 'INV-' || LPAD(v_seq::TEXT, 4, '0');

  INSERT INTO public.teams (
    registration_id,
    team_name,
    selected_domain,
    college_name,
    branch,
    problem_statement,
    proposed_solution,
    ideation_description,
    status
  )
  VALUES (
    v_reg_id,
    BTRIM(p_team_name),
    BTRIM(p_selected_domain),
    BTRIM(p_college_name),
    BTRIM(p_branch),
    BTRIM(p_problem_statement),
    BTRIM(p_proposed_solution),
    BTRIM(p_ideation_description),
    'Registered'
  )
  RETURNING id, public.teams.created_at
  INTO v_team_id, v_created_at;

  INSERT INTO public.team_members (
    team_id,
    full_name,
    email,
    mobile_number,
    is_team_leader
  )
  SELECT
    v_team_id,
    BTRIM(m ->> 'full_name'),
    LOWER(BTRIM(m ->> 'email')),
    REGEXP_REPLACE(m ->> 'mobile_number', '[^0-9]', '', 'g'),
    COALESCE((m ->> 'is_team_leader')::BOOLEAN, FALSE)
  FROM jsonb_array_elements(p_members) AS m;

  RETURN QUERY
  SELECT
    v_team_id,
    v_reg_id,
    BTRIM(p_team_name),
    BTRIM(p_selected_domain),
    'Registered'::TEXT,
    v_created_at;
END;
$$;

REVOKE ALL ON FUNCTION public.register_team_with_members(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, JSONB) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.register_team_with_members(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, JSONB) TO service_role;

-- ---------------------------------------------------------------------------
-- 8. Admin Status Update RPC (Race-condition safe shortlist enforcement)
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.admin_update_team_status(
  p_team_id UUID,
  p_new_status TEXT
)
RETURNS TABLE (
  id UUID,
  registration_id TEXT,
  status TEXT,
  updated_at TIMESTAMPTZ,
  shortlisted_count BIGINT
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_updated public.teams%ROWTYPE;
  v_shortlisted BIGINT;
BEGIN
  IF p_new_status NOT IN ('Registered', 'Under Review', 'Shortlisted', 'Not Shortlisted') THEN
    RAISE EXCEPTION 'Invalid registration status: %', p_new_status
      USING ERRCODE = 'invalid_parameter_value';
  END IF;

  -- Lock shortlist transitions across concurrent admin sessions
  PERFORM pg_advisory_xact_lock(hashtext('invictus_shortlist_cap_lock'));

  UPDATE public.teams AS t
  SET status = p_new_status
  WHERE t.id = p_team_id
  RETURNING t.*
  INTO v_updated;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Team record not found.' USING ERRCODE = 'no_data_found';
  END IF;

  SELECT COUNT(*) INTO v_shortlisted
  FROM public.teams
  WHERE public.teams.status = 'Shortlisted';

  RETURN QUERY
  SELECT
    v_updated.id,
    v_updated.registration_id,
    v_updated.status,
    v_updated.updated_at,
    v_shortlisted;
END;
$$;

REVOKE ALL ON FUNCTION public.admin_update_team_status(UUID, TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_update_team_status(UUID, TEXT) TO service_role;
