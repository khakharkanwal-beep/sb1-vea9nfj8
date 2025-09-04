import React, { useState } from 'react';
import { Bot, Zap, Image, Type, MessageSquare, Save, TestTube, CheckCircle, AlertCircle } from 'lucide-react';

interface AIIntegrationsProps {
  onSave: (settings: any) => void;
  onClose: () => void;
  existingSettings?: any;
}

const AIIntegrations: React.FC<AIIntegrationsProps> = ({ onSave, onClose, existingSettings }) => {
  const [activeTab, setActiveTab] = useState('openai');
  const [settings, setSettings] = useState({
    openai: {
      apiKey: existingSettings?.openai?.apiKey || '',
      model: existingSettings?.openai?.model || 'gpt-4',
      enabled: existingSettings?.openai?.enabled || false
    },
    anthropic: {
      apiKey: existingSettings?.anthropic?.apiKey || '',
      model: existingSettings?.anthropic?.model || 'claude-3-sonnet',
      enabled: existingSettings?.anthropic?.enabled || false
    },
    gemini: {
      apiKey: existingSettings?.gemini?.apiKey || '',
      model: existingSettings?.gemini?.model || 'gemini-pro',
      enabled: existingSettings?.gemini?.enabled || false
    },
    stability: {
      apiKey: existingSettings?.stability?.apiKey || '',
      enabled: existingSettings?.stability?.enabled || false
    },
    midjourney: {
      apiKey: existingSettings?.midjourney?.apiKey || '',
      enabled: existingSettings?.midjourney?.enabled || false
    }
  });

  const [testing, setTesting] = useState<string | null>(null);
  const [testResults, setTestResults] = useState<{ [key: string]: { success: boolean; message: string } }>({});

  const aiProviders = [
    {
      id: 'openai',
      name: 'OpenAI',
      description: 'GPT models for text generation, email content, and smart automation',
      icon: Bot,
      color: 'bg-green-100 text-green-800',
      capabilities: ['Text Generation', 'Email Content', 'SMS Messages', 'Push Notifications']
    },
    {
      id: 'anthropic',
      name: 'Anthropic Claude',
      description: 'Advanced AI for content creation and conversation',
      icon: Bot,
      color: 'bg-purple-100 text-purple-800',
      capabilities: ['Content Creation', 'Email Writing', 'WhatsApp Messages', 'Smart Responses']
    },
    {
      id: 'gemini',
      name: 'Google Gemini',
      description: 'Multimodal AI for text and image understanding',
      icon: Bot,
      color: 'bg-blue-100 text-blue-800',
      capabilities: ['Text Generation', 'Image Analysis', 'Content Optimization', 'Personalization']
    },
    {
      id: 'stability',
      name: 'Stability AI',
      description: 'Generate stunning images for campaigns and content',
      icon: Image,
      color: 'bg-orange-100 text-orange-800',
      capabilities: ['Image Generation', 'Campaign Visuals', 'Social Media Graphics', 'Product Images']
    },
    {
      id: 'midjourney',
      name: 'Midjourney',
      description: 'Professional AI image generation for marketing',
      icon: Image,
      color: 'bg-pink-100 text-pink-800',
      capabilities: ['High-Quality Images', 'Marketing Visuals', 'Brand Assets', 'Creative Content']
    }
  ];

  const handleTest = async (providerId: string) => {
    setTesting(providerId);
    
    // Simulate API test
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const success = Math.random() > 0.3; // 70% success rate for demo
    setTestResults(prev => ({
      ...prev,
      [providerId]: {
        success,
        message: success 
          ? `${aiProviders.find(p => p.id === providerId)?.name} connection successful!`
          : 'API key validation failed. Please check your credentials.'
      }
    }));
    setTesting(null);
  };

  const handleSave = () => {
    onSave(settings);
  };

  const updateSetting = (provider: string, field: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [provider]: {
        ...prev[provider as keyof typeof prev],
        [field]: value
      }
    }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl max-w-6xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <Bot className="h-6 w-6 text-purple-600" />
            <h2 className="text-xl font-semibold text-gray-900">AI Platform Integrations</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            ×
          </button>
        </div>

        <div className="p-6">
          {/* AI Provider Tabs */}
          <div className="flex flex-wrap gap-2 mb-6 border-b border-gray-200">
            {aiProviders.map((provider) => (
              <button
                key={provider.id}
                onClick={() => setActiveTab(provider.id)}
                className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
                  activeTab === provider.id
                    ? 'bg-blue-100 text-blue-700 border-b-2 border-blue-600'
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                }`}
              >
                <provider.icon className="h-4 w-4 inline mr-2" />
                {provider.name}
              </button>
            ))}
          </div>

          {/* Active Provider Configuration */}
          {aiProviders.map((provider) => (
            activeTab === provider.id && (
              <div key={provider.id} className="space-y-6">
                {/* Provider Info */}
                <div className={`${provider.color} rounded-lg p-4`}>
                  <div className="flex items-center space-x-3 mb-3">
                    <provider.icon className="h-8 w-8" />
                    <div>
                      <h3 className="text-lg font-semibold">{provider.name}</h3>
                      <p className="text-sm opacity-80">{provider.description}</p>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {provider.capabilities.map((capability, index) => (
                      <span key={index} className="px-2 py-1 bg-white/20 rounded-full text-xs font-medium">
                        {capability}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Configuration Form */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      API Key
                    </label>
                    <input
                      type="password"
                      value={settings[provider.id as keyof typeof settings].apiKey}
                      onChange={(e) => updateSetting(provider.id, 'apiKey', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder={`Enter your ${provider.name} API key`}
                    />
                  </div>

                  {provider.id !== 'stability' && provider.id !== 'midjourney' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Model
                      </label>
                      <select
                        value={settings[provider.id as keyof typeof settings].model}
                        onChange={(e) => updateSetting(provider.id, 'model', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      >
                        {provider.id === 'openai' && (
                          <>
                            <option value="gpt-4">GPT-4</option>
                            <option value="gpt-4-turbo">GPT-4 Turbo</option>
                            <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
                          </>
                        )}
                        {provider.id === 'anthropic' && (
                          <>
                            <option value="claude-3-sonnet">Claude 3 Sonnet</option>
                            <option value="claude-3-haiku">Claude 3 Haiku</option>
                            <option value="claude-2">Claude 2</option>
                          </>
                        )}
                        {provider.id === 'gemini' && (
                          <>
                            <option value="gemini-pro">Gemini Pro</option>
                            <option value="gemini-pro-vision">Gemini Pro Vision</option>
                          </>
                        )}
                      </select>
                    </div>
                  )}
                </div>

                {/* Enable Toggle */}
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h4 className="text-sm font-medium text-gray-900">Enable {provider.name}</h4>
                    <p className="text-xs text-gray-500">Allow this AI provider to be used in campaigns and automation</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings[provider.id as keyof typeof settings].enabled}
                      onChange={(e) => updateSetting(provider.id, 'enabled', e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                {/* Test Connection */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-md font-medium text-gray-900">Test Connection</h4>
                    <button
                      onClick={() => handleTest(provider.id)}
                      disabled={testing === provider.id || !settings[provider.id as keyof typeof settings].apiKey}
                      className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <TestTube className="h-4 w-4 mr-2" />
                      {testing === provider.id ? 'Testing...' : 'Test API'}
                    </button>
                  </div>

                  {testResults[provider.id] && (
                    <div className={`flex items-center space-x-2 p-3 rounded-lg ${
                      testResults[provider.id].success ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {testResults[provider.id].success ? (
                        <CheckCircle className="h-5 w-5" />
                      ) : (
                        <AlertCircle className="h-5 w-5" />
                      )}
                      <span className="text-sm">{testResults[provider.id].message}</span>
                    </div>
                  )}
                </div>

                {/* Usage Examples */}
                <div className="bg-blue-50 rounded-lg p-4">
                  <h4 className="text-md font-medium text-blue-900 mb-3">How to Use in Campaigns</h4>
                  <div className="space-y-2 text-sm text-blue-800">
                    {provider.id === 'openai' || provider.id === 'anthropic' || provider.id === 'gemini' ? (
                      <>
                        <div className="flex items-center space-x-2">
                          <MessageSquare className="h-4 w-4" />
                          <span>Generate personalized email content based on user data</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Type className="h-4 w-4" />
                          <span>Create SMS messages with dynamic personalization</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Zap className="h-4 w-4" />
                          <span>Use in automation workflows for smart content generation</span>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex items-center space-x-2">
                          <Image className="h-4 w-4" />
                          <span>Generate campaign images and visual content</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Type className="h-4 w-4" />
                          <span>Create product images for email campaigns</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Zap className="h-4 w-4" />
                          <span>Automate visual content creation in workflows</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            )
          ))}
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
            Save AI Settings
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIIntegrations;