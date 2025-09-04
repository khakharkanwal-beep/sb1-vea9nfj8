/*
  # Create users and authentication system

  1. New Tables
    - `profiles` - User profile information linked to Supabase auth
    - `organizations` - Company/organization data
    - `user_roles` - Role-based access control
    - `contacts` - User-specific contact database
    - `campaigns` - User-specific campaigns
    - `integrations` - User-specific integration configurations
    - `contact_lists` - User-specific contact lists
    - `sequences` - User-specific automation sequences
    - `templates` - User-specific templates
    - `analytics_events` - User-specific analytics tracking

  2. Security
    - Enable RLS on all tables
    - Add policies for user data isolation
    - Admin-only access for platform management
    - Proper foreign key relationships

  3. Admin System
    - Separate admin authentication
    - Platform-wide admin access
    - User management capabilities
*/

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Organizations table (companies)
CREATE TABLE IF NOT EXISTS organizations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  domain text,
  plan text DEFAULT 'free' CHECK (plan IN ('free', 'starter', 'professional', 'enterprise')),
  subscription_status text DEFAULT 'active' CHECK (subscription_status IN ('active', 'cancelled', 'expired', 'trial')),
  max_users integer DEFAULT 1,
  max_contacts integer DEFAULT 1000,
  max_campaigns integer DEFAULT 10,
  ai_generations_used integer DEFAULT 0,
  ai_generations_limit integer DEFAULT 5,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE organizations ENABLE ROW LEVEL SECURITY;

-- Profiles table (extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  first_name text,
  last_name text,
  full_name text,
  company text,
  phone text,
  website text,
  role text DEFAULT 'user' CHECK (role IN ('user', 'admin', 'marketing', 'sales', 'tech')),
  organization_id uuid REFERENCES organizations(id) ON DELETE CASCADE,
  is_platform_admin boolean DEFAULT false,
  email_verified boolean DEFAULT false,
  status text DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'suspended')),
  last_login timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Contacts table (user-specific)
CREATE TABLE IF NOT EXISTS contacts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  organization_id uuid REFERENCES organizations(id) ON DELETE CASCADE NOT NULL,
  email text NOT NULL,
  first_name text,
  last_name text,
  full_name text,
  phone text,
  company text,
  website text,
  tags text[] DEFAULT '{}',
  custom_fields jsonb DEFAULT '{}',
  source text DEFAULT 'manual',
  status text DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'unsubscribed')),
  email_subscribed boolean DEFAULT true,
  sms_subscribed boolean DEFAULT false,
  push_subscribed boolean DEFAULT false,
  whatsapp_subscribed boolean DEFAULT false,
  last_activity timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(email, organization_id)
);

ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;

