import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface Profile {
  id: string;
  email: string;
  first_name?: string;
  last_name?: string;
  full_name?: string;
  company?: string;
  phone?: string;
  website?: string;
  role: 'user' | 'admin' | 'marketing' | 'sales' | 'tech';
  organization_id: string;
  is_platform_admin: boolean;
  email_verified: boolean;
  status: 'active' | 'inactive' | 'suspended';
  last_login?: string;
  created_at: string;
  updated_at: string;
}

export interface Organization {
  id: string;
  name: string;
  domain?: string;
  plan: 'free' | 'starter' | 'professional' | 'enterprise';
  subscription_status: 'active' | 'cancelled' | 'expired' | 'trial';
  max_users: number;
  max_contacts: number;
  max_campaigns: number;
  ai_generations_used: number;
  ai_generations_limit: number;
  created_at: string;
  updated_at: string;
}

export interface Contact {
  id: string;
  user_id: string;
  organization_id: string;
  email: string;
  first_name?: string;
  last_name?: string;
  full_name?: string;
  phone?: string;
  company?: string;
  website?: string;
  tags: string[];
  custom_fields: Record<string, any>;
  source: string;
  status: 'active' | 'inactive' | 'unsubscribed';
  email_subscribed: boolean;
  sms_subscribed: boolean;
  push_subscribed: boolean;
  whatsapp_subscribed: boolean;
  last_activity?: string;
  created_at: string;
  updated_at: string;
}

export interface Campaign {
  id: string;
  user_id: string;
  organization_id: string;
  name: string;
  type: 'email' | 'sms' | 'push' | 'whatsapp';
  status: 'draft' | 'scheduled' | 'sending' | 'sent' | 'paused' | 'completed';
  subject?: string;
  content?: string;
  html_content?: string;
  audience_list_id?: string;
  scheduled_at?: string;
  sent_at?: string;
  recipients_count: number;
  delivered_count: number;
  opened_count: number;
  clicked_count: number;
  conversion_count: number;
  revenue: number;
  settings: Record<string, any>;
  created_at: string;
  updated_at: string;
}

// User-specific data types
export interface UserContact {
  id: string;
  user_id: string;
  organization_id: string;
  email: string;
  first_name?: string;
  last_name?: string;
  full_name?: string;
  phone?: string;
  company?: string;
  website?: string;
  tags: string[];
  custom_fields: Record<string, any>;
  source: string;
  status: 'active' | 'inactive' | 'unsubscribed';
  email_subscribed: boolean;
  sms_subscribed: boolean;
  push_subscribed: boolean;
  whatsapp_subscribed: boolean;
  total_spent: number;
  order_count: number;
  last_purchase_date?: string;
  last_activity?: string;
  segments: string[];
  lead_score: number;
  created_at: string;
  updated_at: string;
}

export interface UserCampaign {
  id: string;
  user_id: string;
  organization_id: string;
  name: string;
  type: 'email' | 'sms' | 'push' | 'whatsapp';
  status: 'draft' | 'scheduled' | 'sending' | 'sent' | 'paused' | 'completed';
  subject?: string;
  content?: string;
  html_content?: string;
  audience_list_id?: string;
  scheduled_at?: string;
  sent_at?: string;
  recipients_count: number;
  delivered_count: number;
  opened_count: number;
  clicked_count: number;
  conversion_count: number;
  revenue: number;
  settings: Record<string, any>;
  template_id?: string;
  from_name?: string;
  from_email?: string;
  reply_to?: string;
  preheader?: string;
  test_mode: boolean;
  ab_test: boolean;
  tracking_enabled: boolean;
  created_at: string;
  updated_at: string;
}

export interface UserSequence {
  id: string;
  user_id: string;
  organization_id: string;
  name: string;
  description?: string;
  type: 'email' | 'sms' | 'push' | 'whatsapp' | 'multi-channel';
  status: 'draft' | 'active' | 'paused' | 'completed';
  trigger_conditions: Record<string, any>;
  steps: any[];
  target_list_id?: string;
  subscribers_count: number;
  completion_rate: number;
  open_rate: number;
  click_rate: number;
  category: string;
  created_at: string;
  updated_at: string;
}

