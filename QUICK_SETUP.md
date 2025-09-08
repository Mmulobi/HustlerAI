# Quick Supabase Setup Guide

## The Error You Encountered

The error you got:
```
ERROR: 23503: insert or update on table "profiles" violates foreign key constraint "profiles_id_fkey"
DETAIL: Key (id)=(00000000-0000-0000-0000-000000000000) is not present in table "users".
```

This happened because the original schema tried to insert sample data with a UUID that doesn't exist in the `auth.users` table.

## Quick Fix

### Step 1: Use the Basic Setup
Instead of using `supabase-schema.sql`, use `supabase-basic-setup.sql`:

1. Go to your Supabase dashboard
2. Click **SQL Editor** → **New Query**
3. Copy the contents of `supabase-basic-setup.sql`
4. Paste and run it

This will create the essential tables without any sample data.

### Step 2: Test Your Setup
1. Run `npm run dev` in your project
2. Try to sign up with a new account
3. Check your Supabase dashboard to see if the user and profile were created

### Step 3: Add Extended Features (Optional)
If you want the full functionality (transactions, products, customers), run `supabase-extended-setup.sql` after the basic setup.

## What Each File Does

- **`supabase-basic-setup.sql`**: Creates profiles and business_data tables (essential for authentication)
- **`supabase-extended-setup.sql`**: Adds transactions, products, and customers tables (for full app functionality)
- **`supabase-schema.sql`**: Complete schema (use this only if you skip the sample data insertion)

## Environment Variables

Make sure your `.env` file has:
```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

## That's It!

Your authentication should now work properly. Users will be able to sign up and sign in, and their profiles will be created automatically in the database.
