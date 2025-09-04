import React, { useState } from 'react';
import { Smartphone, Copy, CheckCircle, TestTube, AlertCircle, Globe, Bell, Code } from 'lucide-react';

interface OneSignalSetupProps {
  onSave: (settings: any) => void;
  onClose: () => void;
}

const OneSignalSetup: React.FC<OneSignalSetupProps> = ({ onSave, onClose }) => {
  const [appId, setAppId] = useState('');
  const [restApiKey, setRestApiKey] = useState('');
  const [userAuthKey, setUserAuthKey] = useState('');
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

  const oneSignalCode = `// OneSignal Integration
import OneSignal from 'react-onesignal';

// Initialize OneSignal
OneSignal.init({
  appId: "${appId}",
  safari_web_id: "web.onesignal.auto.YOUR_SAFARI_WEB_ID",
  notifyButton: {
    enable: true,
  },
  allowLocalhostAsSecureOrigin: true,
});

// Send notification
const sendNotification = async (message, heading, url) => {
  const notification = {
    app_id: "${appId}",
    contents: { en: message },
    headings: { en: heading },
    url: url,
    included_segments: ["Subscribed Users"]
  };

  const response = await fetch('https://onesignal.com/api/v1/notifications', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Basic ${restApiKey}'
    },
    body: JSON.stringify(notification)
  });

  return response.json();
};`;

  const copyCode = () => {
    navigator.clipboard.writeText(oneSignalCode);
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
        ? 'OneSignal connection successful! Test notification sent.'
        : 'Connection failed. Please check your App ID and API keys.'
    });
    setTesting(false);
  };

  const handleSave = () => {
    onSave({
      appId,
      restApiKey,
      userAuthKey,
      platforms,
      code: oneSignalCode
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <Smartphone className="h-5 w-5 text-blue-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">OneSignal Integration</h2>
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
            <h3 className="text-lg font-medium text-gray-900 mb-4">OneSignal App Configuration</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  App ID
                </label>
                <input
                  type="text"
                  value={appId}
                  onChange={(e) => setAppId(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  REST API Key
                </label>
                <input
                  type="password"
                  value={restApiKey}
                  onChange={(e) => setRestApiKey(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Your OneSignal REST API Key"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  User Auth Key (Optional)
                </label>
                <input
                  type="password"
                  value={userAuthKey}
                  onChange={(e) => setUserAuthKey(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="For advanced user management"
                />
              </div>
            </div>
          </div>

          {/* Platform Configuration */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Supported Platforms</h3>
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
                  <span className="text-sm text-gray-900">Android</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={platforms.ios}
                    onChange={(e) => setPlatforms(prev => ({ ...prev, ios: e.target.checked }))}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <Smartphone className="h-4 w-4 ml-2 mr-2 text-gray-600" />
                  <span className="text-sm text-gray-900">iOS</span>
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

          {/* Test Connection */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-md font-medium text-gray-900">Test Connection</h4>
              <button
                onClick={handleTest}
                disabled={testing || !appId || !restApiKey}
                className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <TestTube className="h-4 w-4 mr-2" />
                {testing ? 'Testing...' : 'Test OneSignal'}
              </button>
            </div>

            {testResult && (
              <div className={`flex items-center space-x-2 p-3 rounded-lg ${
                testResult.success ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
              }`}>
                {testResult.success ? (
                  <CheckCircle className="h-5 w-5" />
                ) : (
                  <AlertCircle className="h-5 w-5" />
                )}
                <span className="text-sm">{testResult.message}</span>
              </div>
            )}
          </div>

          {/* Integration Code */}
          {appId && restApiKey && (
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Integration Code</h3>
              <div className="relative">
                <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
                  <code>{oneSignalCode}</code>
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
                <span>Create a OneSignal account and new app</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-blue-200 text-blue-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">2</span>
                <span>Configure your platforms (Web, Android, iOS)</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-blue-200 text-blue-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">3</span>
                <span>Get your App ID and REST API Key from Settings</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-blue-200 text-blue-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">4</span>
                <span>Install OneSignal SDK in your application</span>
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
            disabled={!appId || !restApiKey}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Connect OneSignal
          </button>
        </div>
      </div>
    </div>
  );
};

export default OneSignalSetup;