export interface UserTemplate {
  id: string;
  user_id: string;
  organization_id: string;
  name: string;
  description?: string;
  type: 'email' | 'sms' | 'push' | 'whatsapp' | 'page';
  category: string;
  content: Record<string, any>;
  preview_url?: string;
  usage_count: number;
  is_favorite: boolean;
  is_shared: boolean;
  tags: string[];
  created_at: string;
  updated_at: string;
}

export interface UserIntegration {
  id: string;
  user_id: string;
  organization_id: string;
  integration_type: string;
  name: string;
  status: 'connected' | 'disconnected' | 'error';
  config: Record<string, any>;
  credentials: Record<string, any>;
  last_sync?: string;
  sync_frequency: string;
  events_tracked: string[];
  contacts_synced: number;
  created_at: string;
  updated_at: string;
}

export interface UserWorkflow {
  id: string;
  user_id: string;
  organization_id: string;
  name: string;
  description?: string;
  status: 'draft' | 'active' | 'paused';
  nodes: any[];
  connections: any[];
  trigger_count: number;
  action_count: number;
  condition_count: number;
  executions_count: number;
  success_rate: number;
  created_at: string;
  updated_at: string;
}

export interface MessageTest {
  id: string;
  user_id: string;
  organization_id: string;
  message_type: 'email' | 'sms' | 'push' | 'whatsapp';
  test_type: 'manual' | 'automated' | 'workflow';
  content: Record<string, any>;
  recipients: string[];
  status: 'pending' | 'sent' | 'delivered' | 'failed';
  results: Record<string, any>;
  sent_at?: string;
  completed_at?: string;
  error_message?: string;
  created_at: string;
}

// Auth helpers
export const getCurrentUser = async () => {
  const { data: { user } } = await supabase.auth.getUser();
  return user;
};

export const getCurrentProfile = async () => {
  const user = await getCurrentUser();
  if (!user) return null;

  const { data: profile } = await supabase
    .from('profiles')
    .select(`
      *,
      organizations (*)
    `)
    .eq('id', user.id)
    .single();

  return profile;
};

export const signUp = async (userData: {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  company: string;
  phone?: string;
  website?: string;
  plan?: string;
}) => {
  const { data, error } = await supabase.auth.signUp({
    email: userData.email,
    password: userData.password,
    options: {
      data: {
        first_name: userData.firstName,
        last_name: userData.lastName,
        company: userData.company,
        phone: userData.phone,
        website: userData.website,
        plan: userData.plan || 'free'
      }
    }
  });

  return { data, error };
};

export const signIn = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  });

  return { data, error };
};

export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  return { error };
};

// User data access helpers
export const getUserContactsData = async () => {
  const { data } = await supabase
    .from('user_contacts')
    .select('*')
    .order('created_at', { ascending: false });
  
  return data || [];
};

export const getUserCampaignsData = async () => {
  const { data } = await supabase
    .from('user_campaigns')
    .select('*')
    .order('created_at', { ascending: false });
  
  return data || [];
};

export const getUserSequencesData = async () => {
  const { data } = await supabase
    .from('user_sequences')
    .select('*')
    .order('created_at', { ascending: false });
  
  return data || [];
};

export const getUserTemplatesData = async () => {
  const { data } = await supabase
    .from('user_templates')
    .select('*')
    .order('created_at', { ascending: false });
  
  return data || [];
};

export const getUserIntegrationsData = async () => {
  const { data } = await supabase
    .from('user_integrations')
    .select('*')
    .order('created_at', { ascending: false });
  
  return data || [];
};

export const getUserWorkflowsData = async () => {
  const { data } = await supabase
    .from('user_workflows')
    .select('*')
    .order('created_at', { ascending: false });
  
  return data || [];
};

