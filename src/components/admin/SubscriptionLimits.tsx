import React, { useState } from 'react';
import { Users, Mail, MessageSquare, Bell, Phone, Zap, Save } from 'lucide-react';

interface SubscriptionLimitsProps {
  onSave: (limits: any) => void;
  onClose: () => void;
  existingLimits?: any;
}

const SubscriptionLimits: React.FC<SubscriptionLimitsProps> = ({ onSave, onClose, existingLimits }) => {
  const [limits, setLimits] = useState({
    starter: {
      contacts: 5000,
      emailsPerMonth: 10000,
      smsPerMonth: 1000,
      pushPerMonth: 5000,
      whatsappPerMonth: 500,
      workflows: 5,
      integrations: 3,
      customDomains: 1,
      apiCalls: 10000,
      support: 'email'
    },
    professional: {
      contacts: 25000,
      emailsPerMonth: 100000,
      smsPerMonth: 10000,
      pushPerMonth: 50000,
      whatsappPerMonth: 5000,
      workflows: 25,
      integrations: 10,
      customDomains: 5,
      apiCalls: 100000,
      support: 'priority'
    },
    enterprise: {
      contacts: -1, // Unlimited
      emailsPerMonth: -1,
      smsPerMonth: -1,
      pushPerMonth: -1,
      whatsappPerMonth: -1,
      workflows: -1,
      integrations: -1,
      customDomains: -1,
      apiCalls: -1,
      support: 'dedicated'
    }
  });

  const plans = ['starter', 'professional', 'enterprise'];

  const handleLimitChange = (plan: string, field: string, value: number) => {
    setLimits(prev => ({
      ...prev,
      [plan]: {
        ...prev[plan as keyof typeof prev],
        [field]: value
      }
    }));
  };

  const handleSave = () => {
    onSave(limits);
  };

  const formatLimit = (value: number) => {
    if (value === -1) return 'Unlimited';
    if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
    if (value >= 1000) return `${(value / 1000).toFixed(0)}K`;
    return value.toString();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl max-w-6xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Subscription Limits Configuration</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            ×
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {plans.map((plan) => (
              <div key={plan} className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 capitalize">
                  {plan} Plan
                </h3>

                <div className="space-y-4">
                  {/* Contacts */}
                  <div>
                    <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                      <Users className="h-4 w-4 mr-2" />
                      Max Contacts
                    </label>
                    <input
                      type="number"
                      value={limits[plan as keyof typeof limits].contacts === -1 ? '' : limits[plan as keyof typeof limits].contacts}
                      onChange={(e) => handleLimitChange(plan, 'contacts', e.target.value ? parseInt(e.target.value) : -1)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Unlimited"
                    />
                  </div>

                  {/* Emails per Month */}
                  <div>
                    <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                      <Mail className="h-4 w-4 mr-2" />
                      Emails/Month
                    </label>
                    <input
                      type="number"
                      value={limits[plan as keyof typeof limits].emailsPerMonth === -1 ? '' : limits[plan as keyof typeof limits].emailsPerMonth}
                      onChange={(e) => handleLimitChange(plan, 'emailsPerMonth', e.target.value ? parseInt(e.target.value) : -1)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Unlimited"
                    />
                  </div>

                  {/* SMS per Month */}
                  <div>
                    <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                      <MessageSquare className="h-4 w-4 mr-2" />
                      SMS/Month
                    </label>
                    <input
                      type="number"
                      value={limits[plan as keyof typeof limits].smsPerMonth === -1 ? '' : limits[plan as keyof typeof limits].smsPerMonth}
                      onChange={(e) => handleLimitChange(plan, 'smsPerMonth', e.target.value ? parseInt(e.target.value) : -1)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Unlimited"
                    />
                  </div>

                  {/* Push Notifications per Month */}
                  <div>
                    <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                      <Bell className="h-4 w-4 mr-2" />
                      Push/Month
                    </label>
                    <input
                      type="number"
                      value={limits[plan as keyof typeof limits].pushPerMonth === -1 ? '' : limits[plan as keyof typeof limits].pushPerMonth}
                      onChange={(e) => handleLimitChange(plan, 'pushPerMonth', e.target.value ? parseInt(e.target.value) : -1)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Unlimited"
                    />
                  </div>

                  {/* WhatsApp per Month */}
                  <div>
                    <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                      <Phone className="h-4 w-4 mr-2" />
                      WhatsApp/Month
                    </label>
                    <input
                      type="number"
                      value={limits[plan as keyof typeof limits].whatsappPerMonth === -1 ? '' : limits[plan as keyof typeof limits].whatsappPerMonth}
                      onChange={(e) => handleLimitChange(plan, 'whatsappPerMonth', e.target.value ? parseInt(e.target.value) : -1)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Unlimited"
                    />
                  </div>

                  {/* Workflows */}
                  <div>
                    <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                      <Zap className="h-4 w-4 mr-2" />
                      Max Workflows
                    </label>
                    <input
                      type="number"
                      value={limits[plan as keyof typeof limits].workflows === -1 ? '' : limits[plan as keyof typeof limits].workflows}
                      onChange={(e) => handleLimitChange(plan, 'workflows', e.target.value ? parseInt(e.target.value) : -1)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Unlimited"
                    />
                  </div>

                  {/* Integrations */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Max Integrations
                    </label>
                    <input
                      type="number"
                      value={limits[plan as keyof typeof limits].integrations === -1 ? '' : limits[plan as keyof typeof limits].integrations}
                      onChange={(e) => handleLimitChange(plan, 'integrations', e.target.value ? parseInt(e.target.value) : -1)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Unlimited"
                    />
                  </div>

                  {/* Custom Domains */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Custom Domains
                    </label>
                    <input
                      type="number"
                      value={limits[plan as keyof typeof limits].customDomains === -1 ? '' : limits[plan as keyof typeof limits].customDomains}
                      onChange={(e) => handleLimitChange(plan, 'customDomains', e.target.value ? parseInt(e.target.value) : -1)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Unlimited"
                    />
                  </div>

                  {/* API Calls */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      API Calls/Month
                    </label>
                    <input
                      type="number"
                      value={limits[plan as keyof typeof limits].apiCalls === -1 ? '' : limits[plan as keyof typeof limits].apiCalls}
                      onChange={(e) => handleLimitChange(plan, 'apiCalls', e.target.value ? parseInt(e.target.value) : -1)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Unlimited"
                    />
                  </div>

                  {/* Support Level */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Support Level
                    </label>
                    <select
                      value={limits[plan as keyof typeof limits].support}
                      onChange={(e) => handleLimitChange(plan, 'support', e.target.value as any)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="email">Email Support</option>
                      <option value="priority">Priority Support</option>
                      <option value="dedicated">Dedicated Support</option>
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary Table */}
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Limits Summary</h3>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Feature
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Starter
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Professional
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Enterprise
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Contacts</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formatLimit(limits.starter.contacts)}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formatLimit(limits.professional.contacts)}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formatLimit(limits.enterprise.contacts)}</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Emails/Month</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formatLimit(limits.starter.emailsPerMonth)}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formatLimit(limits.professional.emailsPerMonth)}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formatLimit(limits.enterprise.emailsPerMonth)}</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Workflows</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formatLimit(limits.starter.workflows)}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formatLimit(limits.professional.workflows)}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formatLimit(limits.enterprise.workflows)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="flex justify-end space-x-3 p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Save className="h-4 w-4 mr-2" />
            Save Limits
          </button>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionLimits;