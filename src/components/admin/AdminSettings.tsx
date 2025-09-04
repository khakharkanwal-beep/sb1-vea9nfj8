import React, { useState } from 'react';
import { Save, Upload, Palette, Globe, Bell, Users, Bot, Zap, Settings as SettingsIcon, Mail } from 'lucide-react';
import SubscriptionLimits from './SubscriptionLimits';
import EmailSettings from './EmailSettings';

const AdminSettings = () => {
  const [settings, setSettings] = useState({
    siteName: 'RetentionPro',
    siteDescription: 'The ultimate customer retention marketing platform',
    logo: '',
    primaryColor: '#3B82F6',
    secondaryColor: '#8B5CF6',
    emailNotifications: true,
    maintenanceMode: false,
    allowRegistration: true,
  });

  const [aiSettings, setAiSettings] = useState({
    starter: {
      aiGenerationsPerMonth: 10,
      aiImageGenerations: 5,
      aiTextGenerations: 10,
      aiOptimizations: 5
    },
    professional: {
      aiGenerationsPerMonth: 100,
      aiImageGenerations: 50,
      aiTextGenerations: 100,
      aiOptimizations: 50
    },
    enterprise: {
      aiGenerationsPerMonth: -1, // Unlimited
      aiImageGenerations: -1,
      aiTextGenerations: -1,
      aiOptimizations: -1
    }
  });

  const [showLimitsModal, setShowLimitsModal] = useState(false);
  const [showAISettingsModal, setShowAISettingsModal] = useState(false);
  const [showEmailSettings, setShowEmailSettings] = useState(false);

  const handleSave = () => {
    // Save settings logic
    console.log('Settings saved:', settings);
  };

  const handleLimitsSave = (limits: any) => {
    console.log('Subscription limits saved:', limits);
    setShowLimitsModal(false);
  };

  const handleAISettingsSave = (settings: any) => {
    setAiSettings(settings);
    setShowAISettingsModal(false);
  };

  const handleEmailSettingsSave = (settings: any) => {
    console.log('Email settings saved:', settings);
    setShowEmailSettings(false);
  };

  const formatLimit = (value: number) => {
    return value === -1 ? 'Unlimited' : value.toString();
  };

  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Platform Settings</h1>
        <p className="mt-2 text-gray-600">Configure global platform settings and branding</p>
      </div>

      <div className="space-y-6">
        {/* General Settings */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Globe className="h-5 w-5 mr-2" />
            General Settings
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Site Name
              </label>
              <input
                type="text"
                value={settings.siteName}
                onChange={(e) => setSettings({...settings, siteName: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Site Description
              </label>
              <input
                type="text"
                value={settings.siteDescription}
                onChange={(e) => setSettings({...settings, siteDescription: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
          
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Logo Upload
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <Upload className="h-12 w-12 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-600">Click to upload logo or drag and drop</p>
              <input type="file" className="hidden" accept="image/*" />
            </div>
          </div>
        </div>

        {/* Branding */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Palette className="h-5 w-5 mr-2" />
            Branding & Colors
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Primary Color
              </label>
              <div className="flex items-center space-x-2">
                <input
                  type="color"
                  value={settings.primaryColor}
                  onChange={(e) => setSettings({...settings, primaryColor: e.target.value})}
                  className="h-10 w-16 border border-gray-300 rounded cursor-pointer"
                />
                <input
                  type="text"
                  value={settings.primaryColor}
                  onChange={(e) => setSettings({...settings, primaryColor: e.target.value})}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Secondary Color
              </label>
              <div className="flex items-center space-x-2">
                <input
                  type="color"
                  value={settings.secondaryColor}
                  onChange={(e) => setSettings({...settings, secondaryColor: e.target.value})}
                  className="h-10 w-16 border border-gray-300 rounded cursor-pointer"
                />
                <input
                  type="text"
                  value={settings.secondaryColor}
                  onChange={(e) => setSettings({...settings, secondaryColor: e.target.value})}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Subscription Management */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Users className="h-5 w-5 mr-2" />
            Subscription Management
          </h3>
          
          <div className="space-y-4">
            <p className="text-sm text-gray-600">
              Configure usage limits and restrictions for each subscription tier.
            </p>
            
            <button
              onClick={() => setShowLimitsModal(true)}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Users className="h-4 w-4 mr-2" />
              Configure Subscription Limits
            </button>
            
            <button
              onClick={() => setShowAISettingsModal(true)}
              className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
            >
              <Bot className="h-4 w-4 mr-2" />
              Configure AI Limits
            </button>
            
            <button
              onClick={() => setShowEmailSettings(true)}
              className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              <Mail className="h-4 w-4 mr-2" />
              Configure Email Settings
            </button>
          </div>
        </div>

        {/* System Settings */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Bell className="h-5 w-5 mr-2" />
            System Settings
          </h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-medium text-gray-900">Email Notifications</h4>
                <p className="text-xs text-gray-500">Send email notifications for system events</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.emailNotifications}
                  onChange={(e) => setSettings({...settings, emailNotifications: e.target.checked})}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-medium text-gray-900">Allow User Registration</h4>
                <p className="text-xs text-gray-500">Allow new users to register accounts</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.allowRegistration}
                  onChange={(e) => setSettings({...settings, allowRegistration: e.target.checked})}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-medium text-gray-900">Maintenance Mode</h4>
                <p className="text-xs text-gray-500">Put the platform in maintenance mode</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.maintenanceMode}
                  onChange={(e) => setSettings({...settings, maintenanceMode: e.target.checked})}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-red-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-600"></div>
              </label>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            onClick={handleSave}
            className="flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all duration-200"
          >
            <Save className="h-4 w-4 mr-2" />
            Save Settings
          </button>
        </div>
      </div>

      {/* AI Settings */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <Bot className="h-5 w-5 mr-2" />
          AI Features Configuration
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Object.entries(aiSettings).map(([plan, limits]) => (
            <div key={plan} className="border border-gray-200 rounded-lg p-4">
              <h4 className="font-medium text-gray-900 mb-3 capitalize">{plan} Plan</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">AI Generations/Month:</span>
                  <span className="font-medium">{formatLimit(limits.aiGenerationsPerMonth)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Image Generations:</span>
                  <span className="font-medium">{formatLimit(limits.aiImageGenerations)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Text Generations:</span>
                  <span className="font-medium">{formatLimit(limits.aiTextGenerations)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Optimizations:</span>
                  <span className="font-medium">{formatLimit(limits.aiOptimizations)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-4">
          <button
            onClick={() => setShowAISettingsModal(true)}
            className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
          >
            <SettingsIcon className="h-4 w-4 mr-2" />
            Configure AI Limits
          </button>
        </div>
      </div>

      {/* Subscription Limits Modal */}
      {showLimitsModal && (
        <SubscriptionLimits
          onSave={handleLimitsSave}
          onClose={() => setShowLimitsModal(false)}
        />
      )}

      {/* Email Settings Modal */}
      {showEmailSettings && (
        <EmailSettings
          onSave={handleEmailSettingsSave}
          onClose={() => setShowEmailSettings(false)}
        />
      )}

      {/* AI Settings Modal */}
      {showAISettingsModal && (
        <AISettingsModal
          aiSettings={aiSettings}
          onSave={handleAISettingsSave}
          onClose={() => setShowAISettingsModal(false)}
        />
      )}
    </>
  );
};

// AI Settings Modal Component
const AISettingsModal: React.FC<{
  aiSettings: any;
  onSave: (settings: any) => void;
  onClose: () => void;
}> = ({ aiSettings, onSave, onClose }) => {
  const [settings, setSettings] = useState(aiSettings);

  const updateSetting = (plan: string, field: string, value: number) => {
    setSettings((prev: any) => ({
      ...prev,
      [plan]: {
        ...prev[plan],
        [field]: value
      }
    }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">AI Features Configuration</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            ×
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {Object.entries(settings).map(([plan, limits]: [string, any]) => (
              <div key={plan} className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 capitalize flex items-center">
                  <Zap className="h-5 w-5 mr-2" />
                  {plan} Plan
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      AI Generations/Month
                    </label>
                    <input
                      type="number"
                      value={limits.aiGenerationsPerMonth === -1 ? '' : limits.aiGenerationsPerMonth}
                      onChange={(e) => updateSetting(plan, 'aiGenerationsPerMonth', e.target.value ? parseInt(e.target.value) : -1)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      placeholder="Unlimited"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Image Generations
                    </label>
                    <input
                      type="number"
                      value={limits.aiImageGenerations === -1 ? '' : limits.aiImageGenerations}
                      onChange={(e) => updateSetting(plan, 'aiImageGenerations', e.target.value ? parseInt(e.target.value) : -1)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      placeholder="Unlimited"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Text Generations
                    </label>
                    <input
                      type="number"
                      value={limits.aiTextGenerations === -1 ? '' : limits.aiTextGenerations}
                      onChange={(e) => updateSetting(plan, 'aiTextGenerations', e.target.value ? parseInt(e.target.value) : -1)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      placeholder="Unlimited"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      AI Optimizations
                    </label>
                    <input
                      type="number"
                      value={limits.aiOptimizations === -1 ? '' : limits.aiOptimizations}
                      onChange={(e) => updateSetting(plan, 'aiOptimizations', e.target.value ? parseInt(e.target.value) : -1)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      placeholder="Unlimited"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-blue-50 rounded-lg p-4">
            <h4 className="font-medium text-blue-900 mb-2">AI Features Include:</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Text generation for emails, SMS, push notifications, and WhatsApp</li>
              <li>• Image generation for email campaigns and marketing materials</li>
              <li>• Content optimization and A/B testing suggestions</li>
              <li>• Subject line and headline generation</li>
              <li>• Personalization and dynamic content creation</li>
            </ul>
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
            onClick={() => onSave(settings)}
            className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
          >
            <Save className="h-4 w-4 mr-2" />
            Save AI Settings
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;