-- Contact lists table
CREATE TABLE IF NOT EXISTS contact_lists (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  organization_id uuid REFERENCES organizations(id) ON DELETE CASCADE NOT NULL,
  name text NOT NULL,
  description text,
  type text DEFAULT 'static' CHECK (type IN ('static', 'dynamic')),
  conditions jsonb DEFAULT '{}',
  contact_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE contact_lists ENABLE ROW LEVEL SECURITY;

-- Campaigns table (user-specific)
CREATE TABLE IF NOT EXISTS campaigns (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  organization_id uuid REFERENCES organizations(id) ON DELETE CASCADE NOT NULL,
  name text NOT NULL,
  type text NOT NULL CHECK (type IN ('email', 'sms', 'push', 'whatsapp')),
  status text DEFAULT 'draft' CHECK (status IN ('draft', 'scheduled', 'sending', 'sent', 'paused', 'completed')),
  subject text,
  content text,
  html_content text,
  audience_list_id uuid REFERENCES contact_lists(id),
  scheduled_at timestamptz,
  sent_at timestamptz,
  recipients_count integer DEFAULT 0,
  delivered_count integer DEFAULT 0,
  opened_count integer DEFAULT 0,
  clicked_count integer DEFAULT 0,
  conversion_count integer DEFAULT 0,
  revenue decimal(10,2) DEFAULT 0,
  settings jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE campaigns ENABLE ROW LEVEL SECURITY;

-- Integrations table (user-specific)
CREATE TABLE IF NOT EXISTS integrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  organization_id uuid REFERENCES organizations(id) ON DELETE CASCADE NOT NULL,
  integration_type text NOT NULL,
  name text NOT NULL,
  status text DEFAULT 'disconnected' CHECK (status IN ('connected', 'disconnected', 'error')),
  config jsonb DEFAULT '{}',
  credentials jsonb DEFAULT '{}',
  last_sync timestamptz,
  sync_frequency text DEFAULT 'hourly',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE integrations ENABLE ROW LEVEL SECURITY;

-- Sequences table (user-specific)
CREATE TABLE IF NOT EXISTS sequences (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  organization_id uuid REFERENCES organizations(id) ON DELETE CASCADE NOT NULL,
  name text NOT NULL,
  description text,
  type text NOT NULL CHECK (type IN ('email', 'sms', 'push', 'whatsapp', 'multi-channel')),
  status text DEFAULT 'draft' CHECK (status IN ('draft', 'active', 'paused', 'completed')),
  trigger_conditions jsonb DEFAULT '{}',
  steps jsonb DEFAULT '[]',
  subscribers_count integer DEFAULT 0,
  completion_rate decimal(5,2) DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE sequences ENABLE ROW LEVEL SECURITY;

-- Templates table (user-specific)
CREATE TABLE IF NOT EXISTS templates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  organization_id uuid REFERENCES organizations(id) ON DELETE CASCADE NOT NULL,
  name text NOT NULL,
  description text,
  type text NOT NULL CHECK (type IN ('email', 'sms', 'push', 'whatsapp', 'page')),
  category text DEFAULT 'custom',
  content jsonb NOT NULL DEFAULT '{}',
  preview_url text,
  usage_count integer DEFAULT 0,
  is_favorite boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE templates ENABLE ROW LEVEL SECURITY;

-- Analytics events table (user-specific)
CREATE TABLE IF NOT EXISTS analytics_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  organization_id uuid REFERENCES organizations(id) ON DELETE CASCADE NOT NULL,
  event_type text NOT NULL,
  event_data jsonb DEFAULT '{}',
  contact_id uuid REFERENCES contacts(id) ON DELETE SET NULL,
  campaign_id uuid REFERENCES campaigns(id) ON DELETE SET NULL,
  sequence_id uuid REFERENCES sequences(id) ON DELETE SET NULL,
  session_id text,
  user_agent text,
  ip_address inet,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE analytics_events ENABLE ROW LEVEL SECURITY;

-- Contact requests table (platform-wide for admins)
CREATE TABLE IF NOT EXISTS contact_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name text NOT NULL,
  last_name text NOT NULL,
  email text NOT NULL,
  phone text,
  company text NOT NULL,
  job_title text,
  website text,
  team_size text,
  current_plan text,
  message text,
  preferred_contact_method text DEFAULT 'email',
  preferred_time text DEFAULT 'morning',
  timezone text DEFAULT 'EST',
  urgency text DEFAULT 'medium',
  interests text[] DEFAULT '{}',
  status text DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'scheduled', 'completed', 'cancelled')),
  priority text DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
  source text DEFAULT 'contact_form',
  assigned_to text,
  notes text,
  follow_up_date timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE contact_requests ENABLE ROW LEVEL SECURITY;

-- RLS Policies for Organizations
CREATE POLICY "Users can view their organization"
  ON organizations
  FOR SELECT
  TO authenticated
  USING (
    id IN (
      SELECT organization_id FROM profiles WHERE id = auth.uid()
    )
  );

CREATE POLICY "Platform admins can manage all organizations"
  ON organizations
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() AND is_platform_admin = true
    )
  );

