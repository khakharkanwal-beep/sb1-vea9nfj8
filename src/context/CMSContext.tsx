import React, { createContext, useContext, useState, ReactNode } from 'react';

interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  image: string;
  quote: string;
  rating: number;
}

interface Stat {
  id: string;
  number: string;
  label: string;
}

interface Feature {
  id: string;
  icon: string;
  title: string;
  description: string;
  color: string;
}

interface Integration {
  id: string;
  name: string;
  icon: string;
  category: string;
}

interface HomepageContent {
  hero: {
    title: string;
    subtitle: string;
    description: string;
    primaryButtonText: string;
    primaryButtonUrl: string;
    secondaryButtonText: string;
    secondaryButtonUrl: string;
    backgroundImage?: string;
    backgroundGradient: string;
  };
  stats: Stat[];
  features: Feature[];
  integrations: Integration[];
  testimonials: Testimonial[];
  cta: {
    title: string;
    description: string;
    primaryButtonText: string;
    primaryButtonUrl: string;
    secondaryButtonText: string;
    secondaryButtonUrl: string;
  };
}

interface CMSContextType {
  homepageContent: HomepageContent;
  updateHomepageContent: (section: keyof HomepageContent, content: any) => void;
  addTestimonial: (testimonial: Omit<Testimonial, 'id'>) => void;
  updateTestimonial: (id: string, testimonial: Partial<Testimonial>) => void;
  deleteTestimonial: (id: string) => void;
  addStat: (stat: Omit<Stat, 'id'>) => void;
  updateStat: (id: string, stat: Partial<Stat>) => void;
  deleteStat: (id: string) => void;
  addFeature: (feature: Omit<Feature, 'id'>) => void;
  updateFeature: (id: string, feature: Partial<Feature>) => void;
  deleteFeature: (id: string) => void;
  addIntegration: (integration: Omit<Integration, 'id'>) => void;
  updateIntegration: (id: string, integration: Partial<Integration>) => void;
  deleteIntegration: (id: string) => void;
}

const CMSContext = createContext<CMSContextType | undefined>(undefined);

export const useCMS = () => {
  const context = useContext(CMSContext);
  if (!context) {
    throw new Error('useCMS must be used within a CMSProvider');
  }
  return context;
};

interface CMSProviderProps {
  children: ReactNode;
}

