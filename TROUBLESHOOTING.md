# Troubleshooting Dashboard Loading Issues

## Problem: Dashboard Stuck on Loading Screen

If you're experiencing the dashboard getting stuck on "Loading your business dashboard..." after successful login, here are the steps to diagnose and fix the issue.

## Quick Diagnosis

1. **Open Browser Developer Tools** (F12)
2. **Check the Console tab** for error messages
3. **Look for the debug panel** in the top-right corner (shows auth status)

## Common Causes & Solutions

### 1. Database Schema Not Set Up

**Symptoms:** Console shows "Profile not found" or "Failed to fetch user profile"

**Solution:**
1. Go to your Supabase dashboard
2. Run the SQL from `supabase-minimal-setup.sql`
3. This creates the essential tables for authentication

### 2. Missing Environment Variables

**Symptoms:** Console shows "Invalid API key" or connection errors

**Solution:**
1. Check your `.env` file exists
2. Verify your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```

### 3. Profile Creation Issues

**Symptoms:** User exists in auth.users but not in profiles table

**Solution:**
The app now automatically creates missing profiles, but you can manually create one:

```sql
-- In Supabase SQL Editor, replace 'user-id-here' with actual user ID
INSERT INTO profiles (id, email, full_name, business_name, business_type, phone_number, location)
VALUES (
    'user-id-here',
    'user@example.com',
    'User Name',
    '',
    '',
    '',
    ''
);
```

### 4. RLS (Row Level Security) Issues

**Symptoms:** Permission denied errors

**Solution:**
Make sure RLS policies are set up correctly by running the minimal setup SQL.

## Debug Steps

### Step 1: Check Console Logs

Look for these messages in the browser console:
- "Initializing auth..."
- "Current user: [email]"
- "Auth state change: [event]"
- Any error messages

### Step 2: Check Network Tab

1. Open Developer Tools → Network tab
2. Try logging in again
3. Look for failed requests to Supabase
4. Check if requests return 200 status codes

### Step 3: Check Supabase Dashboard

1. Go to your Supabase project dashboard
2. Check **Authentication** → **Users** - is your user there?
3. Check **Table Editor** → **profiles** - is there a profile for your user?
4. Check **Table Editor** → **business_data** - is there business data for your user?

### Step 4: Test Database Connection

Run this in Supabase SQL Editor to test:

```sql
-- Check if tables exist
SELECT table_name FROM information_schema.tables 
WHERE table_schema = 'public' 
AND table_name IN ('profiles', 'business_data');

-- Check if your user has a profile (replace with your email)
SELECT * FROM profiles WHERE email = 'your-email@example.com';
```

## Manual Fixes

### Fix 1: Reset Authentication State

If the app is stuck, try:
1. Clear browser storage (localStorage, sessionStorage)
2. Refresh the page
3. Try logging in again

### Fix 2: Create Missing Profile Manually

If the automatic profile creation fails:

```sql
-- Get your user ID from auth.users
SELECT id, email FROM auth.users WHERE email = 'your-email@example.com';

-- Create profile (replace with actual values)
INSERT INTO profiles (id, email, full_name, business_name, business_type, phone_number, location)
VALUES (
    'your-user-id-here',
    'your-email@example.com',
    'Your Name',
    'Your Business',
    'vegetable_vendor',
    '+254 700 000 000',
    'Nairobi, Kenya'
);

-- Create business data
INSERT INTO business_data (user_id, sales_data, expenses_data, products_data, customers_data)
VALUES (
    'your-user-id-here',
    '{}',
    '{}',
    '{}',
    '{}'
);
```

### Fix 3: Check RLS Policies

Make sure these policies exist:

```sql
-- Check existing policies
SELECT * FROM pg_policies WHERE tablename IN ('profiles', 'business_data');

-- If missing, create them
CREATE POLICY "Users can view own profile" ON profiles
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
    FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON profiles
    FOR INSERT WITH CHECK (auth.uid() = id);
```

## Prevention

To avoid this issue in the future:

1. **Always run the database setup** before testing authentication
2. **Check environment variables** are correct
3. **Monitor console logs** during development
4. **Test with a fresh user account** if issues persist

## Still Having Issues?

If none of these solutions work:

1. **Check the debug panel** in the top-right corner
2. **Share the console error messages**
3. **Verify your Supabase project is active**
4. **Try creating a new Supabase project** and starting fresh

The debug panel will show you exactly what's happening with the authentication state, making it easier to identify the root cause.
