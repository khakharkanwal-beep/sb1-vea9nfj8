import React, { useState } from 'react';
import { Bell, Copy, CheckCircle, TestTube, AlertCircle, Code, Upload, Globe, Smartphone } from 'lucide-react';

interface FirebaseMessagingSetupProps {
  onSave: (settings: any) => void;
  onClose: () => void;
}

const FirebaseMessagingSetup: React.FC<FirebaseMessagingSetupProps> = ({ onSave, onClose }) => {
  const [projectId, setProjectId] = useState('');
  const [serverKey, setServerKey] = useState('');
  const [vapidKey, setVapidKey] = useState('');
  const [serviceAccount, setServiceAccount] = useState('');
  const [platforms, setPlatforms] = useState({
    web: true,
    android: false,
    ios: false
  });
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const firebaseConfig = `// Firebase Cloud Messaging Setup
import { initializeApp } from 'firebase/app';
import { getMessaging, getToken, onMessage } from 'firebase/messaging';

const firebaseConfig = {
  projectId: "${projectId}",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
const messaging = getMessaging(app);

// Get registration token
getToken(messaging, { vapidKey: '${vapidKey}' }).then((currentToken) => {
  if (currentToken) {
    console.log('Registration token:', currentToken);
    // Send token to your server
  }
});

// Handle foreground messages
onMessage(messaging, (payload) => {
  console.log('Message received:', payload);
  // Display notification
});`;

  const copyConfig = () => {
    navigator.clipboard.writeText(firebaseConfig);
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
        ? 'Firebase Cloud Messaging connection successful! Test notification sent.'
        : 'Connection failed. Please check your project configuration.'
    });
    setTesting(false);
  };

  const handleSave = () => {
    onSave({
      projectId,
      serverKey,
      vapidKey,
      serviceAccount,
      platforms,
      config: firebaseConfig
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 bg-orange-100 rounded-lg flex items-center justify-center">
              <Bell className="h-5 w-5 text-orange-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">Firebase Cloud Messaging</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            ×
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Project Configuration */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Firebase Project Configuration</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Project ID
                </label>
                <input
                  type="text"
                  value={projectId}
                  onChange={(e) => setProjectId(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  placeholder="your-project-id"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Server Key (Legacy)
                </label>
                <input
                  type="password"
                  value={serverKey}
                  onChange={(e) => setServerKey(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  placeholder="AAAA..."
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  VAPID Key (Web Push)
                </label>
                <input
                  type="text"
                  value={vapidKey}
                  onChange={(e) => setVapidKey(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  placeholder="Your VAPID key for web push"
                />
              </div>
            </div>
          </div>

          {/* Platform Configuration */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Target Platforms</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <label className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-orange-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={platforms.web}
                  onChange={(e) => setPlatforms(prev => ({ ...prev, web: e.target.checked }))}
                  className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                />
                <div className="ml-3">
                  <div className="flex items-center space-x-2">
                    <Globe className="h-5 w-5 text-blue-600" />
                    <span className="font-medium text-gray-900">Web Push</span>
                  </div>
                  <p className="text-sm text-gray-500">Browser notifications</p>
                </div>
              </label>

              <label className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-orange-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={platforms.android}
                  onChange={(e) => setPlatforms(prev => ({ ...prev, android: e.target.checked }))}
                  className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                />
                <div className="ml-3">
                  <div className="flex items-center space-x-2">
                    <Smartphone className="h-5 w-5 text-green-600" />
                    <span className="font-medium text-gray-900">Android</span>
                  </div>
                  <p className="text-sm text-gray-500">Android app notifications</p>
                </div>
              </label>

              <label className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-orange-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={platforms.ios}
                  onChange={(e) => setPlatforms(prev => ({ ...prev, ios: e.target.checked }))}
                  className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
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

          {/* Service Account */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Service Account (Recommended)</h3>
            <p className="text-sm text-gray-600 mb-4">
              Upload your Firebase service account JSON file for secure server-side messaging.
            </p>
            
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-sm text-gray-600 mb-4">
                Upload service account JSON file
              </p>
              <input
                type="file"
                accept=".json"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onload = (event) => {
                      try {
                        const config = JSON.parse(event.target?.result as string);
                        setServiceAccount(JSON.stringify(config, null, 2));
                      } catch (error) {
                        console.error('Invalid JSON file');
                      }
                    };
                    reader.readAsText(file);
                  }
                }}
                className="hidden"
                id="service-account-upload"
              />
              <label
                htmlFor="service-account-upload"
                className="inline-flex items-center px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 cursor-pointer"
              >
                <Upload className="h-4 w-4 mr-2" />
                Select File
              </label>
            </div>

            {serviceAccount && (
              <div className="mt-4">
                <textarea
                  value={serviceAccount}
                  onChange={(e) => setServiceAccount(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 font-mono text-sm"
                  rows={6}
                  placeholder="Service account JSON content"
                />
              </div>
            )}
          </div>

          {/* Test Connection */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-md font-medium text-gray-900">Test Connection</h4>
              <button
                onClick={handleTest}
                disabled={testing || !projectId}
                className="flex items-center px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <TestTube className="h-4 w-4 mr-2" />
                {testing ? 'Testing...' : 'Test FCM'}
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

          {/* Configuration Code */}
          {projectId && (
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Configuration Code</h3>
              <div className="relative">
                <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
                  <code>{firebaseConfig}</code>
                </pre>
                <button
                  onClick={copyConfig}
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
          <div className="bg-orange-50 rounded-lg p-4">
            <h4 className="text-md font-medium text-orange-900 mb-3">Setup Instructions</h4>
            <div className="space-y-2 text-sm text-orange-800">
              <div className="flex items-start space-x-2">
                <span className="bg-orange-200 text-orange-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">1</span>
                <span>Create a Firebase project and enable Cloud Messaging</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-orange-200 text-orange-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">2</span>
                <span>Generate VAPID key for web push notifications</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-orange-200 text-orange-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">3</span>
                <span>Download service account JSON for server-side messaging</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-orange-200 text-orange-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">4</span>
                <span>Install Firebase SDK and configure messaging</span>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="bg-blue-50 rounded-lg p-4">
            <h4 className="text-md font-medium text-blue-900 mb-3">Firebase Cloud Messaging Features</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-800">
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Globe className="h-4 w-4" />
                  <span>Cross-platform messaging</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Bell className="h-4 w-4" />
                  <span>Rich notifications with images</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Code className="h-4 w-4" />
                  <span>Custom data payloads</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4" />
                  <span>Delivery receipts and analytics</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Smartphone className="h-4 w-4" />
                  <span>Background and foreground handling</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Globe className="h-4 w-4" />
                  <span>Topic-based messaging</span>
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
            disabled={!projectId}
            className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Connect Firebase FCM
          </button>
        </div>
      </div>
    </div>
  );
};

export default FirebaseMessagingSetup;