export const createUserContact = async (contactData: Partial<UserContact>) => {
  const user = await getCurrentUser();
  const profile = await getCurrentProfile();
  
  if (!user || !profile) throw new Error('User not authenticated');

  const { data, error } = await supabase
    .from('user_contacts')
    .insert({
      ...contactData,
      user_id: user.id,
      organization_id: profile.organization_id
    })
    .select()
    .single();

  return { data, error };
};

export const createUserCampaign = async (campaignData: Partial<UserCampaign>) => {
  const user = await getCurrentUser();
  const profile = await getCurrentProfile();
  
  if (!user || !profile) throw new Error('User not authenticated');

  const { data, error } = await supabase
    .from('user_campaigns')
    .insert({
      ...campaignData,
      user_id: user.id,
      organization_id: profile.organization_id
    })
    .select()
    .single();

  return { data, error };
};

export const createUserSequence = async (sequenceData: Partial<UserSequence>) => {
  const user = await getCurrentUser();
  const profile = await getCurrentProfile();
  
  if (!user || !profile) throw new Error('User not authenticated');

  const { data, error } = await supabase
    .from('user_sequences')
    .insert({
      ...sequenceData,
      user_id: user.id,
      organization_id: profile.organization_id
    })
    .select()
    .single();

  return { data, error };
};

export const createUserTemplate = async (templateData: Partial<UserTemplate>) => {
  const user = await getCurrentUser();
  const profile = await getCurrentProfile();
  
  if (!user || !profile) throw new Error('User not authenticated');

  const { data, error } = await supabase
    .from('user_templates')
    .insert({
      ...templateData,
      user_id: user.id,
      organization_id: profile.organization_id
    })
    .select()
    .single();

  return { data, error };
};

export const createUserWorkflow = async (workflowData: Partial<UserWorkflow>) => {
  const user = await getCurrentUser();
  const profile = await getCurrentProfile();
  
  if (!user || !profile) throw new Error('User not authenticated');

  const { data, error } = await supabase
    .from('user_workflows')
    .insert({
      ...workflowData,
      user_id: user.id,
      organization_id: profile.organization_id
    })
    .select()
    .single();

  return { data, error };
};

export const sendTestMessage = async (testData: {
  message_type: 'email' | 'sms' | 'push' | 'whatsapp';
  content: Record<string, any>;
  recipients: string[];
  test_type?: string;
}) => {
  const user = await getCurrentUser();
  const profile = await getCurrentProfile();
  
  if (!user || !profile) throw new Error('User not authenticated');

  const { data, error } = await supabase
    .from('message_tests')
    .insert({
      ...testData,
      user_id: user.id,
      organization_id: profile.organization_id,
      test_type: testData.test_type || 'manual'
    })
    .select()
    .single();

  return { data, error };
};

// Data access helpers
export const getUserContacts = async () => {
  const { data } = await supabase
    .from('user_contacts')
    .select('*')
    .order('created_at', { ascending: false });
  
  return data || [];
};

export const getUserCampaigns = async () => {
  const { data } = await supabase
    .from('user_campaigns')
    .select('*')
    .order('created_at', { ascending: false });
  
  return data || [];
};

export const getUserIntegrations = async () => {
  const { data } = await supabase
    .from('user_integrations')
    .select('*')
    .order('created_at', { ascending: false });
  
  return data || [];
};

export const createContact = async (contactData: Partial<Contact>) => {
  const user = await getCurrentUser();
  const profile = await getCurrentProfile();
  
  if (!user || !profile) throw new Error('User not authenticated');

  const { data, error } = await supabase
    .from('user_contacts')
    .insert({
      ...contactData,
      user_id: user.id,
      organization_id: profile.organization_id
    })
    .select()
    .single();

  return { data, error };
};

export const createCampaign = async (campaignData: Partial<Campaign>) => {
  const user = await getCurrentUser();
  const profile = await getCurrentProfile();
  
  if (!user || !profile) throw new Error('User not authenticated');

  const { data, error } = await supabase
    .from('user_campaigns')
    .insert({
      ...campaignData,
      user_id: user.id,
      organization_id: profile.organization_id
    })
    .select()
    .single();

  return { data, error };
};