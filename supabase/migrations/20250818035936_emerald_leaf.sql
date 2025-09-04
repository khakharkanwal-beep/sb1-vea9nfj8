/*
  # User Data Tables for Multi-User Platform

  1. New Tables
    - `user_contacts` - User-specific contacts with organization isolation
    - `user_campaigns` - User campaigns with performance tracking
    - `user_sequences` - User automation sequences
    - `user_templates` - User-created templates
    - `user_integrations` - User integration configurations
    - `user_workflows` - User automation workflows
    - `campaign_sends` - Campaign send tracking
    - `message_tests` - Test message tracking
    - `workflow_executions` - Workflow execution logs

  2. Security
    - Enable RLS on all tables
    - Add policies for organization-based access
    - Ensure users can only access their organization's data

  3. Features
    - Multi-user contact management
    - Campaign performance tracking
    - Template sharing within organizations
    - Integration management per user
    - Workflow automation tracking
    - Test message functionality
*/

-- User Contacts Table
CREATE TABLE IF NOT EXISTS user_contacts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  organization_id uuid NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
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
  total_spent numeric(10,2) DEFAULT 0,
  order_count integer DEFAULT 0,
  last_purchase_date timestamptz,
  last_activity timestamptz,
  segments text[] DEFAULT '{}',
  lead_score integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(email, organization_id)
);

