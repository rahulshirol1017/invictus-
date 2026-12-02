-- INVICTUS TECH CLUB - Security & Search Path Hardening Migration
-- Non-destructive: tightens function EXECUTE grants, pins search_path on trigger
-- functions, and optimises admin_profiles RLS initplan without modifying tables or data.

-- 1. Restrict admin_update_team_status strictly to service_role (revoke from authenticated)
REVOKE ALL ON FUNCTION public.admin_update_team_status(UUID, TEXT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_update_team_status(UUID, TEXT) TO service_role;

-- 2. Revoke public anon EXECUTE on is_admin() while preserving authenticated RLS usage
REVOKE ALL ON FUNCTION public.is_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated, service_role;

-- 3. Pin immutable search_path on trigger functions
ALTER FUNCTION public.set_updated_at() SET search_path = public;
ALTER FUNCTION public.verify_team_member_triplet() SET search_path = public;
ALTER FUNCTION public.enforce_shortlist_cap() SET search_path = public;

-- 4. Optimise admin_profiles RLS policy evaluation with (SELECT auth.uid())
DROP POLICY IF EXISTS "Admins can read own profile" ON public.admin_profiles;
CREATE POLICY "Admins can read own profile"
  ON public.admin_profiles
  FOR SELECT
  TO authenticated
  USING (id = (SELECT auth.uid()) AND public.is_admin());
