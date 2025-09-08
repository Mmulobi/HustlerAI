-- Quick fix to create profile for existing user
-- Replace '85235a41-0b6b-40f3-a3d2-cf2657c18229' with your actual user ID from the console logs

-- First, check if the user exists in auth.users
SELECT id, email FROM auth.users WHERE id = '85235a41-0b6b-40f3-a3d2-cf2657c18229';

-- Create profile for the user (replace with your actual email)
INSERT INTO profiles (id, email, full_name, business_name, business_type, phone_number, location)
VALUES (
    '85235a41-0b6b-40f3-a3d2-cf2657c18229',
    'your-email@example.com',  -- Replace with your actual email
    'Your Name',               -- Replace with your actual name
    'Your Business',           -- Replace with your business name
    'vegetable_vendor',        -- Replace with your business type
    '+254 700 000 000',        -- Replace with your phone
    'Nairobi, Kenya'           -- Replace with your location
) ON CONFLICT (id) DO UPDATE SET
    email = EXCLUDED.email,
    full_name = EXCLUDED.full_name,
    business_name = EXCLUDED.business_name,
    business_type = EXCLUDED.business_type,
    phone_number = EXCLUDED.phone_number,
    location = EXCLUDED.location;

-- Create business data for the user
INSERT INTO business_data (user_id, sales_data, expenses_data, products_data, customers_data)
VALUES (
    '85235a41-0b6b-40f3-a3d2-cf2657c18229',
    '{}',
    '{}',
    '{}',
    '{}'
) ON CONFLICT (user_id) DO NOTHING;

-- Verify the profile was created
SELECT * FROM profiles WHERE id = '85235a41-0b6b-40f3-a3d2-cf2657c18229';
SELECT * FROM business_data WHERE user_id = '85235a41-0b6b-40f3-a3d2-cf2657c18229';
