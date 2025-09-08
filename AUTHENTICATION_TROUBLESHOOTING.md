# Authentication Troubleshooting Guide

## The Issue You're Experiencing

The console logs you're seeing:
```
Auth state change: SIGNED_IN 85235a41-0b6b-40f3-a3d2-cf2657c18229
authService.ts:246 User signed in, fetching profile...
```

These logs are **NORMAL** and indicate that authentication is working correctly. The issue is likely that the user profile doesn't exist in the database or there are configuration problems.

## Root Causes & Solutions

### 1. Missing Environment Variables (Most Likely)

**Problem**: Your `.env` file is empty or not properly configured.

**Solution**: Create a `.env` file in your project root with:
```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

**To get these values:**
1. Go to [supabase.com](https://supabase.com) and create a new project
2. In your project dashboard, go to **Settings > API**
3. Copy your **Project URL** and **anon public key**
4. Replace the placeholder values in your `.env` file

### 2. Database Schema Not Set Up

**Problem**: The database tables don't exist.

**Solution**: Run the SQL commands from `supabase-minimal-setup.sql` in your Supabase SQL editor:
1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor**
3. Copy and paste the contents of `supabase-minimal-setup.sql`
4. Click **Run** to execute the commands

### 3. User Profile Missing

**Problem**: User exists in Supabase Auth but doesn't have a profile in the `profiles` table.

**Solution**: The updated code now automatically creates a profile if one doesn't exist. If this still fails, manually create a profile:

```sql
INSERT INTO profiles (id, email, full_name, business_name, business_type, phone_number, location)
VALUES ('85235a41-0b6b-40f3-a3d2-cf2657c18229', 'user@example.com', 'User Name', '', '', '', '');
```

### 4. Authentication Settings

**Problem**: Email authentication is not enabled.

**Solution**: In your Supabase dashboard:
1. Go to **Authentication > Settings**
2. Under **Auth Providers**, ensure **Email** is enabled
3. Configure your email settings if needed

## Debugging Steps

### Step 1: Check Environment Variables
Open your browser's developer console and look for:
- ✅ `Supabase environment variables configured` (good)
- ❌ `Supabase environment variables not configured!` (needs fixing)

### Step 2: Check Database Connection
Look for these error messages in the console:
- `Error fetching profile:` - Database connection issue
- `Profile error details:` - Specific database error information

### Step 3: Check User Profile
The system will now automatically:
1. Try to fetch the user profile
2. If not found, create a new profile automatically
3. Log detailed error information if creation fails

## Updated Error Messages

The authentication service now provides detailed error messages:

```
Error in auth state change: [error details]
This usually means:
1. User profile does not exist in the database
2. Database connection issues  
3. Missing environment variables (VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY)
4. Database schema not properly set up
```

## Testing the Fix

1. **Set up your `.env` file** with proper Supabase credentials
2. **Run the database schema** in Supabase SQL editor
3. **Restart your development server** (`npm run dev`)
4. **Try signing in again**
5. **Check the console** for the new detailed error messages

## Common Error Codes

- `PGRST116`: No rows found (profile doesn't exist)
- `42501`: Permission denied (RLS policy issue)
- `42P01`: Relation does not exist (table doesn't exist)

## Still Having Issues?

If you're still experiencing problems after following these steps:

1. Check the browser console for the new detailed error messages
2. Verify your Supabase project is active and accessible
3. Ensure your database schema is properly set up
4. Check that RLS policies are correctly configured

The enhanced error handling will now provide much more specific information about what's going wrong.
