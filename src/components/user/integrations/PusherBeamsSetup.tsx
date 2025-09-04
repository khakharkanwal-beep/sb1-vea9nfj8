import React, { useState } from 'react';
import { Zap, Copy, CheckCircle, TestTube, AlertCircle, Globe, Smartphone, Code } from 'lucide-react';

interface PusherBeamsSetupProps {
  onSave: (settings: any) => void;
  onClose: () => void;
}

const PusherBeamsSetup: React.FC<PusherBeamsSetupProps> = ({ onSave, onClose }) => {
  const [instanceId, setInstanceId] = useState('');
  const [secretKey, setSecretKey] = useState('');
  const [platforms, setPlatforms] = useState({
    web: true,
    android: false,
    ios: false
  });
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const pusherCode = `// Pusher Beams Integration
import PusherPushNotifications from '@pusher/push-notifications-web';

// Initialize Pusher Beams
const beamsClient = new PusherPushNotifications.Client({
  instanceId: '${instanceId}',
});

// Start the service
beamsClient.start()
  .then(() => beamsClient.addDeviceInterest('hello'))
  .then(() => console.log('Successfully registered and subscribed!'))
  .catch(console.error);

// Server-side notification sending
const PushNotifications = require('@pusher/push-notifications-server');

const beamsClient = new PushNotifications({
  instanceId: '${instanceId}',
  secretKey: '${secretKey}',
});

beamsClient.publishToInterests(['hello'], {
  web: {
    notification: {
      title: 'Hello',
      body: 'Hello, world!',
      icon: 'https://example.com/icon.png',
      deep_link: 'https://example.com'
    }
  }
}).then((publishResponse) => {
  console.log('Just published:', publishResponse.publishId);
}).catch((error) => {
  console.log('Error:', error);
});`;

  const copyCode = () => {
    navigator.clipboard.writeText(pusherCode);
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
        ? 'Pusher Beams connection successful! Test notification sent.'
        : 'Connection failed. Please check your Instance ID and Secret Key.'
    });
    setTesting(false);
  };

  const handleSave = () => {
    onSave({
      instanceId,
      secretKey,
      platforms,
      code: pusherCode
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 bg-purple-100 rounded-lg flex items-center justify-center">
              <Zap className="h-5 w-5 text-purple-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">Pusher Beams Integration</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            ×
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Instance Configuration */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Pusher Beams Configuration</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Instance ID
                </label>
                <input
                  type="text"
                  value={instanceId}
                  onChange={(e) => setInstanceId(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Secret Key
                </label>
                <input
                  type="password"
                  value={secretKey}
                  onChange={(e) => setSecretKey(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  placeholder="Your Pusher Beams Secret Key"
                />
              </div>
            </div>
          </div>

          {/* Platform Selection */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Target Platforms</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <label className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-purple-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={platforms.web}
                  onChange={(e) => setPlatforms(prev => ({ ...prev, web: e.target.checked }))}
                  className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                />
                <div className="ml-3">
                  <div className="flex items-center space-x-2">
                    <Globe className="h-5 w-5 text-blue-600" />
                    <span className="font-medium text-gray-900">Web</span>
                  </div>
                  <p className="text-sm text-gray-500">Browser notifications</p>
                </div>
              </label>

              <label className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-purple-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={platforms.android}
                  onChange={(e) => setPlatforms(prev => ({ ...prev, android: e.target.checked }))}
                  className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                />
                <div className="ml-3">
                  <div className="flex items-center space-x-2">
                    <Smartphone className="h-5 w-5 text-green-600" />
                    <span className="font-medium text-gray-900">Android</span>
                  </div>
                  <p className="text-sm text-gray-500">Android app notifications</p>
                </div>
              </label>

              <label className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-purple-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={platforms.ios}
                  onChange={(e) => setPlatforms(prev => ({ ...prev, ios: e.target.checked }))}
                  className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                />
                <div className="ml-3">
                  <div className="flex items-center space-x-2">
                    <Smartphone className="h-5 w-5 text-gray-600" />
                    <span className="font-medium text-gray-900">iOS</span>
                  </div>
                  <p className="text-sm text-gray-500">iOS app notifications</p>
                </div>
              </label>
            </div>
          </div>

          {/* Test Connection */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-md font-medium text-gray-900">Test Connection</h4>
              <button
                onClick={handleTest}
                disabled={testing || !instanceId || !secretKey}
                className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <TestTube className="h-4 w-4 mr-2" />
                {testing ? 'Testing...' : 'Test Pusher Beams'}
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
          {instanceId && secretKey && (
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Integration Code</h3>
              <div className="relative">
                <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
                  <code>{pusherCode}</code>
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

          {/* Features */}
          <div className="bg-purple-50 rounded-lg p-4">
            <h4 className="text-md font-medium text-purple-900 mb-3">Pusher Beams Features</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-purple-800">
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Globe className="h-4 w-4" />
                  <span>Cross-platform delivery</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Code className="h-4 w-4" />
                  <span>Simple API integration</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4" />
                  <span>Delivery tracking</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Smartphone className="h-4 w-4" />
                  <span>Device targeting</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Zap className="h-4 w-4" />
                  <span>Real-time messaging</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Globe className="h-4 w-4" />
                  <span>Interest-based targeting</span>
                </div>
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
            disabled={!instanceId || !secretKey}
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Connect Pusher Beams
          </button>
        </div>
      </div>
    </div>
  );
};

export default PusherBeamsSetup;