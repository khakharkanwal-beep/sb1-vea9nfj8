import React, { createContext, useContext, useState, ReactNode } from 'react';
import { supabase, signUp, signIn, signOut, getCurrentProfile, type Profile, type Organization } from '../lib/supabase';

interface User {
  id: string;
  email: string;
  emailVerified: boolean;
  verificationToken?: string;
  name: string;
  firstName: string;
  lastName: string;
  company: string;
  phone: string;
  website: string;
  registrationDate: string;
  lastLogin: string;
  status: 'active' | 'inactive' | 'suspended';
  role: 'super_admin' | 'admin' | 'tech' | 'marketing' | 'sales' | 'user';
  permissions: string[];
  teamRole?: {
    department: 'marketing' | 'sales' | 'tech' | 'admin';
    level: 'member' | 'manager' | 'director';
    canInviteUsers: boolean;
    canManageTeam: boolean;
  };
  subscription?: {
    plan: 'free' | 'starter' | 'professional' | 'enterprise' | string;
    maxUsers: number;
    currentUsers: number;
    maxTeamMembers: {
      marketing: number;
      sales: number;
      tech: number;
      admin: number;
    };
    aiGenerations: number;
    maxAiGenerations: number;
    customLimits?: any;
    specialPlan?: {
      name: string;
      expiryDate?: string;
      notes: string;
    };
  };
}

interface AuthContextType {
  user: User | null;
  isAdmin: boolean;
  isSuperAdmin: boolean;
  hasPermission: (permission: string) => boolean;
  canAccessSection: (section: string) => boolean;
  getUsersByRole: (role: string) => User[];
  inviteUser: (userData: any) => Promise<boolean>;
  updateUserRole: (userId: string, role: string, permissions: string[]) => void;
  updateUserTeamRole: (userId: string, teamRole: any) => void;
  login: (email: string, password: string, role?: 'admin' | 'user') => Promise<boolean>;
  register: (userData: any) => Promise<boolean>;
  verifyEmail: (token: string) => Promise<boolean>;
  resendVerification: (email: string) => Promise<boolean>;
  loginWithGoogle: () => Promise<boolean>;
  logout: () => void;
  users: User[];
  addUser: (user: User) => void;
  updateUserPlan: (userId: string, planData: any) => void;
  grantSpecialAccess: (userEmail: string, specialPlan: any) => void;
  contactRequests: ContactRequest[];
  addContactRequest: (request: any) => Promise<boolean>;
  updateContactRequestStatus: (id: string, status: string, notes?: string, assignedTo?: string) => void;
  deleteContactRequest: (id: string) => void;
}

