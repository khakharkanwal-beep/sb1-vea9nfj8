import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface Integration {
  id: string;
  name: string;
  type: 'analytics' | 'communication' | 'crm' | 'email' | 'ai';
  status: 'connected' | 'disconnected' | 'error';
  config: any;
  lastSync?: string;
  events?: any[];
  contacts?: any[];
  segments?: any[];
}

interface IntegrationContextType {
  integrations: Integration[];
  connectIntegration: (id: string, config: any) => Promise<boolean>;
  disconnectIntegration: (id: string) => void;
  getIntegration: (id: string) => Integration | undefined;
  syncIntegration: (id: string) => Promise<void>;
  trackEvent: (event: string, data: any) => void;
  getEvents: (integrationId?: string) => any[];
  syncContacts: (integrationId: string) => Promise<any[]>;
  createAnonymousProfile: (userId: string, eventData: any) => void;
  mergeAnonymousProfile: (anonymousUserId: string, identifiedUser: any) => void;
  getAnonymousProfiles: () => any[];
  createSegment: (name: string, conditions: any[], source: string) => void;
  getSegments: () => any[];
  matchContacts: (newContacts: any[], source: string) => Promise<{ matched: any[], new: any[] }>;
}

const IntegrationContext = createContext<IntegrationContextType | undefined>(undefined);

export const useIntegrations = () => {
  const context = useContext(IntegrationContext);
  if (!context) {
    throw new Error('useIntegrations must be used within an IntegrationProvider');
  }
  return context;
};

interface IntegrationProviderProps {
  children: ReactNode;
}