-- User Campaigns Table
CREATE TABLE IF NOT EXISTS user_campaigns (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  organization_id uuid NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  name text NOT NULL,
  type text NOT NULL CHECK (type IN ('email', 'sms', 'push', 'whatsapp')),
  status text DEFAULT 'draft' CHECK (status IN ('draft', 'scheduled', 'sending', 'sent', 'paused', 'completed')),
  subject text,
  content text,
  html_content text,
  audience_list_id uuid,
  scheduled_at timestamptz,
  sent_at timestamptz,
  recipients_count integer DEFAULT 0,
  delivered_count integer DEFAULT 0,
  opened_count integer DEFAULT 0,
  clicked_count integer DEFAULT 0,
  conversion_count integer DEFAULT 0,
  revenue numeric(10,2) DEFAULT 0,
  settings jsonb DEFAULT '{}',
  template_id uuid,
  from_name text,
  from_email text,
  reply_to text,
  preheader text,
  test_mode boolean DEFAULT false,
  ab_test boolean DEFAULT false,
  tracking_enabled boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- User Sequences Table
CREATE TABLE IF NOT EXISTS user_sequences (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  organization_id uuid NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  name text NOT NULL,
  description text,
  type text NOT NULL CHECK (type IN ('email', 'sms', 'push', 'whatsapp', 'multi-channel')),
  status text DEFAULT 'draft' CHECK (status IN ('draft', 'active', 'paused', 'completed')),
  trigger_conditions jsonb DEFAULT '{}',
  steps jsonb DEFAULT '[]',
  target_list_id uuid,
  subscribers_count integer DEFAULT 0,
  completion_rate numeric(5,2) DEFAULT 0,
  open_rate numeric(5,2) DEFAULT 0,
  click_rate numeric(5,2) DEFAULT 0,
  category text DEFAULT 'custom',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- User Templates Table
CREATE TABLE IF NOT EXISTS user_templates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  organization_id uuid NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  name text NOT NULL,
  description text,
  type text NOT NULL CHECK (type IN ('email', 'sms', 'push', 'whatsapp', 'page')),
  category text DEFAULT 'custom',
  content jsonb NOT NULL DEFAULT '{}',
  preview_url text,
  usage_count integer DEFAULT 0,
  is_favorite boolean DEFAULT false,
  is_shared boolean DEFAULT false,
  tags text[] DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- User Integrations Table
CREATE TABLE IF NOT EXISTS user_integrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  organization_id uuid NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  integration_type text NOT NULL,
  name text NOT NULL,
  status text DEFAULT 'disconnected' CHECK (status IN ('connected', 'disconnected', 'error')),
  config jsonb DEFAULT '{}',
  credentials jsonb DEFAULT '{}',
  last_sync timestamptz,
  sync_frequency text DEFAULT 'hourly',
  events_tracked text[] DEFAULT '{}',
  contacts_synced integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- User Workflows Table
CREATE TABLE IF NOT EXISTS user_workflows (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  organization_id uuid NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  name text NOT NULL,
  description text,
  status text DEFAULT 'draft' CHECK (status IN ('draft', 'active', 'paused')),
  nodes jsonb DEFAULT '[]',
  connections jsonb DEFAULT '[]',
  trigger_count integer DEFAULT 0,
  action_count integer DEFAULT 0,
  condition_count integer DEFAULT 0,
  executions_count integer DEFAULT 0,
  success_rate numeric(5,2) DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Campaign Sends Tracking Table
CREATE TABLE IF NOT EXISTS campaign_sends (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_id uuid NOT NULL REFERENCES user_campaigns(id) ON DELETE CASCADE,
  contact_id uuid NOT NULL REFERENCES user_contacts(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  organization_id uuid NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  message_type text NOT NULL CHECK (message_type IN ('email', 'sms', 'push', 'whatsapp')),
  status text DEFAULT 'sent' CHECK (status IN ('sent', 'delivered', 'opened', 'clicked', 'bounced', 'failed')),
  sent_at timestamptz DEFAULT now(),
  delivered_at timestamptz,
  opened_at timestamptz,
  clicked_at timestamptz,
  error_message text,
  tracking_data jsonb DEFAULT '{}',
  cost numeric(10,4) DEFAULT 0
);

-- Message Tests Table
CREATE TABLE IF NOT EXISTS message_tests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  organization_id uuid NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  message_type text NOT NULL CHECK (message_type IN ('email', 'sms', 'push', 'whatsapp')),
  test_type text DEFAULT 'manual' CHECK (test_type IN ('manual', 'automated', 'workflow')),
  content jsonb NOT NULL,
  recipients text[] NOT NULL,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'sent', 'delivered', 'failed')),
  results jsonb DEFAULT '{}',
  sent_at timestamptz,
  completed_at timestamptz,
  error_message text,
  created_at timestamptz DEFAULT now()
);

-- Workflow Executions Table
CREATE TABLE IF NOT EXISTS workflow_executions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workflow_id uuid NOT NULL REFERENCES user_workflows(id) ON DELETE CASCADE,
  contact_id uuid NOT NULL REFERENCES user_contacts(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  organization_id uuid NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  trigger_event text NOT NULL,
  status text DEFAULT 'running' CHECK (status IN ('running', 'completed', 'failed', 'paused')),
  current_step integer DEFAULT 0,
  total_steps integer DEFAULT 0,
  execution_data jsonb DEFAULT '{}',
  started_at timestamptz DEFAULT now(),
  completed_at timestamptz,
  error_message text
);

-- Contact Lists Table (Enhanced)
CREATE TABLE IF NOT EXISTS user_contact_lists (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  organization_id uuid NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  name text NOT NULL,
  description text,
  type text DEFAULT 'static' CHECK (type IN ('static', 'dynamic')),
  conditions jsonb DEFAULT '{}',
  contact_count integer DEFAULT 0,
  tags text[] DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Contact List Memberships Table
CREATE TABLE IF NOT EXISTS contact_list_memberships (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  list_id uuid NOT NULL REFERENCES user_contact_lists(id) ON DELETE CASCADE,
  contact_id uuid NOT NULL REFERENCES user_contacts(id) ON DELETE CASCADE,
  added_at timestamptz DEFAULT now(),
  UNIQUE(list_id, contact_id)
);

-- Enable RLS on all tables
ALTER TABLE user_contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_sequences ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_integrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_workflows ENABLE ROW LEVEL SECURITY;
ALTER TABLE campaign_sends ENABLE ROW LEVEL SECURITY;
ALTER TABLE message_tests ENABLE ROW LEVEL SECURITY;
ALTER TABLE workflow_executions ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_contact_lists ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_list_memberships ENABLE ROW LEVEL SECURITY;

-- RLS Policies for organization-based access
CREATE POLICY "Users can manage their organization contacts"
  ON user_contacts
  FOR ALL
  TO authenticated
  USING (organization_id IN (
    SELECT organization_id FROM profiles WHERE id = auth.uid()
  ));

CREATE POLICY "Users can manage their organization campaigns"
  ON user_campaigns
  FOR ALL
  TO authenticated
  USING (organization_id IN (
    SELECT organization_id FROM profiles WHERE id = auth.uid()
  ));

CREATE POLICY "Users can manage their organization sequences"
  ON user_sequences
  FOR ALL
  TO authenticated
  USING (organization_id IN (
    SELECT organization_id FROM profiles WHERE id = auth.uid()
  ));

CREATE POLICY "Users can manage their organization templates"
  ON user_templates
  FOR ALL
  TO authenticated
  USING (organization_id IN (
    SELECT organization_id FROM profiles WHERE id = auth.uid()
  ));

CREATE POLICY "Users can manage their organization integrations"
  ON user_integrations
  FOR ALL
  TO authenticated
  USING (organization_id IN (
    SELECT organization_id FROM profiles WHERE id = auth.uid()
  ));

CREATE POLICY "Users can manage their organization workflows"
  ON user_workflows
  FOR ALL
  TO authenticated
  USING (organization_id IN (
    SELECT organization_id FROM profiles WHERE id = auth.uid()
  ));

CREATE POLICY "Users can view their organization campaign sends"
  ON campaign_sends
  FOR ALL
  TO authenticated
  USING (organization_id IN (
    SELECT organization_id FROM profiles WHERE id = auth.uid()
  ));

CREATE POLICY "Users can manage their organization message tests"
  ON message_tests
  FOR ALL
  TO authenticated
  USING (organization_id IN (
    SELECT organization_id FROM profiles WHERE id = auth.uid()
  ));

CREATE POLICY "Users can view their organization workflow executions"
  ON workflow_executions
  FOR ALL
  TO authenticated
  USING (organization_id IN (
    SELECT organization_id FROM profiles WHERE id = auth.uid()
  ));

CREATE POLICY "Users can manage their organization contact lists"
  ON user_contact_lists
  FOR ALL
  TO authenticated
  USING (organization_id IN (
    SELECT organization_id FROM profiles WHERE id = auth.uid()
  ));

CREATE POLICY "Users can manage contact list memberships"
  ON contact_list_memberships
  FOR ALL
  TO authenticated
  USING (list_id IN (
    SELECT id FROM user_contact_lists 
    WHERE organization_id IN (
      SELECT organization_id FROM profiles WHERE id = auth.uid()
    )
  ));

-- Admin policies for platform admins
CREATE POLICY "Platform admins can manage all user data"
  ON user_contacts
  FOR ALL
  TO authenticated
  USING (EXISTS (
    SELECT 1 FROM profiles 
    WHERE id = auth.uid() AND is_platform_admin = true
  ));

CREATE POLICY "Platform admins can manage all campaigns"
  ON user_campaigns
  FOR ALL
  TO authenticated
  USING (EXISTS (
    SELECT 1 FROM profiles 
    WHERE id = auth.uid() AND is_platform_admin = true
  ));

CREATE POLICY "Platform admins can manage all sequences"
  ON user_sequences
  FOR ALL
  TO authenticated
  USING (EXISTS (
    SELECT 1 FROM profiles 
    WHERE id = auth.uid() AND is_platform_admin = true
  ));

CREATE POLICY "Platform admins can manage all templates"
  ON user_templates
  FOR ALL
  TO authenticated
  USING (EXISTS (
    SELECT 1 FROM profiles 
    WHERE id = auth.uid() AND is_platform_admin = true
  ));

CREATE POLICY "Platform admins can manage all integrations"
  ON user_integrations
  FOR ALL
  TO authenticated
  USING (EXISTS (
    SELECT 1 FROM profiles 
    WHERE id = auth.uid() AND is_platform_admin = true
  ));

CREATE POLICY "Platform admins can manage all workflows"
  ON user_workflows
  FOR ALL
  TO authenticated
  USING (EXISTS (
    SELECT 1 FROM profiles 
    WHERE id = auth.uid() AND is_platform_admin = true
  ));

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_user_contacts_organization_id ON user_contacts(organization_id);
CREATE INDEX IF NOT EXISTS idx_user_contacts_email ON user_contacts(email);
CREATE INDEX IF NOT EXISTS idx_user_contacts_user_id ON user_contacts(user_id);
CREATE INDEX IF NOT EXISTS idx_user_contacts_status ON user_contacts(status);
CREATE INDEX IF NOT EXISTS idx_user_contacts_tags ON user_contacts USING GIN(tags);
CREATE INDEX IF NOT EXISTS idx_user_contacts_segments ON user_contacts USING GIN(segments);

CREATE INDEX IF NOT EXISTS idx_user_campaigns_organization_id ON user_campaigns(organization_id);
CREATE INDEX IF NOT EXISTS idx_user_campaigns_user_id ON user_campaigns(user_id);
CREATE INDEX IF NOT EXISTS idx_user_campaigns_type ON user_campaigns(type);
CREATE INDEX IF NOT EXISTS idx_user_campaigns_status ON user_campaigns(status);
CREATE INDEX IF NOT EXISTS idx_user_campaigns_sent_at ON user_campaigns(sent_at);

CREATE INDEX IF NOT EXISTS idx_user_sequences_organization_id ON user_sequences(organization_id);
CREATE INDEX IF NOT EXISTS idx_user_sequences_user_id ON user_sequences(user_id);
CREATE INDEX IF NOT EXISTS idx_user_sequences_type ON user_sequences(type);
CREATE INDEX IF NOT EXISTS idx_user_sequences_status ON user_sequences(status);

CREATE INDEX IF NOT EXISTS idx_user_templates_organization_id ON user_templates(organization_id);
CREATE INDEX IF NOT EXISTS idx_user_templates_user_id ON user_templates(user_id);
CREATE INDEX IF NOT EXISTS idx_user_templates_type ON user_templates(type);
CREATE INDEX IF NOT EXISTS idx_user_templates_category ON user_templates(category);

CREATE INDEX IF NOT EXISTS idx_user_integrations_organization_id ON user_integrations(organization_id);
CREATE INDEX IF NOT EXISTS idx_user_integrations_user_id ON user_integrations(user_id);
CREATE INDEX IF NOT EXISTS idx_user_integrations_type ON user_integrations(integration_type);
CREATE INDEX IF NOT EXISTS idx_user_integrations_status ON user_integrations(status);

CREATE INDEX IF NOT EXISTS idx_user_workflows_organization_id ON user_workflows(organization_id);
CREATE INDEX IF NOT EXISTS idx_user_workflows_user_id ON user_workflows(user_id);
CREATE INDEX IF NOT EXISTS idx_user_workflows_status ON user_workflows(status);

CREATE INDEX IF NOT EXISTS idx_campaign_sends_campaign_id ON campaign_sends(campaign_id);
CREATE INDEX IF NOT EXISTS idx_campaign_sends_contact_id ON campaign_sends(contact_id);
CREATE INDEX IF NOT EXISTS idx_campaign_sends_organization_id ON campaign_sends(organization_id);
CREATE INDEX IF NOT EXISTS idx_campaign_sends_status ON campaign_sends(status);
CREATE INDEX IF NOT EXISTS idx_campaign_sends_sent_at ON campaign_sends(sent_at);

CREATE INDEX IF NOT EXISTS idx_message_tests_user_id ON message_tests(user_id);
CREATE INDEX IF NOT EXISTS idx_message_tests_organization_id ON message_tests(organization_id);
CREATE INDEX IF NOT EXISTS idx_message_tests_type ON message_tests(message_type);
CREATE INDEX IF NOT EXISTS idx_message_tests_status ON message_tests(status);

CREATE INDEX IF NOT EXISTS idx_workflow_executions_workflow_id ON workflow_executions(workflow_id);
CREATE INDEX IF NOT EXISTS idx_workflow_executions_contact_id ON workflow_executions(contact_id);
CREATE INDEX IF NOT EXISTS idx_workflow_executions_organization_id ON workflow_executions(organization_id);
CREATE INDEX IF NOT EXISTS idx_workflow_executions_status ON workflow_executions(status);

CREATE INDEX IF NOT EXISTS idx_user_contact_lists_organization_id ON user_contact_lists(organization_id);
CREATE INDEX IF NOT EXISTS idx_user_contact_lists_user_id ON user_contact_lists(user_id);
CREATE INDEX IF NOT EXISTS idx_user_contact_lists_type ON user_contact_lists(type);

CREATE INDEX IF NOT EXISTS idx_contact_list_memberships_list_id ON contact_list_memberships(list_id);
CREATE INDEX IF NOT EXISTS idx_contact_list_memberships_contact_id ON contact_list_memberships(contact_id);