-- Test if database tables exist and are accessible

-- Check if tables exist
SELECT table_name FROM information_schema.tables 
WHERE table_schema = 'public' 
AND table_name IN ('profiles', 'business_data')
ORDER BY table_name;

-- Check if RLS is enabled
SELECT schemaname, tablename, rowsecurity 
FROM pg_tables 
WHERE tablename IN ('profiles', 'business_data');

-- Check if policies exist
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual 
FROM pg_policies 
WHERE tablename IN ('profiles', 'business_data');

-- Test if we can see auth.users (should work)
SELECT COUNT(*) as user_count FROM auth.users;

-- Test if we can see profiles (might fail due to RLS)
SELECT COUNT(*) as profile_count FROM profiles;