-- RLS Policies for Profiles
CREATE POLICY "Users can view their own profile"
  ON profiles
  FOR SELECT
  TO authenticated
  USING (id = auth.uid());

CREATE POLICY "Users can update their own profile"
  ON profiles
  FOR UPDATE
  TO authenticated
  USING (id = auth.uid());

CREATE POLICY "Platform admins can view all profiles"
  ON profiles
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() AND is_platform_admin = true
    )
  );

CREATE POLICY "Platform admins can manage all profiles"
  ON profiles
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() AND is_platform_admin = true
    )
  );

-- RLS Policies for Contacts
CREATE POLICY "Users can manage their organization contacts"
  ON contacts
  FOR ALL
  TO authenticated
  USING (
    organization_id IN (
      SELECT organization_id FROM profiles WHERE id = auth.uid()
    )
  );

-- RLS Policies for Contact Lists
CREATE POLICY "Users can manage their organization contact lists"
  ON contact_lists
  FOR ALL
  TO authenticated
  USING (
    organization_id IN (
      SELECT organization_id FROM profiles WHERE id = auth.uid()
    )
  );

-- RLS Policies for Campaigns
CREATE POLICY "Users can manage their organization campaigns"
  ON campaigns
  FOR ALL
  TO authenticated
  USING (
    organization_id IN (
      SELECT organization_id FROM profiles WHERE id = auth.uid()
    )
  );

-- RLS Policies for Integrations
CREATE POLICY "Users can manage their organization integrations"
  ON integrations
  FOR ALL
  TO authenticated
  USING (
    organization_id IN (
      SELECT organization_id FROM profiles WHERE id = auth.uid()
    )
  );

-- RLS Policies for Sequences
CREATE POLICY "Users can manage their organization sequences"
  ON sequences
  FOR ALL
  TO authenticated
  USING (
    organization_id IN (
      SELECT organization_id FROM profiles WHERE id = auth.uid()
    )
  );

-- RLS Policies for Templates
CREATE POLICY "Users can manage their organization templates"
  ON templates
  FOR ALL
  TO authenticated
  USING (
    organization_id IN (
      SELECT organization_id FROM profiles WHERE id = auth.uid()
    )
  );

-- RLS Policies for Analytics Events
CREATE POLICY "Users can view their organization analytics"
  ON analytics_events
  FOR SELECT
  TO authenticated
  USING (
    organization_id IN (
      SELECT organization_id FROM profiles WHERE id = auth.uid()
    )
  );

CREATE POLICY "Users can insert their organization analytics"
  ON analytics_events
  FOR INSERT
  TO authenticated
  WITH CHECK (
    organization_id IN (
      SELECT organization_id FROM profiles WHERE id = auth.uid()
    )
  );

-- RLS Policies for Contact Requests (Admin only)
CREATE POLICY "Platform admins can manage contact requests"
  ON contact_requests
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() AND is_platform_admin = true
    )
  );

-- Functions for user management
CREATE OR REPLACE FUNCTION create_user_organization(
  user_email text,
  company_name text,
  plan_type text DEFAULT 'free'
)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  org_id uuid;
  plan_limits record;
BEGIN
  -- Get plan limits
  SELECT 
    CASE plan_type
      WHEN 'free' THEN 1
      WHEN 'starter' THEN 5
      WHEN 'professional' THEN 25
      WHEN 'enterprise' THEN -1
      ELSE 1
    END as max_users,
    CASE plan_type
      WHEN 'free' THEN 1000
      WHEN 'starter' THEN 5000
      WHEN 'professional' THEN 25000
      WHEN 'enterprise' THEN -1
      ELSE 1000
    END as max_contacts,
    CASE plan_type
      WHEN 'free' THEN 5
      WHEN 'starter' THEN 10
      WHEN 'professional' THEN 100
      WHEN 'enterprise' THEN -1
      ELSE 5
    END as ai_limit
  INTO plan_limits;

  -- Create organization
  INSERT INTO organizations (
    name, 
    plan, 
    max_users, 
    max_contacts, 
    ai_generations_limit
  )
  VALUES (
    company_name, 
    plan_type, 
    plan_limits.max_users, 
    plan_limits.max_contacts, 
    plan_limits.ai_limit
  )
  RETURNING id INTO org_id;

  RETURN org_id;