interface ContactRequest {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  jobTitle: string;
  website: string;
  teamSize: string;
  currentPlan: string;
  message: string;
  preferredContactMethod: 'email' | 'phone' | 'video' | 'whatsapp';
  preferredTime: 'morning' | 'afternoon' | 'evening' | 'flexible';
  timezone: string;
  urgency: 'low' | 'medium' | 'high';
  interests: string[];
  submittedAt: string;
  status: 'new' | 'contacted' | 'scheduled' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high';
  source: string;
  followUpDate: string | null;
  notes: string;
  assignedTo: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Initialize auth state
  React.useEffect(() => {
    const initializeAuth = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) {
          const profile = await getCurrentProfile();
          if (profile) {
            setUser(convertProfileToUser(profile));
          }
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_IN' && session?.user) {
        const profile = await getCurrentProfile();
        if (profile) {
          setUser(convertProfileToUser(profile));
        }
      } else if (event === 'SIGNED_OUT') {
        setUser(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const convertProfileToUser = (profile: Profile & { organizations?: Organization }): User => {
    const org = profile.organizations;
    return {
      id: profile.id,
      email: profile.email,
      emailVerified: profile.email_verified,
      name: profile.full_name || `${profile.first_name || ''} ${profile.last_name || ''}`.trim(),
      firstName: profile.first_name || '',
      lastName: profile.last_name || '',
      company: profile.company || '',
      phone: profile.phone || '',
      website: profile.website || '',
      registrationDate: profile.created_at.split('T')[0],
      lastLogin: profile.last_login || 'Never',
      status: profile.status as 'active' | 'inactive' | 'suspended',
      role: profile.is_platform_admin ? 'super_admin' : profile.role as any,
      permissions: profile.is_platform_admin ? ['*'] : rolePermissions[profile.role as keyof typeof rolePermissions] || [],
      subscription: org ? {
        plan: org.plan,
        maxUsers: org.max_users,
        currentUsers: 1, // This would need to be calculated
        maxTeamMembers: {
          marketing: org.plan === 'enterprise' ? -1 : org.plan === 'professional' ? 10 : 3,
          sales: org.plan === 'enterprise' ? -1 : org.plan === 'professional' ? 10 : 3,
          tech: org.plan === 'enterprise' ? -1 : org.plan === 'professional' ? 3 : 1,
          admin: org.plan === 'enterprise' ? -1 : 2
        },
        aiGenerations: org.ai_generations_used,
        maxAiGenerations: org.ai_generations_limit
      } : undefined
    };
  };

  const [users, setUsers] = useState<User[]>([
    {
      id: '1',
      email: 'demo@retentionpro.com',
      name: 'Demo User',
      role: 'user',
      permissions: ['campaigns.view', 'contacts.view', 'analytics.view'],
      emailVerified: true,
      firstName: 'Demo',
      lastName: 'User',
      company: 'Demo Company',
      phone: '+1 (555) 123-4567',
      website: 'https://demo.com',
      registrationDate: '2024-01-15',
      lastLogin: '2 hours ago',
      status: 'active',
      subscription: {
        plan: 'professional',
        maxUsers: 25,
        currentUsers: 1,
        maxTeamMembers: {
          marketing: 10,
          sales: 10,
          tech: 3,
          admin: 2
        },
        aiGenerations: 15,
        maxAiGenerations: 100
      }
    },
    {
      id: '2',
      email: 'admin@retentionpro.com',
      name: 'Admin User',
      role: 'super_admin',
      permissions: ['*'],
      emailVerified: true,
      firstName: 'Admin',
      lastName: 'User',
      company: 'RetentionPro',
      phone: '+1 (555) 987-6543',
      website: 'https://retentionpro.com',
      registrationDate: '2024-01-01',
      lastLogin: '1 hour ago',
      status: 'active',
      subscription: {
        plan: 'enterprise',
        maxUsers: -1,
        currentUsers: 1,
        maxTeamMembers: {
          marketing: -1,
          sales: -1,
          tech: -1,
          admin: -1
        },
        aiGenerations: 50,
        maxAiGenerations: -1
      }
    },
    {
      id: '3',
      email: 'marketing@demo.com',
      name: 'Sarah Marketing',
      role: 'marketing',
      permissions: ['campaigns.create', 'campaigns.edit', 'campaigns.view', 'contacts.view', 'lists.create', 'lists.edit', 'templates.create', 'analytics.view'],
      emailVerified: true,
      firstName: 'Sarah',
      lastName: 'Marketing',
      company: 'Demo Company',
      phone: '+1 (555) 234-5678',
      website: '',
      registrationDate: '2024-01-16',
      lastLogin: '3 hours ago',
      status: 'active',
      teamRole: {
        department: 'marketing',
        level: 'manager',
        canInviteUsers: true,
        canManageTeam: false
      }
    },
    {
      id: '4',
      email: 'sales@demo.com',
      name: 'Mike Sales',
      role: 'sales',
      permissions: ['leads.view', 'leads.edit', 'contacts.view', 'campaigns.view', 'analytics.view'],
      emailVerified: true,
      firstName: 'Mike',
      lastName: 'Sales',
      company: 'Demo Company',
      phone: '+1 (555) 345-6789',
      website: '',
      registrationDate: '2024-01-17',
      lastLogin: '1 day ago',
      status: 'active',
      teamRole: {
        department: 'sales',
        level: 'member',
        canInviteUsers: false,
        canManageTeam: false
      }
    },
    {
      id: '5',
      email: 'tech@demo.com',
      name: 'Alex Tech',
      role: 'tech',
      permissions: ['integrations.create', 'integrations.edit', 'integrations.view', 'automation.create', 'automation.edit', 'templates.create', 'analytics.view'],
      emailVerified: true,
      firstName: 'Alex',
      lastName: 'Tech',
      company: 'Demo Company',
      phone: '+1 (555) 456-7890',
      website: '',
      registrationDate: '2024-01-18',
      lastLogin: '4 hours ago',
      status: 'active',
      teamRole: {
        department: 'tech',
        level: 'member',
        canInviteUsers: false,
        canManageTeam: false
      }
    }
  ]);

  const [contactRequests, setContactRequests] = useState<ContactRequest[]>([
    {
      id: 'req-1',
      firstName: 'John',
      lastName: 'Smith',
      email: 'john.smith@techcorp.com',
      phone: '+1 (555) 123-4567',
      company: 'TechCorp Inc.',
      jobTitle: 'CTO',
      website: 'https://techcorp.com',
      teamSize: '51-200 employees',
      currentPlan: 'Not using any platform',
      message: 'Looking for a comprehensive marketing automation solution for our growing team.',
      preferredContactMethod: 'video',
      preferredTime: 'afternoon',
      timezone: 'EST',
      urgency: 'high',
      interests: ['Email Marketing', 'Marketing Automation', 'Integrations'],
      submittedAt: '2024-01-20T14:30:00Z',
      status: 'new',
      priority: 'high',
      source: 'contact_form',
      followUpDate: null,
      notes: '',
      assignedTo: null
    },
    {
      id: 'req-2',
      firstName: 'Sarah',
      lastName: 'Johnson',
      email: 'sarah@startupxyz.com',
      phone: '+1 (555) 987-6543',
      company: 'StartupXYZ',
      jobTitle: 'Marketing Director',
      website: 'https://startupxyz.com',
      teamSize: '11-50 employees',
      currentPlan: 'Starter plan',
      message: 'Need to upgrade our current solution with better automation and AI features.',
      preferredContactMethod: 'phone',
      preferredTime: 'morning',
      timezone: 'PST',
      urgency: 'medium',
      interests: ['AI Features', 'Customer Segmentation', 'Analytics & Reporting'],
      submittedAt: '2024-01-19T09:15:00Z',
      status: 'contacted',
      priority: 'medium',
      source: 'contact_form',
      followUpDate: '2024-01-22',
      notes: 'Interested in Professional plan. Scheduled demo for next week.',
      assignedTo: 'Admin'
    }
  ]);

  // Role-based access control
  const rolePermissions = {
    super_admin: ['*'], // All permissions
    admin: [
      'users.create', 'users.edit', 'users.view', 'users.delete',
      'campaigns.create', 'campaigns.edit', 'campaigns.view', 'campaigns.delete',
      'contacts.create', 'contacts.edit', 'contacts.view', 'contacts.delete',
      'integrations.create', 'integrations.edit', 'integrations.view', 'integrations.delete',
      'analytics.view', 'settings.edit', 'billing.view'
    ],
    marketing: [
      'campaigns.create', 'campaigns.edit', 'campaigns.view',
      'contacts.create', 'contacts.edit', 'contacts.view',
      'lists.create', 'lists.edit', 'lists.view',
      'templates.create', 'templates.edit', 'templates.view',
      'sequences.create', 'sequences.edit', 'sequences.view',
      'whatsapp.create', 'whatsapp.edit', 'whatsapp.view',
      'automation.create', 'automation.edit', 'automation.view',
      'integrations.view',
      'analytics.view'
    ],
    sales: [
      'leads.create', 'leads.edit', 'leads.view',
      'contacts.view', 'contacts.edit',
      'campaigns.view',
      'sequences.view',
      'templates.view',
      'integrations.view',
      'analytics.view'
    ],
    tech: [
      'integrations.create', 'integrations.edit', 'integrations.view',
      'automation.create', 'automation.edit', 'automation.view',
      'templates.create', 'templates.edit', 'templates.view',
      'sequences.create', 'sequences.edit', 'sequences.view',
      'campaigns.view',
      'contacts.view',
      'analytics.view'
    ],
    user: [
      'campaigns.view', 'campaigns.create', 'campaigns.edit',
      'sequences.view', 'sequences.create', 'sequences.edit',
      'lists.view', 'lists.create', 'lists.edit',
      'contacts.view', 'contacts.create', 'contacts.edit',
      'leads.view', 'leads.create', 'leads.edit',
      'templates.view', 'templates.create', 'templates.edit',
      'whatsapp.view', 'whatsapp.create', 'whatsapp.edit',
      'automation.view', 'automation.create', 'automation.edit',
      'integrations.view', 'integrations.create', 'integrations.edit',
      'analytics.view'
    ]
  };

  const hasPermission = (permission: string): boolean => {
    if (!user) return false;
    if (user.permissions?.includes('*')) return true;
    if (user.permissions?.includes(permission)) return true;
    
    // Check role-based permissions
    const rolePerms = rolePermissions[user.role as keyof typeof rolePermissions] || [];
    return rolePerms.includes('*') || rolePerms.includes(permission);
  };

  const canAccessSection = (section: string): boolean => {
    if (!user) return false;
    
    const sectionPermissions = {
      'dashboard': ['campaigns.view', 'contacts.view', 'analytics.view'],
      'campaigns': ['campaigns.view'],
      'sequences': ['sequences.view'],
      'lists': ['lists.view'],
      'templates': ['templates.view'],
      'contacts': ['contacts.view'],
      'leads': ['leads.view'],
      'whatsapp': ['whatsapp.view'],
      'automation': ['automation.view'],
      'integrations': ['integrations.view'],
      'analytics': ['analytics.view'],
      'users': ['users.view'],
      'settings': ['settings.view'],
      'pricing': ['settings.edit'],
      'payments': ['billing.view'],
      'cms': ['settings.edit']
    };
    
    const requiredPerms = sectionPermissions[section] || [];
    return requiredPerms.some(perm => hasPermission(perm));
  };

  const getUsersByRole = (role: string): User[] => {
    return users.filter(u => u.role === role);
  };

  const inviteUser = async (userData: any): Promise<boolean> => {
    try {
      // Check subscription limits
      if (user?.subscription?.maxUsers !== -1) {
        const currentUserCount = users.filter(u => u.company === user?.company).length;
        if (currentUserCount >= (user?.subscription?.maxUsers || 0)) {
          throw new Error('User limit reached for your subscription plan');
        }
      }

      // Check team member limits
      if (userData.teamRole?.department && user?.subscription?.maxTeamMembers) {
        const departmentUsers = users.filter(u => 
          u.company === user?.company && 
          u.teamRole?.department === userData.teamRole.department
        ).length;
        
        const maxForDepartment = user.subscription.maxTeamMembers[userData.teamRole.department];
        if (maxForDepartment !== -1 && departmentUsers >= maxForDepartment) {
          throw new Error(`${userData.teamRole.department} team member limit reached`);
        }
      }

      const newUser: User = {
        id: `user_${Date.now()}`,
        email: userData.email,
        name: `${userData.firstName} ${userData.lastName}`,
        firstName: userData.firstName,
        lastName: userData.lastName,
        company: user?.company || userData.company,
        phone: userData.phone || '',
        website: userData.website || '',
        registrationDate: new Date().toISOString().split('T')[0],
        lastLogin: 'Never',
        status: 'active',
        emailVerified: false,
        verificationToken: `verify_${Math.random().toString(36).substr(2, 9)}`,
        role: userData.role,
        permissions: rolePermissions[userData.role as keyof typeof rolePermissions] || [],
        teamRole: userData.teamRole
      };

      setUsers(prev => [...prev, newUser]);
      
      // Update current user count
      if (user?.subscription) {
        const updatedSubscription = {
          ...user.subscription,
          currentUsers: (user.subscription.currentUsers || 0) + 1
        };
        setUser({ ...user, subscription: updatedSubscription });
      }

      return true;
    } catch (error) {
      console.error('User invitation failed:', error);
      return false;
    }
  };

  const updateUserRole = (userId: string, role: string, permissions: string[]) => {
    setUsers(prev => prev.map(u => 
      u.id === userId 
        ? { ...u, role: role as any, permissions }
        : u
    ));
  };

  const updateUserTeamRole = (userId: string, teamRole: any) => {
    setUsers(prev => prev.map(u => 
      u.id === userId 
        ? { ...u, teamRole }
        : u
    ));
  };

  const login = async (email: string, password: string, role: 'admin' | 'user' = 'user'): Promise<boolean> => {
    try {
      // Handle demo user credentials for user dashboard
      if (email === 'demo@retentionpro.com' && password === 'demo123' && role === 'user') {
        const demoUser = {
          id: 'demo-user-id',
          email: 'demo@retentionpro.com',
          emailVerified: true,
          name: 'Demo User',
          firstName: 'Demo',
          lastName: 'User',
          company: 'Demo Company',
          phone: '+1 (555) 123-4567',
          website: 'https://demo.com',
          registrationDate: '2024-01-15',
          lastLogin: 'Just now',
          status: 'active' as const,
          role: 'user' as const,
          permissions: [
            'campaigns.view', 'campaigns.create', 'campaigns.edit',
            'sequences.view', 'sequences.create', 'sequences.edit',
            'lists.view', 'lists.create', 'lists.edit',
            'contacts.view', 'contacts.create', 'contacts.edit',
            'leads.view', 'leads.create', 'leads.edit',
            'templates.view', 'templates.create', 'templates.edit',
            'whatsapp.view', 'whatsapp.create', 'whatsapp.edit',
            'automation.view', 'automation.create', 'automation.edit',
            'integrations.view', 'integrations.create', 'integrations.edit',
            'analytics.view'
          ],
          subscription: {
            plan: 'professional',
            maxUsers: 25,
            currentUsers: 1,
            maxTeamMembers: {
              marketing: 10,
              sales: 10,
              tech: 3,
              admin: 2
            },
            aiGenerations: 15,
            maxAiGenerations: 100
          }
        };
        
        setUser(demoUser);
        return true;
      }

      // For demo purposes, handle the demo admin credentials
      if (email === 'admin@retentionpro.com' && password === 'admin123' && role === 'admin') {
        // Create a demo admin user session
        const demoAdmin = {
          id: 'demo-admin-id',
          email: 'admin@retentionpro.com',
          emailVerified: true,
          name: 'Admin User',
          firstName: 'Admin',
          lastName: 'User',
          company: 'RetentionPro',
          phone: '+1 (555) 987-6543',
          website: 'https://retentionpro.com',
          registrationDate: '2024-01-01',
          lastLogin: 'Just now',
          status: 'active' as const,
          role: 'super_admin' as const,
          permissions: ['*'],
          subscription: {
            plan: 'enterprise',
            maxUsers: -1,
            currentUsers: 1,
            maxTeamMembers: {
              marketing: -1,
              sales: -1,
              tech: -1,
              admin: -1
            },
            aiGenerations: 50,
            maxAiGenerations: -1
          }
        };
        
        setUser(demoAdmin);
        return true;
      }

      const { data, error } = await signIn(email, password);
      
      if (error) {
        console.error('Login error:', error);
        return false;
      }

      if (data.user) {
        const profile = await getCurrentProfile();
        if (profile) {
          // Check if this is admin login and user is platform admin
          if (role === 'admin' && !profile.is_platform_admin) {
            await signOut();
            return false;
          }
          
          setUser(convertProfileToUser(profile));
          return true;
        }
      }
      
      return false;
    } catch (error) {
      console.error('Login failed:', error);
      return false;
    }
  };

  const register = async (userData: any): Promise<boolean> => {
    try {
      const { data, error } = await signUp({
        email: userData.email,
        password: userData.password,
        firstName: userData.firstName,
        lastName: userData.lastName,
        company: userData.company,
        phone: userData.phone,
        website: userData.website,
        plan: userData.plan
      });

      if (error) {
        console.error('Registration error:', error);
        return false;
      }

      // User will be automatically logged in after email verification
      return true;
    } catch (error) {
      console.error('Registration failed:', error);
      return false;
    }
  };

  const verifyEmail = async (token: string): Promise<boolean> => {
    try {
      const userToVerify = users.find(u => u.verificationToken === token);
      if (userToVerify) {
        const updatedUser = { ...userToVerify, emailVerified: true, verificationToken: undefined };
        setUsers(prev => prev.map(u => u.id === userToVerify.id ? updatedUser : u));
        
        if (user?.id === userToVerify.id) {
          setUser(updatedUser);
        }
        return true;
      }
      return false;
    } catch (error) {
      console.error('Email verification failed:', error);
      return false;
    }
  };

  const resendVerification = async (email: string): Promise<boolean> => {
    try {
      const userToResend = users.find(u => u.email === email);
      if (userToResend && !userToResend.emailVerified) {
        const newToken = `verify_${Math.random().toString(36).substr(2, 9)}`;
        setUsers(prev => prev.map(u => 
          u.email === email ? { ...u, verificationToken: newToken } : u
        ));
        
        console.log('Verification email resent to:', email);
        console.log('New verification link:', `${window.location.origin}/verify-email?token=${newToken}`);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Resend verification failed:', error);
      return false;
    }
  };

  const loginWithGoogle = async (): Promise<boolean> => {
    const { mergeAnonymousProfile } = useIntegrations();
    
    try {
      // Simulate Google OAuth flow
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const googleUser = {
        id: `google_${Date.now()}`,
        email: 'user@gmail.com',
        name: 'Google User',
        firstName: 'Google',
        lastName: 'User',
        company: 'Google Inc.',
        phone: '',
        website: '',
        registrationDate: new Date().toISOString().split('T')[0],
        lastLogin: 'Just now',
        status: 'active',
        emailVerified: true, // Google accounts are pre-verified
        role: 'user',
        subscription: {
          plan: 'starter',
          aiGenerations: 0,
          maxAiGenerations: 10
        }
      };
      
      setUsers(prev => [...prev, googleUser]);
      setUser(googleUser);
      
      // Check for anonymous profile merge
      const anonymousUserId = localStorage.getItem('retentionpro_anonymous_id');
      if (anonymousUserId) {
        mergeAnonymousProfile(anonymousUserId, {
          email: googleUser.email,
          name: googleUser.name,
          firstName: googleUser.firstName,
          lastName: googleUser.lastName,
          company: googleUser.company,
          phone: googleUser.phone,
          plan: 'starter'
        });
        localStorage.removeItem('retentionpro_anonymous_id');
      }
      
      return true;
    } catch (error) {
      console.error('Google login failed:', error);
      return false;
    }
  };

  const addUser = (newUser: User) => {
    setUsers(prev => [...prev, newUser]);
  };

  const updateUserPlan = (userId: string, planData: any) => {
    setUsers(prev => prev.map(user => 
      user.id === userId 
        ? { ...user, subscription: { ...user.subscription, ...planData } }
        : user
    ));
  };

  const grantSpecialAccess = (userEmail: string, specialPlan: any) => {
    setUsers(prev => prev.map(user => 
      user.email === userEmail 
        ? { 
            ...user, 
            subscription: { 
              ...user.subscription, 
              plan: 'special',
              customLimits: specialPlan.customLimits,
              specialPlan: {
                name: specialPlan.planName,
                expiryDate: specialPlan.expiryDate,
                notes: specialPlan.notes
              }
            } 
          }
        : user
    ));
  };

  const addContactRequest = async (request: any): Promise<boolean> => {
    try {
      const newRequest: ContactRequest = {
        id: `req-${Date.now()}`,
        ...request
      };
      
      setContactRequests(prev => [...prev, newRequest]);
      return true;
    } catch (error) {
      console.error('Failed to add contact request:', error);
      return false;
    }
  };

  const updateContactRequestStatus = (id: string, status: string, notes?: string, assignedTo?: string) => {
    setContactRequests(prev => prev.map(request => 
      request.id === id 
        ? { 
            ...request, 
            status: status as any,
            notes: notes || request.notes,
            assignedTo: assignedTo || request.assignedTo
          }
        : request
    ));
  };

  const deleteContactRequest = (id: string) => {
    setContactRequests(prev => prev.filter(request => request.id !== id));
  };

  const logout = () => {
    signOut().then(() => {
      setUser(null);
    });
  };

  const isAdmin = user?.role === 'super_admin' || (user?.role === 'admin' && user?.permissions?.includes('*'));
  const isSuperAdmin = user?.role === 'super_admin';

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAdmin, 
      isSuperAdmin,
      hasPermission,
      canAccessSection,
      getUsersByRole,
      inviteUser,
      updateUserRole,
      updateUserTeamRole,
      login, 
      register, 
      verifyEmail, 
      resendVerification, 
      loginWithGoogle, 
      logout, 
      users, 
      addUser, 
      updateUserPlan, 
      grantSpecialAccess,
      contactRequests,
      addContactRequest,
      updateContactRequestStatus,
      deleteContactRequest
    }}>
      {children}
    </AuthContext.Provider>
  );
};