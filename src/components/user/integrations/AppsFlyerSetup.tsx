import React, { useState } from 'react';
import { Rocket, Copy, CheckCircle, Smartphone, Globe } from 'lucide-react';

interface AppsFlyerSetupProps {
  onSave: (settings: any) => void;
  onClose: () => void;
}

const AppsFlyerSetup: React.FC<AppsFlyerSetupProps> = ({ onSave, onClose }) => {
  const [appId, setAppId] = useState('');
  const [devKey, setDevKey] = useState('');
  const [platform, setPlatform] = useState('both');
  const [events, setEvents] = useState({
    install: true,
    launch: true,
    purchase: true,
    registration: true,
    login: true,
    addToCart: true
  });
  const [copied, setCopied] = useState(false);

  const sdkCode = `// AppsFlyer SDK Integration
import { appsFlyer } from 'react-native-appsflyer';

// Initialize AppsFlyer
appsFlyer.initSdk({
  devKey: '${devKey}',
  isDebug: false,
  appId: '${appId}', // iOS only
  onInstallConversionDataListener: true,
  onDeepLinkListener: true,
});

// Track events
appsFlyer.logEvent('purchase', {
  af_revenue: 200,
  af_currency: 'USD',
  af_quantity: 2,
});`;

  const copyCode = () => {
    navigator.clipboard.writeText(sdkCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSave = () => {
    onSave({
      appId,
      devKey,
      platform,
      events,
      sdkCode
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <Rocket className="h-5 w-5 text-blue-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">AppsFlyer Integration</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            ×
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* App Configuration */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">App Configuration</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  AppsFlyer Dev Key
                </label>
                <input
                  type="text"
                  value={devKey}
                  onChange={(e) => setDevKey(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Your AppsFlyer Dev Key"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  App ID (iOS)
                </label>
                <input
                  type="text"
                  value={appId}
                  onChange={(e) => setAppId(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="123456789"
                />
              </div>
            </div>
          </div>

          {/* Platform Selection */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Platform</h3>
            <div className="flex space-x-4">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="platform"
                  value="ios"
                  checked={platform === 'ios'}
                  onChange={(e) => setPlatform(e.target.value)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                />
                <span className="ml-2 text-sm text-gray-900">iOS Only</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="platform"
                  value="android"
                  checked={platform === 'android'}
                  onChange={(e) => setPlatform(e.target.value)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                />
                <span className="ml-2 text-sm text-gray-900">Android Only</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="platform"
                  value="both"
                  checked={platform === 'both'}
                  onChange={(e) => setPlatform(e.target.value)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                />
                <span className="ml-2 text-sm text-gray-900">Both Platforms</span>
              </label>
            </div>
          </div>

          {/* Event Configuration */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Event Tracking</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={events.install}
                    onChange={(e) => setEvents(prev => ({ ...prev, install: e.target.checked }))}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">App Installs</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={events.launch}
                    onChange={(e) => setEvents(prev => ({ ...prev, launch: e.target.checked }))}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">App Launches</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={events.purchase}
                    onChange={(e) => setEvents(prev => ({ ...prev, purchase: e.target.checked }))}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">Purchases</span>
                </label>
              </div>
              
              <div className="space-y-3">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={events.registration}
                    onChange={(e) => setEvents(prev => ({ ...prev, registration: e.target.checked }))}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">User Registration</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={events.login}
                    onChange={(e) => setEvents(prev => ({ ...prev, login: e.target.checked }))}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">User Login</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={events.addToCart}
                    onChange={(e) => setEvents(prev => ({ ...prev, addToCart: e.target.checked }))}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">Add to Cart</span>
                </label>
              </div>
            </div>
          </div>

          {/* SDK Integration Code */}
          {devKey && (
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">SDK Integration</h3>
              <div className="relative">
                <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
                  <code>{sdkCode}</code>
                </pre>
                <button
                  onClick={copyCode}
                  className="absolute top-2 right-2 flex items-center px-3 py-1 bg-gray-700 text-white rounded text-xs hover:bg-gray-600"
                >
                  {copied ? (
                    <>
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3 mr-1" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Setup Instructions */}
          <div className="bg-blue-50 rounded-lg p-4">
            <h4 className="text-md font-medium text-blue-900 mb-3">Setup Instructions</h4>
            <div className="space-y-2 text-sm text-blue-800">
              <div className="flex items-start space-x-2">
                <span className="bg-blue-200 text-blue-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">1</span>
                <span>Get your Dev Key from AppsFlyer dashboard</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-blue-200 text-blue-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">2</span>
                <span>For iOS apps, get your App ID from App Store Connect</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-blue-200 text-blue-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">3</span>
                <span>Install AppsFlyer SDK in your mobile app</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-blue-200 text-blue-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">4</span>
                <span>Attribution data will start flowing automatically</span>
              </div>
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
            disabled={!devKey}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Connect AppsFlyer
          </button>
        </div>
      </div>
    </div>
  );
};

export default AppsFlyerSetup;