export const CMSProvider: React.FC<CMSProviderProps> = ({ children }) => {
  const [homepageContent, setHomepageContent] = useState<HomepageContent>({
    hero: {
      title: 'The Ultimate Customer Retention Marketing Platform',
      subtitle: 'Unify your email, SMS, push notifications, and WhatsApp marketing',
      description: 'AI-powered automation, advanced segmentation, and comprehensive analytics across all touchpoints.',
      primaryButtonText: 'Start Free Trial',
      primaryButtonUrl: '/register',
      secondaryButtonText: 'Watch Demo',
      secondaryButtonUrl: '#demo',
      backgroundGradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    stats: [
      { id: '1', number: '50K+', label: 'Active Users' },
      { id: '2', number: '99.9%', label: 'Uptime' },
      { id: '3', number: '40%', label: 'Avg. Retention Increase' },
      { id: '4', number: '24/7', label: 'Support' }
    ],
    features: [
      {
        id: '1',
        icon: 'Mail',
        title: 'Multi-Channel Campaigns',
        description: 'Unified email, SMS, push notifications, and WhatsApp marketing with advanced automation',
        color: 'blue'
      },
      {
        id: '2',
        icon: 'Bot',
        title: 'AI-Powered Content',
        description: 'Generate compelling content, optimize campaigns, and personalize messages with AI',
        color: 'purple'
      },
      {
        id: '3',
        icon: 'Users',
        title: 'Smart Segmentation',
        description: 'Event-based contact segmentation with real-time profile building and behavioral targeting',
        color: 'green'
      },
      {
        id: '4',
        icon: 'Workflow',
        title: 'Visual Automation',
        description: 'Drag-and-drop workflow builder with conditional logic and multi-step sequences',
        color: 'orange'
      },
      {
        id: '5',
        icon: 'BarChart3',
        title: 'Advanced Analytics',
        description: 'Comprehensive dashboards with funnel analysis, attribution, and ROI tracking',
        color: 'red'
      },
      {
        id: '6',
        icon: 'Globe',
        title: 'Universal Integrations',
        description: 'Connect with 50+ platforms including Shopify, HubSpot, Meta Pixel, and custom APIs',
        color: 'indigo'
      }
    ],
    integrations: [
      { id: '1', name: 'Shopify', icon: '🛍️', category: 'E-commerce' },
      { id: '2', name: 'Meta Pixel', icon: '📘', category: 'Analytics' },
      { id: '3', name: 'HubSpot', icon: '🧡', category: 'CRM' },
      { id: '4', name: 'Firebase', icon: '🔥', category: 'Analytics' },
      { id: '5', name: 'Twilio', icon: '💬', category: 'Communication' },
      { id: '6', name: 'SendGrid', icon: '📧', category: 'Email' },
      { id: '7', name: 'AppsFlyer', icon: '🚀', category: 'Analytics' },
      { id: '8', name: 'CleverTap', icon: '🎯', category: 'Analytics' },
      { id: '9', name: 'Magento', icon: '📦', category: 'E-commerce' },
      { id: '10', name: 'WooCommerce', icon: '🛒', category: 'E-commerce' },
      { id: '11', name: 'WhatsApp', icon: '💚', category: 'Communication' },
      { id: '12', name: 'OpenAI', icon: '🤖', category: 'AI' },
      { id: '13', name: 'Salesforce', icon: '☁️', category: 'CRM' },
      { id: '14', name: 'Klaviyo', icon: '📊', category: 'Email' },
      { id: '15', name: 'Mailchimp', icon: '🐵', category: 'Email' },
      { id: '16', name: 'Stripe', icon: '💳', category: 'Payments' }
    ],
    testimonials: [
      {
        id: '1',
        name: 'Sarah Johnson',
        role: 'Marketing Director',
        company: 'TechCorp',
        image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150',
        quote: 'RetentionPro increased our customer retention by 40% in just 3 months. The AI features are game-changing.',
        rating: 5
      },
      {
        id: '2',
        name: 'Michael Chen',
        role: 'CEO',
        company: 'StartupXYZ',
        image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=150&h=150',
        quote: 'The multi-channel approach helped us reach customers where they are. Our engagement rates doubled.',
        rating: 5
      },
      {
        id: '3',
        name: 'Emily Davis',
        role: 'Growth Manager',
        company: 'E-commerce Plus',
        image: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=150&h=150',
        quote: 'Seamless Shopify integration made customer segmentation effortless. Highly recommend!',
        rating: 5
      }
    ],
    cta: {
      title: 'Ready to Transform Your Marketing?',
      description: 'Join thousands of businesses already using RetentionPro to increase customer retention and drive growth.',
      primaryButtonText: 'Start Your Free Trial',
      primaryButtonUrl: '/register',
      secondaryButtonText: 'Schedule Demo',
      secondaryButtonUrl: '#demo'
    }
  });

  const updateHomepageContent = (section: keyof HomepageContent, content: any) => {
    setHomepageContent(prev => ({
      ...prev,
      [section]: content
    }));
  };

  const addTestimonial = (testimonial: Omit<Testimonial, 'id'>) => {
    const newTestimonial = {
      ...testimonial,
      id: `testimonial-${Date.now()}`
    };
    setHomepageContent(prev => ({
      ...prev,
      testimonials: [...prev.testimonials, newTestimonial]
    }));
  };

  const updateTestimonial = (id: string, testimonial: Partial<Testimonial>) => {
    setHomepageContent(prev => ({
      ...prev,
      testimonials: prev.testimonials.map(t => 
        t.id === id ? { ...t, ...testimonial } : t
      )
    }));
  };

  const deleteTestimonial = (id: string) => {
    setHomepageContent(prev => ({
      ...prev,
      testimonials: prev.testimonials.filter(t => t.id !== id)
    }));
  };

  const addStat = (stat: Omit<Stat, 'id'>) => {
    const newStat = {
      ...stat,
      id: `stat-${Date.now()}`
    };
    setHomepageContent(prev => ({
      ...prev,
      stats: [...prev.stats, newStat]
    }));
  };

  const updateStat = (id: string, stat: Partial<Stat>) => {
    setHomepageContent(prev => ({
      ...prev,
      stats: prev.stats.map(s => 
        s.id === id ? { ...s, ...stat } : s
      )
    }));
  };

  const deleteStat = (id: string) => {
    setHomepageContent(prev => ({
      ...prev,
      stats: prev.stats.filter(s => s.id !== id)
    }));
  };

  const addFeature = (feature: Omit<Feature, 'id'>) => {
    const newFeature = {
      ...feature,
      id: `feature-${Date.now()}`
    };
    setHomepageContent(prev => ({
      ...prev,
      features: [...prev.features, newFeature]
    }));
  };

  const updateFeature = (id: string, feature: Partial<Feature>) => {
    setHomepageContent(prev => ({
      ...prev,
      features: prev.features.map(f => 
        f.id === id ? { ...f, ...feature } : f
      )
    }));
  };

  const deleteFeature = (id: string) => {
    setHomepageContent(prev => ({
      ...prev,
      features: prev.features.filter(f => f.id !== id)
    }));
  };

  const addIntegration = (integration: Omit<Integration, 'id'>) => {
    const newIntegration = {
      ...integration,
      id: `integration-${Date.now()}`
    };
    setHomepageContent(prev => ({
      ...prev,
      integrations: [...prev.integrations, newIntegration]
    }));
  };

  const updateIntegration = (id: string, integration: Partial<Integration>) => {
    setHomepageContent(prev => ({
      ...prev,
      integrations: prev.integrations.map(i => 
        i.id === id ? { ...i, ...integration } : i
      )
    }));
  };

  const deleteIntegration = (id: string) => {
    setHomepageContent(prev => ({
      ...prev,
      integrations: prev.integrations.filter(i => i.id !== id)
    }));
  };

  return (
    <CMSContext.Provider value={{
      homepageContent,
      updateHomepageContent,
      addTestimonial,
      updateTestimonial,
      deleteTestimonial,
      addStat,
      updateStat,
      deleteStat,
      addFeature,
      updateFeature,
      deleteFeature,
      addIntegration,
      updateIntegration,
      deleteIntegration
    }}>
      {children}
    </CMSContext.Provider>
  );
};