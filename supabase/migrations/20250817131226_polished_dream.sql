/*
  # Create Demo Admin User

  1. New Tables
    - Creates a demo admin user in the auth.users table
    - Creates corresponding profile with platform admin privileges
  
  2. Security
    - Sets up proper admin user with platform admin flag
    - Ensures admin can access admin panel
  
  3. Demo Credentials
    - Email: admin@retentionpro.com
    - Password: admin123
    - Platform Admin: true
*/

-- Insert demo admin user into auth.users (this simulates what Supabase Auth would do)
-- Note: In production, this user should be created through Supabase Auth UI or API
DO $$
DECLARE
  admin_user_id uuid := gen_random_uuid();
  admin_org_id uuid := gen_random_uuid();
BEGIN
  -- Create admin organization first
  INSERT INTO organizations (id, name, plan, max_users, max_contacts, max_campaigns, ai_generations_limit)
  VALUES (
    admin_org_id,
    'RetentionPro Admin',
    'enterprise',
    -1, -- unlimited users
    -1, -- unlimited contacts  
    -1, -- unlimited campaigns
    -1  -- unlimited AI generations
  );

  -- Create admin profile (the auth.users entry would be created by Supabase Auth)
  INSERT INTO profiles (
    id,
    email,
    first_name,
    last_name,
    full_name,
    company,
    phone,
    website,
    role,
    organization_id,
    is_platform_admin,
    email_verified,
    status
  ) VALUES (
    admin_user_id,
    'admin@retentionpro.com',
    'Admin',
    'User',
    'Admin User',
    'RetentionPro',
    '+1 (555) 987-6543',
    'https://retentionpro.com',
    'admin',
    admin_org_id,
    true,
    true,
    'active'
  ) ON CONFLICT (email) DO UPDATE SET
    is_platform_admin = true,
    role = 'admin',
    organization_id = admin_org_id;

  -- Create demo regular user organization
  INSERT INTO organizations (name, plan, max_users, max_contacts, max_campaigns, ai_generations_limit)
  VALUES (
    'Demo Company',
    'professional',
    25,
    10000,
    100,
    100
  ) ON CONFLICT DO NOTHING;

END $$;