export const IntegrationProvider: React.FC<IntegrationProviderProps> = ({ children }) => {
  const [integrations, setIntegrations] = useState<Integration[]>([
    {
      id: 'meta-pixel',
      name: 'Meta Pixel',
      type: 'analytics',
      status: 'disconnected',
      config: {},
      events: []
    },
    {
      id: 'appsflyer',
      name: 'AppsFlyer',
      type: 'analytics',
      status: 'disconnected',
      config: {},
      events: []
    },
    {
      id: 'firebase',
      name: 'Firebase',
      type: 'analytics',
      status: 'disconnected',
      config: {},
      events: []
    },
    {
      id: 'whatsapp-business',
      name: 'WhatsApp Business',
      type: 'communication',
      status: 'disconnected',
      config: {},
      events: []
    },
    {
      id: 'twilio',
      name: 'Twilio',
      type: 'communication',
      status: 'disconnected',
      config: {},
      events: []
    },
    {
      id: 'sendgrid',
      name: 'SendGrid',
      type: 'email',
      status: 'disconnected',
      config: {},
      events: []
    },
    {
      id: 'hubspot',
      name: 'HubSpot',
      type: 'crm',
      status: 'disconnected',
      config: {},
      events: []
    },
    {
      id: 'clevertap',
      name: 'CleverTap',
      type: 'analytics',
      status: 'disconnected',
      config: {},
      events: []
    },
    {
      id: 'openai',
      name: 'OpenAI',
      type: 'ai',
      status: 'disconnected',
      config: {},
      events: []
    },
    {
      id: 'shopify',
      name: 'Shopify',
      type: 'ecommerce',
      status: 'disconnected',
      config: {},
      events: [],
      contacts: [],
      segments: []
    },
    {
      id: 'magento',
      name: 'Magento',
      type: 'ecommerce',
      status: 'disconnected',
      config: {},
      events: [],
      contacts: [],
      segments: []
    },
    {
      id: 'woocommerce',
      name: 'WooCommerce',
      type: 'ecommerce',
      status: 'disconnected',
      config: {},
      events: [],
      contacts: [],
      segments: []
    },
    {
      id: 'website-api',
      name: 'Website API',
      type: 'ecommerce',
      status: 'disconnected',
      config: {},
      events: [],
      contacts: [],
      segments: []
    }
  ]);

  const [contactSegments, setContactSegments] = useState([
    {
      id: 'vip-customers',
      name: 'VIP Customers',
      conditions: [
        { field: 'total_spent', operator: 'greater_than', value: 1000 },
        { field: 'order_count', operator: 'greater_than', value: 5 }
      ],
      contactCount: 234,
      source: 'Shopify',
      type: 'dynamic'
    },
    {
      id: 'abandoned-cart',
      name: 'Abandoned Cart',
      conditions: [
        { field: 'cart_abandoned', operator: 'equals', value: true },
        { field: 'cart_date', operator: 'within_days', value: 7 }
      ],
      contactCount: 156,
      source: 'WooCommerce',
      type: 'dynamic'
    }
  ]);

  const [anonymousProfiles, setAnonymousProfiles] = useState<any[]>([]);
  const [identifiedContacts, setIdentifiedContacts] = useState<any[]>([]);

  const connectIntegration = async (id: string, config: any): Promise<boolean> => {
    try {
      // Simulate API connection
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setIntegrations(prev => prev.map(integration => 
        integration.id === id 
          ? { 
              ...integration, 
              status: 'connected', 
              config,
              lastSync: new Date().toISOString()
            }
          : integration
      ));

      // Start tracking events for analytics integrations
      if (['meta-pixel', 'appsflyer', 'firebase', 'clevertap'].includes(id)) {
        startEventTracking(id);
      }

      // Start contact sync for e-commerce integrations
      if (['shopify', 'magento', 'woocommerce', 'website-api'].includes(id)) {
        startContactSync(id);
      }

      return true;
    } catch (error) {
      console.error('Integration connection failed:', error);
      setIntegrations(prev => prev.map(integration => 
        integration.id === id 
          ? { ...integration, status: 'error' }
          : integration
      ));
      return false;
    }
  };

  const disconnectIntegration = (id: string) => {
    setIntegrations(prev => prev.map(integration => 
      integration.id === id 
        ? { ...integration, status: 'disconnected', config: {}, events: [] }
        : integration
    ));
  };

  const getIntegration = (id: string) => {
    return integrations.find(integration => integration.id === id);
  };

  const syncIntegration = async (id: string) => {
    const integration = getIntegration(id);
    if (!integration || integration.status !== 'connected') return;

    try {
      // Simulate sync
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setIntegrations(prev => prev.map(int => 
        int.id === id 
          ? { ...int, lastSync: new Date().toISOString() }
          : int
      ));
    } catch (error) {
      console.error('Sync failed:', error);
    }
  };

  const trackEvent = (event: string, data: any) => {
    const connectedAnalytics = integrations.filter(
      int => int.status === 'connected' && int.type === 'analytics'
    );

    connectedAnalytics.forEach(integration => {
      const eventData = {
        id: `event-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        event,
        data,
        timestamp: new Date().toISOString(),
        integration: integration.id
      };

      setIntegrations(prev => prev.map(int => 
        int.id === integration.id 
          ? { ...int, events: [...(int.events || []), eventData] }
          : int
      ));

      // Send to actual integration
      sendEventToIntegration(integration.id, eventData);
    });
    
    // Process event for contact segmentation and automation triggers
    if (data.contact_email || data.user_id) {
      processEventForAutomation(event, data);
    }
  };

  const getEvents = (integrationId?: string) => {
    if (integrationId) {
      const integration = getIntegration(integrationId);
      return integration?.events || [];
    }
    
    return integrations.flatMap(int => int.events || []);
  };

  const createAnonymousProfile = (userId: string, eventData: any) => {
    const existingProfile = anonymousProfiles.find(p => p.userId === userId);
    
    if (existingProfile) {
      // Update existing profile
      const updatedProfile = {
        ...existingProfile,
        events: [...existingProfile.events, eventData],
        lastActivity: new Date().toISOString(),
        sessionCount: existingProfile.sessionCount + (eventData.event === 'PageView' ? 1 : 0)
      };
      
      setAnonymousProfiles(prev => 
        prev.map(p => p.userId === userId ? updatedProfile : p)
      );
      
      // Evaluate for automatic segmentation based on behavior
      evaluateAnonymousSegmentation(updatedProfile);
    } else {
      // Create new anonymous profile
      const newProfile = {
        userId,
        events: [eventData],
        firstSeen: new Date().toISOString(),
        lastActivity: new Date().toISOString(),
        sessionCount: 1,
        deviceInfo: eventData.data?.userAgent || 'Unknown',
        isAnonymous: true,
        segments: []
      };
      
      setAnonymousProfiles(prev => [...prev, newProfile]);
    }
  };

  const mergeAnonymousProfile = (anonymousUserId: string, identifiedUser: any) => {
    const anonymousProfile = anonymousProfiles.find(p => p.userId === anonymousUserId);
    
    if (anonymousProfile) {
      // Merge anonymous data with identified user
      const mergedContact = {
        id: `contact_${Date.now()}`,
        email: identifiedUser.email,
        name: identifiedUser.name,
        firstName: identifiedUser.firstName,
        lastName: identifiedUser.lastName,
        company: identifiedUser.company,
        phone: identifiedUser.phone,
        anonymousUserId,
        identifiedAt: new Date().toISOString(),
        firstSeen: anonymousProfile.firstSeen,
        lastActivity: new Date().toISOString(),
        totalEvents: anonymousProfile.events.length,
        sessionCount: anonymousProfile.sessionCount,
        events: anonymousProfile.events,
        segments: determineSegments(anonymousProfile, identifiedUser),
        source: 'pixel_tracking',
        isAnonymous: false
      };
      
      setIdentifiedContacts(prev => [...prev, mergedContact]);
      
      // Remove from anonymous profiles
      setAnonymousProfiles(prev => prev.filter(p => p.userId !== anonymousUserId));
      
      // Track profile merge event
      trackEvent('profile_merged', {
        anonymous_user_id: anonymousUserId,
        identified_email: identifiedUser.email,
        events_merged: anonymousProfile.events.length,
        segments_assigned: mergedContact.segments.length
      });
      
      // Trigger automation workflows for the merged profile
      triggerAutomationWorkflows(mergedContact, 'profile_merged', {
        anonymous_events: anonymousProfile.events.length,
        identified_at: new Date().toISOString()
      });
      
      // Update campaign audiences
      updateCampaignAudiences(mergedContact);
      
      return mergedContact;
    }
    
    return null;
  };

  const determineSegments = (anonymousProfile: any, identifiedUser: any) => {
    const segments = ['Email Subscribers'];
    
    // Behavioral segments based on anonymous activity
    if (anonymousProfile.events.some((e: any) => e.event === 'Purchase')) {
      segments.push('Customers');
    }
    
    if (anonymousProfile.events.filter((e: any) => e.event === 'PageView').length > 10) {
      segments.push('Highly Engaged');
    }
    
    if (anonymousProfile.events.some((e: any) => e.event === 'AddToCart')) {
      segments.push('Cart Users');
    }
    
    // Plan-based segments
    if (identifiedUser.plan) {
      segments.push(`${identifiedUser.plan.charAt(0).toUpperCase() + identifiedUser.plan.slice(1)} Plan`);
    }
    
    return segments;
  };

  const evaluateAnonymousSegmentation = (profile: any) => {
    const behaviorSegments: string[] = [];
    
    // High engagement based on page views
    const pageViews = profile.events.filter((e: any) => e.event === 'PageView').length;
    if (pageViews > 10) {
      behaviorSegments.push('Highly Engaged Visitors');
    } else if (pageViews > 5) {
      behaviorSegments.push('Engaged Visitors');
    }
    
    // Shopping behavior
    const hasCartEvents = profile.events.some((e: any) => e.event === 'AddToCart');
    const hasPurchaseEvents = profile.events.some((e: any) => e.event === 'Purchase');
    
    if (hasPurchaseEvents) {
      behaviorSegments.push('Purchasers');
    } else if (hasCartEvents) {
      behaviorSegments.push('Cart Users');
    }
    
    // Form interaction
    const hasFormEvents = profile.events.some((e: any) => e.event === 'FormSubmit');
    if (hasFormEvents) {
      behaviorSegments.push('Form Interactors');
    }
    
    // Session duration and frequency
    if (profile.sessionCount > 5) {
      behaviorSegments.push('Frequent Visitors');
    }
    
    // Update profile with behavioral segments
    const updatedProfile = {
      ...profile,
      segments: [...new Set([...(profile.segments || []), ...behaviorSegments])]
    };
    
    setAnonymousProfiles(prev => 
      prev.map(p => p.userId === profile.userId ? updatedProfile : p)
    );
    
    // Track behavioral segmentation
    trackEvent('anonymous_segmented', {
      user_id: profile.userId,
      segments_assigned: behaviorSegments,
      total_events: profile.events.length,
      session_count: profile.sessionCount
    });
  };

  const getAnonymousProfiles = () => {
    return anonymousProfiles;
  };

  const syncContacts = async (integrationId: string): Promise<any[]> => {
    const integration = getIntegration(integrationId);
    if (!integration || integration.status !== 'connected') return [];

    try {
      // Simulate API call to fetch contacts
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock contact data based on integration type
      const mockContacts = generateMockContacts(integrationId);
      
      setIntegrations(prev => prev.map(int => 
        int.id === integrationId 
          ? { ...int, contacts: mockContacts, lastSync: new Date().toISOString() }
          : int
      ));
      
      return mockContacts;
    } catch (error) {
      console.error('Contact sync failed:', error);
      return [];
    }
  };

  const matchContacts = async (newContacts: any[], source: string): Promise<{ matched: any[], new: any[] }> => {
    // Enhanced contact matching with deduplication and segmentation
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Get all existing contacts from all integrations
    const existingContacts = new Map();
    integrations.forEach(int => {
      (int.contacts || []).forEach((contact: any) => {
        existingContacts.set(contact.email.toLowerCase(), contact);
      });
    });
    
    const matched: any[] = [];
    const newContactsList: any[] = [];
    
    newContacts.forEach(contact => {
      const emailKey = contact.email.toLowerCase();
      
      if (existingContacts.has(emailKey)) {
        // Contact exists - merge data
        const existingContact = existingContacts.get(emailKey);
        const mergedContact = {
          ...existingContact,
          ...contact,
          // Preserve creation date but update modification date
          created_at: existingContact.created_at,
          updated_at: new Date().toISOString(),
          // Merge sources
          sources: [...new Set([...(existingContact.sources || []), source])],
          // Merge tags
          tags: [...new Set([...(existingContact.tags || []), ...(contact.tags || [])])],
          // Update total spent if applicable
          totalSpent: Math.max(existingContact.totalSpent || 0, contact.totalSpent || 0),
          // Update order count
          orderCount: Math.max(existingContact.orderCount || 0, contact.orderCount || 0)
        };
        
        matched.push(mergedContact);
        
        // Update the contact in the integration
        setIntegrations(prev => prev.map(int => ({
          ...int,
          contacts: (int.contacts || []).map((c: any) => 
            c.email.toLowerCase() === emailKey ? mergedContact : c
          )
        })));
        
        trackEvent('contact_updated', {
          email: contact.email,
          source,
          updated_fields: Object.keys(contact),
          merge_sources: mergedContact.sources
        });
        
        // Re-evaluate segments for updated contact
        evaluateContactSegments(mergedContact, source);
        
      } else {
        // New contact - add to database
        const newContact = {
          ...contact,
          id: `contact_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          sources: [source],
          tags: contact.tags || [],
          segments: [],
          status: 'active',
          email_subscribed: true,
          sms_subscribed: !!contact.phone,
          push_subscribed: false,
          whatsapp_subscribed: false
        };
        
        newContactsList.push(newContact);
        
        trackEvent('contact_created', {
          email: contact.email,
          source,
          contact_data: newContact
        });
        
        // Evaluate segments for new contact
        evaluateContactSegments(newContact, source);
        
        // Trigger welcome sequences if applicable
        triggerWelcomeSequences(newContact, source);
      }
    });
    
    return { matched, new: newContactsList };
  };

  const createSegment = (name: string, conditions: any[], source: string) => {
    const newSegment = {
      id: `segment-${Date.now()}`,
      name,
      conditions,
      contactCount: Math.floor(Math.random() * 500) + 50,
      source,
      type: 'dynamic',
      lastUpdated: new Date().toISOString()
    };
    
    setContactSegments(prev => [...prev, newSegment]);
    
    trackEvent('segment_created', {
      segment_name: name,
      conditions_count: conditions.length,
      source
    });
  };

  const getSegments = () => {
    return contactSegments;
  };

  const evaluateContactSegments = (contact: any, source: string) => {
    const applicableSegments: string[] = [];
    
    // Source-based segmentation
    if (source === 'shopify' || source === 'magento' || source === 'woocommerce') {
      applicableSegments.push('E-commerce Customers');
      
      // Value-based segmentation
      if (contact.totalSpent > 1000) {
        applicableSegments.push('VIP Customers');
      } else if (contact.totalSpent > 500) {
        applicableSegments.push('High Value Customers');
      }
      
      // Purchase behavior segmentation
      if (contact.orderCount > 5) {
        applicableSegments.push('Repeat Customers');
      } else if (contact.orderCount === 1) {
        applicableSegments.push('First Time Buyers');
      }
      
      // Recent activity segmentation
      if (contact.lastPurchase) {
        const daysSinceLastPurchase = Math.floor(
          (new Date().getTime() - new Date(contact.lastPurchase).getTime()) / (1000 * 60 * 60 * 24)
        );
        
        if (daysSinceLastPurchase <= 30) {
          applicableSegments.push('Recent Buyers');
        } else if (daysSinceLastPurchase > 90) {
          applicableSegments.push('Inactive Customers');
        }
      }
    }
    
    // Lead source segmentation
    if (source === 'website_form' || source === 'landing_page') {
      applicableSegments.push('Website Leads');
    } else if (source === 'social_media') {
      applicableSegments.push('Social Media Leads');
    } else if (source === 'referral') {
      applicableSegments.push('Referral Leads');
    }
    
    // Subscription preferences
    if (contact.email_subscribed) {
      applicableSegments.push('Email Subscribers');
    }
    if (contact.sms_subscribed) {
      applicableSegments.push('SMS Subscribers');
    }
    if (contact.whatsapp_subscribed) {
      applicableSegments.push('WhatsApp Subscribers');
    }
    
    // Company size segmentation
    if (contact.company) {
      applicableSegments.push('Business Contacts');
      
      // Add industry-specific segments based on company domain or name
      const companyName = contact.company.toLowerCase();
      if (companyName.includes('tech') || companyName.includes('software')) {
        applicableSegments.push('Technology Sector');
      } else if (companyName.includes('retail') || companyName.includes('store')) {
        applicableSegments.push('Retail Sector');
      }
    }
    
    // Geographic segmentation (if available)
    if (contact.country) {
      applicableSegments.push(`${contact.country} Contacts`);
    }
    
    // Update contact with segments
    contact.segments = [...new Set([...(contact.segments || []), ...applicableSegments])];
    
    // Create dynamic segments if they don't exist
    applicableSegments.forEach(segmentName => {
      const existingSegment = contactSegments.find(s => s.name === segmentName);
      if (!existingSegment) {
        const newSegment = {
          id: `segment-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          name: segmentName,
          conditions: getSegmentConditions(segmentName, source),
          contactCount: 1,
          source: 'Auto-generated',
          type: 'dynamic',
          lastUpdated: new Date().toISOString()
        };
        setContactSegments(prev => [...prev, newSegment]);
      } else {
        // Update contact count
        setContactSegments(prev => prev.map(s => 
          s.name === segmentName 
            ? { ...s, contactCount: s.contactCount + 1, lastUpdated: new Date().toISOString() }
            : s
        ));
      }
    });
    
    // Track segmentation event
    trackEvent('contact_segmented', {
      contact_email: contact.email,
      source,
      segments_assigned: applicableSegments,
      total_segments: applicableSegments.length
    });
  };

  const getSegmentConditions = (segmentName: string, source: string) => {
    const conditionsMap: { [key: string]: any[] } = {
      'VIP Customers': [
        { field: 'total_spent', operator: 'greater_than', value: 1000 },
        { field: 'order_count', operator: 'greater_than', value: 5 }
      ],
      'High Value Customers': [
        { field: 'total_spent', operator: 'greater_than', value: 500 },
        { field: 'total_spent', operator: 'less_than_or_equal', value: 1000 }
      ],
      'Repeat Customers': [
        { field: 'order_count', operator: 'greater_than', value: 5 }
      ],
      'First Time Buyers': [
        { field: 'order_count', operator: 'equals', value: 1 }
      ],
      'Recent Buyers': [
        { field: 'last_purchase', operator: 'within_days', value: 30 }
      ],
      'Inactive Customers': [
        { field: 'last_purchase', operator: 'older_than_days', value: 90 }
      ],
      'Email Subscribers': [
        { field: 'email_subscribed', operator: 'equals', value: true }
      ],
      'SMS Subscribers': [
        { field: 'sms_subscribed', operator: 'equals', value: true }
      ],
      'WhatsApp Subscribers': [
        { field: 'whatsapp_subscribed', operator: 'equals', value: true }
      ],
      'E-commerce Customers': [
        { field: 'source', operator: 'in', value: ['shopify', 'magento', 'woocommerce'] }
      ],
      'Website Leads': [
        { field: 'source', operator: 'in', value: ['website_form', 'landing_page'] }
      ],
      'Business Contacts': [
        { field: 'company', operator: 'not_empty', value: null }
      ]
    };
    
    return conditionsMap[segmentName] || [
      { field: 'source', operator: 'equals', value: source }
    ];
  };

  const triggerWelcomeSequences = (contact: any, source: string) => {
    // Trigger appropriate welcome sequences based on source and contact data
    const sequencesToTrigger: string[] = [];
    
    // Source-based sequence triggers
    if (source === 'shopify' || source === 'magento' || source === 'woocommerce') {
      sequencesToTrigger.push('E-commerce Welcome Series');
    } else if (source === 'website_form') {
      sequencesToTrigger.push('Website Lead Nurture');
    } else if (source === 'social_media') {
      sequencesToTrigger.push('Social Media Welcome');
    } else {
      sequencesToTrigger.push('General Welcome Series');
    }
    
    // Value-based sequence triggers
    if (contact.totalSpent > 500) {
      sequencesToTrigger.push('High Value Customer Onboarding');
    }
    
    // Subscription preference-based triggers
    if (contact.sms_subscribed) {
      sequencesToTrigger.push('SMS Welcome Series');
    }
    if (contact.whatsapp_subscribed) {
      sequencesToTrigger.push('WhatsApp Welcome Flow');
    }
    
    // Track sequence triggers
    sequencesToTrigger.forEach(sequenceName => {
      trackEvent('sequence_triggered', {
        contact_email: contact.email,
        sequence_name: sequenceName,
        trigger_source: source,
        trigger_reason: 'new_contact'
      });
    });
    
    console.log(`Triggered sequences for ${contact.email}:`, sequencesToTrigger);
  };

  const triggerAutomationWorkflows = (contact: any, eventType: string, eventData: any) => {
    // Trigger automation workflows based on contact events
    const workflowTriggers = [
      {
        name: 'New Contact Workflow',
        condition: eventType === 'contact_created',
        actions: ['send_welcome_email', 'add_to_nurture_sequence']
      },
      {
        name: 'Purchase Follow-up',
        condition: eventType === 'purchase_completed',
        actions: ['send_thank_you_email', 'request_review', 'add_to_vip_segment']
      },
      {
        name: 'Cart Abandonment',
        condition: eventType === 'cart_abandoned',
        actions: ['send_cart_reminder', 'offer_discount']
      },
      {
        name: 'High Value Customer',
        condition: eventType === 'contact_updated' && contact.totalSpent > 1000,
        actions: ['add_vip_tag', 'assign_account_manager', 'send_vip_welcome']
      }
    ];
    
    workflowTriggers.forEach(workflow => {
      if (workflow.condition) {
        trackEvent('automation_triggered', {
          contact_email: contact.email,
          workflow_name: workflow.name,
          trigger_event: eventType,
          planned_actions: workflow.actions
        });
        
        console.log(`Triggered automation: ${workflow.name} for ${contact.email}`);
      }
    });
  };

  const updateCampaignAudiences = (contact: any) => {
    // Update campaign audiences based on contact segments
    const contactSegmentNames = contact.segments || [];
    
    // Simulate updating campaign audiences
    contactSegmentNames.forEach(segmentName => {
      trackEvent('campaign_audience_updated', {
        contact_email: contact.email,
        segment_name: segmentName,
        action: 'contact_added'
      });
    });
    
    console.log(`Updated campaign audiences for ${contact.email} in segments:`, contactSegmentNames);
  };

  const generateMockContacts = (integrationId: string) => {
    const baseContacts = [
      {
        email: 'customer1@example.com',
        firstName: 'John',
        lastName: 'Smith',
        phone: '+1234567890',
        totalSpent: 1250.00,
        orderCount: 8,
        lastPurchase: '2024-01-10',
        tags: ['VIP', 'Repeat Customer']
      },
      {
        email: 'customer2@example.com',
        firstName: 'Sarah',
        lastName: 'Johnson',
        phone: '+1987654321',
        totalSpent: 450.00,
        orderCount: 3,
        lastPurchase: '2024-01-08',
        tags: ['New Customer']
      }
    ];
    
    // Add integration-specific data
    return baseContacts.map(contact => ({
      ...contact,
      source: integrationId,
      syncedAt: new Date().toISOString(),
      integrationData: {
        [integrationId]: {
          customerId: `${integrationId}_${Math.random().toString(36).substr(2, 9)}`,
          lastSync: new Date().toISOString()
        }
      }
    }));
  };

  const startContactSync = (integrationId: string) => {
    // Simulate periodic contact sync
    const interval = setInterval(async () => {
      const contacts = await syncContacts(integrationId);
      if (contacts.length > 0) {
        await matchContacts(contacts, integrationId);
      }
    }, 30000); // Every 30 seconds for demo

    // Clean up after 10 minutes
    setTimeout(() => clearInterval(interval), 600000);
  };
  const startEventTracking = (integrationId: string) => {
    // Simulate receiving events from integration
    const interval = setInterval(() => {
      const events = [
        'page_view',
        'button_click',
        'form_submit',
        'purchase',
        'add_to_cart',
        'sign_up',
        'login'
      ];
      
      const randomEvent = events[Math.floor(Math.random() * events.length)];
      trackEvent(randomEvent, {
        source: integrationId,
        value: Math.floor(Math.random() * 100),
        user_id: `user_${Math.floor(Math.random() * 1000)}`
      });
    }, 10000); // Every 10 seconds

    // Clean up after 5 minutes (for demo)
    setTimeout(() => clearInterval(interval), 300000);
  };

  const sendEventToIntegration = (integrationId: string, eventData: any) => {
    // Simulate sending event to external integration
    console.log(`Sending event to ${integrationId}:`, eventData);
    
    // In real implementation, this would make API calls to:
    // - Meta Pixel: fbq('track', event, data)
    // - AppsFlyer: AF.logEvent(event, data)
    // - Firebase: analytics.logEvent(event, data)
    // - CleverTap: clevertap.event.push(event, data)
  };

  const processEventForAutomation = (eventType: string, eventData: any) => {
    // Find the contact associated with this event
    let contact = null;
    
    if (eventData.contact_email) {
      // Find contact by email across all integrations
      for (const integration of integrations) {
        const foundContact = (integration.contacts || []).find((c: any) => 
          c.email.toLowerCase() === eventData.contact_email.toLowerCase()
        );
        if (foundContact) {
          contact = foundContact;
          break;
        }
      }
    }
    
    if (!contact) return;
    
    // Update contact's last activity
    contact.lastActivity = new Date().toISOString();
    
    // Process specific events for segmentation
    switch (eventType) {
      case 'purchase_completed':
        // Update purchase data
        contact.totalSpent = (contact.totalSpent || 0) + (eventData.amount || 0);
        contact.orderCount = (contact.orderCount || 0) + 1;
        contact.lastPurchase = new Date().toISOString();
        
        // Re-evaluate segments
        evaluateContactSegments(contact, contact.source || 'unknown');
        
        // Trigger post-purchase workflows
        triggerAutomationWorkflows(contact, 'purchase_completed', eventData);
        break;
        
      case 'cart_abandoned':
        // Add to cart abandonment segment
        if (!contact.segments.includes('Cart Abandoners')) {
          contact.segments.push('Cart Abandoners');
        }
        
        // Trigger cart recovery workflows
        triggerAutomationWorkflows(contact, 'cart_abandoned', eventData);
        break;
        
      case 'email_opened':
        // Update engagement metrics
        contact.emailEngagement = (contact.emailEngagement || 0) + 1;
        contact.lastEmailOpened = new Date().toISOString();
        
        // Add to engaged segments if threshold met
        if (contact.emailEngagement >= 5 && !contact.segments.includes('Email Engaged')) {
          contact.segments.push('Email Engaged');
        }
        break;
        
      case 'link_clicked':
        // Update click engagement
        contact.clickEngagement = (contact.clickEngagement || 0) + 1;
        contact.lastLinkClicked = new Date().toISOString();
        
        // Add to highly engaged if threshold met
        if (contact.clickEngagement >= 3 && !contact.segments.includes('Highly Engaged')) {
          contact.segments.push('Highly Engaged');
        }
        break;
        
      case 'form_submitted':
        // Add to lead segments
        if (!contact.segments.includes('Form Leads')) {
          contact.segments.push('Form Leads');
        }
        
        // Trigger lead nurture workflows
        triggerAutomationWorkflows(contact, 'form_submitted', eventData);
        break;
    }
    
    // Update contact in integrations
    setIntegrations(prev => prev.map(int => ({
      ...int,
      contacts: (int.contacts || []).map((c: any) => 
        c.email.toLowerCase() === contact.email.toLowerCase() ? contact : c
      )
    })));
    
    // Update campaign audiences
    updateCampaignAudiences(contact);
  };

  return (
    <IntegrationContext.Provider value={{
      integrations,
      connectIntegration,
      disconnectIntegration,
      getIntegration,
      syncIntegration,
      trackEvent,
      getEvents,
      syncContacts,
      createAnonymousProfile,
      mergeAnonymousProfile,
      getAnonymousProfiles,
      createSegment,
      getSegments,
      matchContacts
    }}>
      {children}
    </IntegrationContext.Provider>
  );
};