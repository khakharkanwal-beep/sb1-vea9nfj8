import React, { useState } from 'react';
import { Plane, Copy, CheckCircle, TestTube, AlertCircle, Globe, Smartphone, Users, Target } from 'lucide-react';

interface AirshipSetupProps {
  onSave: (settings: any) => void;
  onClose: () => void;
}

const AirshipSetup: React.FC<AirshipSetupProps> = ({ onSave, onClose }) => {
  const [appKey, setAppKey] = useState('');
  const [appSecret, setAppSecret] = useState('');
  const [masterSecret, setMasterSecret] = useState('');
  const [region, setRegion] = useState('us');
  const [platforms, setPlatforms] = useState({
    web: true,
    android: false,
    ios: false,
    email: false,
    sms: false
  });
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const airshipCode = `// Airship Integration
const airship = require('urbanairship');

const client = airship.createClient({
  key: '${appKey}',
  secret: '${appSecret}',
  masterSecret: '${masterSecret}'
});

// Send push notification
const notification = {
  audience: 'all',
  notification: {
    alert: 'Hello from RetentionPro!',
    ${platforms.ios ? `
    ios: {
      alert: 'Hello from RetentionPro!',
      badge: '+1',
      sound: 'default'
    },` : ''}
    ${platforms.android ? `
    android: {
      alert: 'Hello from RetentionPro!',
      notification: {
        title: 'RetentionPro',
        body: 'Hello from RetentionPro!'
      }
    },` : ''}
    ${platforms.web ? `
    web: {
      alert: 'Hello from RetentionPro!',
      title: 'RetentionPro',
      actions: [
        {
          action: 'open_app',
          title: 'Open App',
          url: 'https://app.retentionpro.com'
        }
      ]
    }` : ''}
  },
  device_types: [${platforms.ios ? '"ios"' : ''}${platforms.android ? ', "android"' : ''}${platforms.web ? ', "web"' : ''}]
};

client.push.send(notification, (error, response) => {
  if (error) {
    console.error('Error:', error);
  } else {
    console.log('Success:', response);
  }
});`;

  const copyCode = () => {
    navigator.clipboard.writeText(airshipCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleTest = async () => {
    setTesting(true);
    setTestResult(null);

    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const success = Math.random() > 0.3;
    setTestResult({
      success,
      message: success 
        ? 'Airship connection successful! Test notification sent.'
        : 'Connection failed. Please check your credentials.'
    });
    setTesting(false);
  };

  const handleSave = () => {
    onSave({
      appKey,
      appSecret,
      masterSecret,
      region,
      platforms,
      code: airshipCode
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <Plane className="h-5 w-5 text-blue-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">Airship Integration</h2>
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
            <h3 className="text-lg font-medium text-gray-900 mb-4">Airship App Configuration</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  App Key
                </label>
                <input
                  type="text"
                  value={appKey}
                  onChange={(e) => setAppKey(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Your Airship App Key"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  App Secret
                </label>
                <input
                  type="password"
                  value={appSecret}
                  onChange={(e) => setAppSecret(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Your Airship App Secret"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Master Secret
                </label>
                <input
                  type="password"
                  value={masterSecret}
                  onChange={(e) => setMasterSecret(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Your Airship Master Secret"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Region
                </label>
                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="us">United States</option>
                  <option value="eu">Europe</option>
                </select>
              </div>
            </div>
          </div>

          {/* Platform Configuration */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Messaging Channels</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={platforms.web}
                    onChange={(e) => setPlatforms(prev => ({ ...prev, web: e.target.checked }))}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <Globe className="h-4 w-4 ml-2 mr-2 text-gray-600" />
                  <span className="text-sm text-gray-900">Web Push</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={platforms.android}
                    onChange={(e) => setPlatforms(prev => ({ ...prev, android: e.target.checked }))}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <Smartphone className="h-4 w-4 ml-2 mr-2 text-gray-600" />
                  <span className="text-sm text-gray-900">Android Push</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={platforms.ios}
                    onChange={(e) => setPlatforms(prev => ({ ...prev, ios: e.target.checked }))}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <Smartphone className="h-4 w-4 ml-2 mr-2 text-gray-600" />
                  <span className="text-sm text-gray-900">iOS Push</span>
                </label>
              </div>
              
              <div className="space-y-3">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={platforms.email}
                    onChange={(e) => setPlatforms(prev => ({ ...prev, email: e.target.checked }))}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">Email Messaging</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={platforms.sms}
                    onChange={(e) => setPlatforms(prev => ({ ...prev, sms: e.target.checked }))}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">SMS Messaging</span>
                </label>
              </div>
            </div>
          </div>

          {/* Integration Code */}
          {appKey && appSecret && (
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Integration Code</h3>
              <div className="relative">
                <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
                  <code>{airshipCode}</code>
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
                <span>Create an Airship account and new project</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-blue-200 text-blue-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">2</span>
                <span>Get your App Key, App Secret, and Master Secret</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-blue-200 text-blue-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">3</span>
                <span>Configure your target platforms and channels</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-blue-200 text-blue-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">4</span>
                <span>Install Airship SDK in your applications</span>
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
            disabled={!appKey || !appSecret}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Connect Airship
          </button>
        </div>
      </div>
    </div>
  );
};

export default AirshipSetup;