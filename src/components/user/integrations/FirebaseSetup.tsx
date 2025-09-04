import React, { useState } from 'react';
import { Flame, Copy, CheckCircle, Upload, Code } from 'lucide-react';

interface FirebaseSetupProps {
  onSave: (settings: any) => void;
  onClose: () => void;
}

const FirebaseSetup: React.FC<FirebaseSetupProps> = ({ onSave, onClose }) => {
  const [projectId, setProjectId] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [appId, setAppId] = useState('');
  const [messagingSenderId, setMessagingSenderId] = useState('');
  const [serviceAccount, setServiceAccount] = useState('');
  const [events, setEvents] = useState({
    screenView: true,
    purchase: true,
    login: true,
    signup: true,
    addToCart: true,
    beginCheckout: true
  });
  const [copied, setCopied] = useState(false);

  const firebaseConfig = `// Firebase Configuration
import { initializeApp } from 'firebase/app';
import { getAnalytics } from 'firebase/analytics';
import { getMessaging } from 'firebase/messaging';

const firebaseConfig = {
  apiKey: "${apiKey}",
  authDomain: "${projectId}.firebaseapp.com",
  projectId: "${projectId}",
  storageBucket: "${projectId}.appspot.com",
  messagingSenderId: "${messagingSenderId}",
  appId: "${appId}"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const messaging = getMessaging(app);

// Track events
import { logEvent } from 'firebase/analytics';
logEvent(analytics, 'purchase', {
  currency: 'USD',
  value: 15.25
});`;

  const copyConfig = () => {
    navigator.clipboard.writeText(firebaseConfig);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const config = JSON.parse(e.target?.result as string);
          setServiceAccount(JSON.stringify(config, null, 2));
        } catch (error) {
          console.error('Invalid JSON file');
        }
      };
      reader.readAsText(file);
    }
  };

  const handleSave = () => {
    onSave({
      projectId,
      apiKey,
      appId,
      messagingSenderId,
      serviceAccount,
      events,
      config: firebaseConfig
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 bg-orange-100 rounded-lg flex items-center justify-center">
              <Flame className="h-5 w-5 text-orange-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">Firebase Integration</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            ×
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Firebase Configuration */}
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
                  API Key
                </label>
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  placeholder="Your Firebase API Key"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  App ID
                </label>
                <input
                  type="text"
                  value={appId}
                  onChange={(e) => setAppId(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  placeholder="1:123456789:web:abcdef123456"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Messaging Sender ID
                </label>
                <input
                  type="text"
                  value={messagingSenderId}
                  onChange={(e) => setMessagingSenderId(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  placeholder="123456789"
                />
              </div>
            </div>
          </div>

          {/* Service Account */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Service Account (Optional)</h3>
            <p className="text-sm text-gray-600 mb-4">
              Upload your Firebase service account JSON file for server-side operations.
            </p>
            
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-sm text-gray-600 mb-4">
                Upload service account JSON file
              </p>
              <input
                type="file"
                accept=".json"
                onChange={handleFileUpload}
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

          {/* Event Configuration */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Analytics Events</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={events.screenView}
                    onChange={(e) => setEvents(prev => ({ ...prev, screenView: e.target.checked }))}
                    className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">Screen Views</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={events.purchase}
                    onChange={(e) => setEvents(prev => ({ ...prev, purchase: e.target.checked }))}
                    className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">Purchases</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={events.login}
                    onChange={(e) => setEvents(prev => ({ ...prev, login: e.target.checked }))}
                    className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">User Login</span>
                </label>
              </div>
              
              <div className="space-y-3">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={events.signup}
                    onChange={(e) => setEvents(prev => ({ ...prev, signup: e.target.checked }))}
                    className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">User Signup</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={events.addToCart}
                    onChange={(e) => setEvents(prev => ({ ...prev, addToCart: e.target.checked }))}
                    className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">Add to Cart</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={events.beginCheckout}
                    onChange={(e) => setEvents(prev => ({ ...prev, beginCheckout: e.target.checked }))}
                    className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">Begin Checkout</span>
                </label>
              </div>
            </div>
          </div>

          {/* Configuration Code */}
          {projectId && apiKey && (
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
                <span>Create a Firebase project in the Firebase Console</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-orange-200 text-orange-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">2</span>
                <span>Get your project configuration from Project Settings</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-orange-200 text-orange-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">3</span>
                <span>Enable Analytics and Cloud Messaging in your project</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-orange-200 text-orange-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">4</span>
                <span>Install Firebase SDK and use the configuration code</span>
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
            disabled={!projectId || !apiKey}
            className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Connect Firebase
          </button>
        </div>
      </div>
    </div>
  );
};

export default FirebaseSetup;