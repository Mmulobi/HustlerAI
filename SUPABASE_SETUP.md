# Supabase Setup Guide for HustleAI

This guide will help you set up Supabase as the backend for your HustleAI application.

## Prerequisites

- A Supabase account (sign up at [supabase.com](https://supabase.com))
- Node.js and npm installed
- Your HustleAI project cloned locally

## Step 1: Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign in
2. Click "New Project"
3. Choose your organization
4. Enter project details:
   - **Name**: `hustleai` (or your preferred name)
   - **Database Password**: Choose a strong password
   - **Region**: Choose the region closest to your users
5. Click "Create new project"
6. Wait for the project to be created (this may take a few minutes)

## Step 2: Get Your Project Credentials

1. In your Supabase dashboard, go to **Settings** > **API**
2. Copy the following values:
   - **Project URL** (looks like: `https://your-project-id.supabase.co`)
   - **anon public** key (starts with `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`)

## Step 3: Set Up Environment Variables

1. In your HustleAI project root, create a `.env` file:
   ```bash
   touch .env
   ```

2. Add your Supabase credentials to the `.env` file:
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```

3. Make sure `.env` is in your `.gitignore` file to keep credentials secure

## Step 4: Set Up the Database Schema

### Option A: Basic Setup (Recommended for first-time setup)

1. In your Supabase dashboard, go to **SQL Editor**
2. Click "New Query"
3. Copy the contents of `supabase-basic-setup.sql` from your project
4. Paste it into the SQL editor
5. Click "Run" to execute the basic schema creation

This will create:
- `profiles` table for user information
- `business_data` table for business analytics
- Basic Row Level Security (RLS) policies
- Automatic triggers and functions

### Option B: Extended Setup (For full functionality)

After completing the basic setup, you can add more features:

1. In your Supabase dashboard, go to **SQL Editor**
2. Click "New Query"
3. Copy the contents of `supabase-extended-setup.sql` from your project
4. Paste it into the SQL editor
5. Click "Run" to execute the extended schema creation

This will add:
- `transactions` table for transaction history
- `products` table for product management
- `customers` table for customer management
- Additional RLS policies and indexes

### Option C: Complete Setup (Advanced)

If you want to set up everything at once, use `supabase-schema.sql` (but skip the sample data insertion at the end).

## Step 5: Configure Authentication

1. In your Supabase dashboard, go to **Authentication** > **Settings**
2. Under **General**, make sure:
   - **Enable email confirmations** is checked
   - **Enable email change confirmations** is checked
3. Under **URL Configuration**, set:
   - **Site URL**: `http://localhost:5173` (for development)
   - **Redirect URLs**: Add `http://localhost:5173/**`

## Step 6: Test the Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser to `http://localhost:5173`
4. Try to sign up with a new account
5. Check your Supabase dashboard to see if the user was created

## Step 7: Production Setup

When deploying to production:

1. Update your Supabase project settings:
   - **Site URL**: Your production domain
   - **Redirect URLs**: Add your production domain

2. Update your environment variables with production values

3. Consider setting up:
   - Custom SMTP for email authentication
   - Domain verification
   - SSL certificates

## Database Schema Overview

### Tables Created:

1. **profiles**: User profile information
   - `id`: UUID (references auth.users)
   - `email`: User's email
   - `full_name`: User's full name
   - `business_name`: Business name
   - `business_type`: Type of business
   - `phone_number`: Contact number
   - `location`: Business location

2. **business_data**: Aggregated business analytics
   - `user_id`: References profiles.id
   - `sales_data`: JSON data for sales analytics
   - `expenses_data`: JSON data for expenses
   - `products_data`: JSON data for products
   - `customers_data`: JSON data for customers

3. **transactions**: Individual transaction records
   - `user_id`: References profiles.id
   - `type`: 'sale', 'expense', or 'income'
   - `amount`: Transaction amount
   - `description`: Transaction description
   - `category`: Transaction category
   - `customer_name`: Customer name (if applicable)
   - `payment_method`: Payment method used

4. **products**: Product catalog
   - `user_id`: References profiles.id
   - `name`: Product name
   - `category`: Product category
   - `current_price`: Current selling price
   - `cost_price`: Cost price
   - `stock_quantity`: Available stock
   - `unit`: Unit of measurement

5. **customers**: Customer information
   - `user_id`: References profiles.id
   - `name`: Customer name
   - `phone_number`: Contact number
   - `email`: Email address
   - `location`: Customer location
   - `total_purchases`: Total amount purchased
   - `last_purchase_date`: Date of last purchase

## Security Features

- **Row Level Security (RLS)**: Users can only access their own data
- **Automatic timestamps**: Created/updated timestamps are managed automatically
- **Data validation**: Database constraints ensure data integrity
- **Secure authentication**: Supabase handles all authentication securely

## Troubleshooting

### Common Issues:

1. **"Invalid API key" error**:
   - Check that your environment variables are correct
   - Make sure you're using the anon key, not the service role key

2. **"User not found" error**:
   - Check that the user exists in the auth.users table
   - Verify that the profile was created successfully

3. **"Permission denied" error**:
   - Check that RLS policies are set up correctly
   - Verify that the user is authenticated

4. **Database connection issues**:
   - Check your internet connection
   - Verify your Supabase project is active
   - Check for any firewall restrictions

5. **Foreign key constraint error** (like the one you encountered):
   ```
   ERROR: 23503: insert or update on table "profiles" violates foreign key constraint "profiles_id_fkey"
   DETAIL: Key (id)=(00000000-0000-0000-0000-000000000000) is not present in table "users".
   ```
   - This happens when trying to insert sample data with a UUID that doesn't exist in auth.users
   - **Solution**: Use the `supabase-basic-setup.sql` file instead, which doesn't include sample data
   - Profiles will be created automatically when users sign up through your application

6. **Schema already exists error**:
   - If you get errors about tables already existing, you can safely ignore them
   - The `CREATE TABLE IF NOT EXISTS` statements will skip existing tables

### Getting Help:

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase Discord Community](https://discord.supabase.com)
- [Supabase GitHub Issues](https://github.com/supabase/supabase/issues)

## Next Steps

Once your Supabase setup is complete, you can:

1. Customize the database schema for your specific needs
2. Set up email templates for authentication
3. Configure additional authentication providers (Google, Facebook, etc.)
4. Set up real-time subscriptions for live data updates
5. Implement data backup and recovery strategies
