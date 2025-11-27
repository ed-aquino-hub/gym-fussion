-- Fix 1: Add explicit DENY policy for unauthenticated access to profiles table
CREATE POLICY "Deny public access to profiles"
ON public.profiles
FOR SELECT
TO anon
USING (false);

-- Fix 2: Create security definer function to check active membership
CREATE OR REPLACE FUNCTION public.has_active_membership(user_uuid UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_memberships
    WHERE user_id = user_uuid
      AND status = 'active'
      AND end_date > NOW()
  );
$$;

-- Fix 3: Drop old permissive qr_codes policy
DROP POLICY IF EXISTS "Authenticated users can view QR codes" ON public.qr_codes;

-- Create new restrictive policy that checks membership and age
CREATE POLICY "Members can view QR codes"
ON public.qr_codes
FOR SELECT
TO authenticated
USING (
  public.has_active_membership(auth.uid())
  AND (
    required_age IS NULL 
    OR required_age <= (SELECT age FROM public.profiles WHERE id = auth.uid())
  )
);