END;
$$;

-- Function to handle new user signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  org_id uuid;
BEGIN
  -- Create organization for new user
  org_id := create_user_organization(
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'company', 'My Company'),
    COALESCE(NEW.raw_user_meta_data->>'plan', 'free')
  );

  -- Create profile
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
    email_verified
  )
  VALUES (
    NEW.id,
    NEW.email,
    NEW.raw_user_meta_data->>'first_name',
    NEW.raw_user_meta_data->>'last_name',
    CONCAT(
      COALESCE(NEW.raw_user_meta_data->>'first_name', ''),
      ' ',
      COALESCE(NEW.raw_user_meta_data->>'last_name', '')
    ),
    NEW.raw_user_meta_data->>'company',
    NEW.raw_user_meta_data->>'phone',
    NEW.raw_user_meta_data->>'website',
    'user',
    org_id,
    NEW.email_confirmed_at IS NOT NULL
  );

  RETURN NEW;
END;
$$;

-- Trigger for new user signup
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Function to update profile on auth changes
CREATE OR REPLACE FUNCTION handle_auth_user_updated()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  UPDATE profiles
  SET 
    email_verified = NEW.email_confirmed_at IS NOT NULL,
    last_login = CASE WHEN NEW.last_sign_in_at > OLD.last_sign_in_at THEN NEW.last_sign_in_at ELSE last_login END,
    updated_at = now()
  WHERE id = NEW.id;

  RETURN NEW;
END;
$$;

-- Trigger for auth user updates
DROP TRIGGER IF EXISTS on_auth_user_updated ON auth.users;
CREATE TRIGGER on_auth_user_updated
  AFTER UPDATE ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_auth_user_updated();

-- Create default platform admin (if not exists)
DO $$
DECLARE
  admin_user_id uuid;
  admin_org_id uuid;
BEGIN
  -- Check if platform admin exists
  IF NOT EXISTS (SELECT 1 FROM profiles WHERE is_platform_admin = true) THEN
    -- Create admin organization
    INSERT INTO organizations (
      name, 
      plan, 
      max_users, 
      max_contacts, 
      ai_generations_limit
    )
    VALUES (
      'RetentionPro Platform', 
      'enterprise', 
      -1, 
      -1, 
      -1
    )
    RETURNING id INTO admin_org_id;

    -- Note: In production, you would create the admin user through Supabase Auth
    -- This is just for reference - the actual admin user should be created via the auth system
  END IF;
END $$;

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_profiles_organization_id ON profiles(organization_id);
CREATE INDEX IF NOT EXISTS idx_profiles_email ON profiles(email);
CREATE INDEX IF NOT EXISTS idx_contacts_user_id ON contacts(user_id);
CREATE INDEX IF NOT EXISTS idx_contacts_organization_id ON contacts(organization_id);
CREATE INDEX IF NOT EXISTS idx_contacts_email ON contacts(email);
CREATE INDEX IF NOT EXISTS idx_campaigns_user_id ON campaigns(user_id);
CREATE INDEX IF NOT EXISTS idx_campaigns_organization_id ON campaigns(organization_id);
CREATE INDEX IF NOT EXISTS idx_integrations_user_id ON integrations(user_id);
CREATE INDEX IF NOT EXISTS idx_sequences_user_id ON sequences(user_id);
CREATE INDEX IF NOT EXISTS idx_templates_user_id ON templates(user_id);
CREATE INDEX IF NOT EXISTS idx_analytics_events_user_id ON analytics_events(user_id);
CREATE INDEX IF NOT EXISTS idx_analytics_events_created_at ON analytics_events(created_at);