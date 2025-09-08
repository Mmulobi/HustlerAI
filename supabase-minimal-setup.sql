-- Minimal Supabase Setup for HustleAI
-- This creates only the essential tables needed for authentication

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL,
    business_name TEXT DEFAULT '',
    business_type TEXT DEFAULT '',
    phone_number TEXT DEFAULT '',
    location TEXT DEFAULT '',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create business_data table
CREATE TABLE IF NOT EXISTS business_data (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
    sales_data JSONB DEFAULT '{}',
    expenses_data JSONB DEFAULT '{}',
    products_data JSONB DEFAULT '{}',
    customers_data JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS (Row Level Security)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE business_data ENABLE ROW LEVEL SECURITY;

-- Create basic RLS policies
CREATE POLICY "Users can view own profile" ON profiles
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
    FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON profiles
    FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can view own business data" ON business_data
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update own business data" ON business_data
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own business data" ON business_data
    FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Create function for automatic timestamp updates
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for automatic timestamp updates
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_business_data_updated_at BEFORE UPDATE ON business_data
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Create function to automatically create business_data when a profile is created
CREATE OR REPLACE FUNCTION create_business_data_for_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO business_data (user_id, sales_data, expenses_data, products_data, customers_data)
    VALUES (NEW.id, '{}', '{}', '{}', '{}');
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to automatically create business_data when a profile is created
CREATE TRIGGER create_business_data_trigger
    AFTER INSERT ON profiles
    FOR EACH ROW
    EXECUTE FUNCTION create_business_data_for_new_user();
