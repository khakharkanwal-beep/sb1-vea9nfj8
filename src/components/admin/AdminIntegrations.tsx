import React, { useState } from 'react';
import { Plug, Check, X, Settings, ExternalLink } from 'lucide-react';

const AdminIntegrations = () => {
  const [integrations, setIntegrations] = useState([
    {
      id: 1,
      name: 'Meta Pixel',
      description: 'Facebook and Instagram advertising pixel integration',
      category: 'Analytics',
      status: 'active',
      users: 1247,
      icon: '📘'
    },
    {
      id: 2,
      name: 'AppsFlyer',
      description: 'Mobile attribution and marketing analytics',
      category: 'Analytics',
      status: 'active',
      users: 892,
      icon: '🚀'
    },
    {
      id: 3,
      name: 'Firebase',
      description: 'Google Firebase analytics and messaging',
      category: 'Analytics',
      status: 'active',
      users: 1534,
      icon: '🔥'
    },
    {
      id: 4,
      name: 'Voiso',
      description: 'Cloud-based call center platform',
      category: 'Communication',
      status: 'active',
      users: 234,
      icon: '📞'
    },
    {
      id: 5,
      name: 'HubSpot',
      description: 'CRM and marketing automation platform',
      category: 'CRM',
      status: 'inactive',
      users: 0,
      icon: '🧡'
    },
    {
      id: 6,
      name: 'Salesforce',
      description: 'Customer relationship management platform',
      category: 'CRM',
      status: 'active',
      users: 567,
      icon: '☁️'
    },
    {
      id: 7,
      name: 'Twilio',
      description: 'SMS and voice communication API',
      category: 'Communication',
      status: 'active',
      users: 1823,
      icon: '💬'
    },
    {
      id: 8,
      name: 'CleverTap',
      description: 'Customer engagement and retention platform',
      category: 'Analytics',
      status: 'active',
      users: 1156,
      icon: '🎯'
    },
    {
      id: 9,
      name: 'WhatsApp Business',
      description: 'WhatsApp messaging for business',
      category: 'Communication',
      status: 'active',
      users: 945,
      icon: '💚'
    }
  ]);

  const categories = ['All', 'Analytics', 'Communication', 'CRM'];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredIntegrations = integrations.filter(integration => 
    selectedCategory === 'All' || integration.category === selectedCategory
  );

  const toggleIntegrationStatus = (id: number) => {
    setIntegrations(integrations.map(integration => 
      integration.id === id 
        ? { ...integration, status: integration.status === 'active' ? 'inactive' : 'active' }
        : integration
    ));
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Integration Management</h1>
        <p className="mt-2 text-gray-600">Manage platform integrations and third-party connections</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Total Integrations</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{integrations.length}</p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-blue-100">
              <Plug className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Active Integrations</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {integrations.filter(i => i.status === 'active').length}
              </p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-green-100">
              <Check className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Total Users</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {integrations.reduce((sum, i) => sum + i.users, 0).toLocaleString()}
              </p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-purple-100">
              <Plug className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Categories</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{categories.length - 1}</p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-orange-100">
              <Settings className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-6">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedCategory === category
                  ? 'bg-blue-100 text-blue-700 border border-blue-200'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Integrations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredIntegrations.map((integration) => (
          <div key={integration.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="text-2xl">{integration.icon}</div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{integration.name}</h3>
                  <span className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-600">
                    {integration.category}
                  </span>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => toggleIntegrationStatus(integration.id)}
                  className={`p-1 rounded ${
                    integration.status === 'active'
                      ? 'text-green-600 hover:bg-green-50'
                      : 'text-red-600 hover:bg-red-50'
                  }`}
                >
                  {integration.status === 'active' ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <X className="h-4 w-4" />
                  )}
                </button>
                <button className="text-gray-600 hover:text-gray-900 p-1">
                  <Settings className="h-4 w-4" />
                </button>
                <button className="text-gray-600 hover:text-gray-900 p-1">
                  <ExternalLink className="h-4 w-4" />
                </button>
              </div>
            </div>

            <p className="text-sm text-gray-600 mb-4">{integration.description}</p>

            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <div className="flex items-center space-x-2">
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                  integration.status === 'active' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {integration.status}
                </span>
              </div>
              
              <div className="text-sm text-gray-500">
                {integration.users.toLocaleString()} users
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminIntegrations;