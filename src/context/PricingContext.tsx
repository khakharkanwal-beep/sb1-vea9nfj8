import React, { createContext, useContext, useState, ReactNode } from 'react';

interface PricingPlan {
  id: string;
  name: string;
  price: { monthly: number; yearly: number };
  description: string;
  icon: string;
  color: string;
  features: string[];
  limitations?: string[];
  cta: string;
  popular: boolean;
  enabled: boolean;
}

interface PricingContextType {
  plans: PricingPlan[];
  updatePlan: (planId: string, updates: Partial<PricingPlan>) => void;
  addPlan: (plan: PricingPlan) => void;
  deletePlan: (planId: string) => void;
  reorderPlans: (planIds: string[]) => void;
  getActivePlans: () => PricingPlan[];
}

const PricingContext = createContext<PricingContextType | undefined>(undefined);

export const usePricing = () => {
  const context = useContext(PricingContext);
  if (!context) {
    throw new Error('usePricing must be used within a PricingProvider');
  }
  return context;
};

interface PricingProviderProps {
  children: ReactNode;
}

export const PricingProvider: React.FC<PricingProviderProps> = ({ children }) => {
  const [plans, setPlans] = useState<PricingPlan[]>([
    {
      id: 'free',
      name: 'Free',
      price: { monthly: 0, yearly: 0 },
      description: 'Perfect for getting started',
      icon: 'Gift',
      color: 'green',
      features: [
        '1,000 contacts',
        '2,000 emails/month',
        '100 SMS/month',
        'Basic automation',
        '5 AI generations/month',
        'Email support'
      ],
      limitations: ['RetentionPro branding', 'Basic templates only'],
      cta: 'Start Free',
      popular: false,
      enabled: true
    },
    {
      id: 'starter',
      name: 'Starter',
      price: { monthly: 29, yearly: 290 },
      description: 'For growing businesses',
      icon: 'Zap',
      color: 'blue',
      features: [
        '5,000 contacts',
        '10,000 emails/month',
        '1,000 SMS/month',
        '5,000 push notifications/month',
        'Advanced automation',
        '10 AI generations/month',
        '3 integrations',
        'Email support'
      ],
      cta: 'Start Trial',
      popular: false,
      enabled: true
    },
    {
      id: 'professional',
      name: 'Professional',
      price: { monthly: 99, yearly: 990 },
      description: 'For scaling teams',
      icon: 'Users',
      color: 'purple',
      features: [
        '25,000 contacts',
        '100,000 emails/month',
        '10,000 SMS/month',
        '50,000 push notifications/month',
        '5,000 WhatsApp messages/month',
        'AI-powered optimization',
        '100 AI generations/month',
        'Unlimited integrations',
        'Priority support',
        'Custom domains'
      ],
      cta: 'Start Trial',
      popular: true,
      enabled: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: { monthly: 299, yearly: 2990 },
      description: 'For large organizations',
      icon: 'Crown',
      color: 'orange',
      features: [
        'Unlimited contacts',
        'Unlimited emails',
        'Unlimited SMS',
        'Unlimited push notifications',
        'Unlimited WhatsApp messages',
        'Unlimited AI generations',
        'Custom integrations',
        'Dedicated support',
        'White-label options',
        'Advanced security',
        'Custom reporting'
      ],
      cta: 'Contact Sales',
      popular: false,
      enabled: true
    }
  ]);

  const updatePlan = (planId: string, updates: Partial<PricingPlan>) => {
    setPlans(prev => prev.map(plan => 
      plan.id === planId ? { ...plan, ...updates } : plan
    ));
  };

  const addPlan = (plan: PricingPlan) => {
    setPlans(prev => [...prev, plan]);
  };

  const deletePlan = (planId: string) => {
    setPlans(prev => prev.filter(plan => plan.id !== planId));
  };

  const reorderPlans = (planIds: string[]) => {
    const reorderedPlans = planIds.map(id => plans.find(plan => plan.id === id)!).filter(Boolean);
    setPlans(reorderedPlans);
  };

  const getActivePlans = () => {
    return plans.filter(plan => plan.enabled);
  };

  return (
    <PricingContext.Provider value={{
      plans,
      updatePlan,
      addPlan,
      deletePlan,
      reorderPlans,
      getActivePlans
    }}>
      {children}
    </PricingContext.Provider>
  );
};