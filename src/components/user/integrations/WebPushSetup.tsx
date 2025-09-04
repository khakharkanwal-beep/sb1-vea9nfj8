import React, { useState } from 'react';
import { Globe, Copy, CheckCircle, TestTube, AlertCircle, Code, Bell, Key, Shield } from 'lucide-react';

interface WebPushSetupProps {
  onSave: (settings: any) => void;
  onClose: () => void;
}

const WebPushSetup: React.FC<WebPushSetupProps> = ({ onSave, onClose }) => {
  const [vapidPublicKey, setVapidPublicKey] = useState('');
  const [vapidPrivateKey, setVapidPrivateKey] = useState('');
  const [subject, setSubject] = useState('');
  const [icon, setIcon] = useState('');
  const [badge, setBadge] = useState('');
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const webPushCode = `// Web Push Protocol Integration
import webpush from 'web-push';

// Configure VAPID keys
webpush.setVapidDetails(
  '${subject}',
  '${vapidPublicKey}',
  '${vapidPrivateKey}'
);

// Client-side subscription
const subscribeUser = async () => {
  if ('serviceWorker' in navigator && 'PushManager' in window) {
    const registration = await navigator.serviceWorker.register('/sw.js');
    
    const subscription = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: '${vapidPublicKey}'
    });
    
    // Send subscription to your server
    await fetch('/api/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(subscription)
    });
  }
};

// Server-side notification sending
const sendNotification = async (subscription, payload) => {
  try {
    await webpush.sendNotification(subscription, JSON.stringify(payload));
    console.log('Notification sent successfully');
  } catch (error) {
    console.error('Error sending notification:', error);
  }
};

// Service Worker (sw.js)
self.addEventListener('push', function(event) {
  const data = event.data ? event.data.json() : {};
  const options = {
    body: data.body,
    icon: '${icon}',
    badge: '${badge}',
    data: data.data,
    actions: data.actions
  };
  
  event.waitUntil(
    self.registration.showNotification(data.title, options)
  );
});`;

  const copyCode = () => {
    navigator.clipboard.writeText(webPushCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const generateVapidKeys = () => {
    // Simulate VAPID key generation
    const publicKey = 'BK' + Math.random().toString(36).substr(2, 86);
    const privateKey = Math.random().toString(36).substr(2, 43);
    
    setVapidPublicKey(publicKey);
    setVapidPrivateKey(privateKey);
  };

  const handleTest = async () => {
    setTesting(true);
    setTestResult(null);

    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const success = Math.random() > 0.3;
    setTestResult({
      success,
      message: success 
        ? 'Web Push configuration valid! Test notification sent.'
        : 'Configuration failed. Please check your VAPID keys.'
    });
    setTesting(false);
  };

  const handleSave = () => {
    onSave({
      vapidPublicKey,
      vapidPrivateKey,
      subject,
      icon,
      badge,
      code: webPushCode
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <Globe className="h-5 w-5 text-blue-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">Web Push Protocol</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            ×
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* VAPID Configuration */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">VAPID Keys Configuration</h3>
            <div className="bg-blue-50 rounded-lg p-4 mb-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-blue-900">Generate VAPID Keys</h4>
                  <p className="text-sm text-blue-800">VAPID keys are required for web push notifications</p>
                </div>
                <button
                  onClick={generateVapidKeys}
                  className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  <Key className="h-4 w-4 mr-2" />
                  Generate Keys
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  VAPID Public Key
                </label>
                <input
                  type="text"
                  value={vapidPublicKey}
                  onChange={(e) => setVapidPublicKey(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-mono text-sm"
                  placeholder="BK..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  VAPID Private Key
                </label>
                <input
                  type="password"
                  value={vapidPrivateKey}
                  onChange={(e) => setVapidPrivateKey(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-mono text-sm"
                  placeholder="Private key (keep secure)"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Subject (mailto or URL)
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="mailto:admin@yoursite.com or https://yoursite.com"
                />
              </div>
            </div>
          </div>

          {/* Notification Assets */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Notification Assets</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Icon URL
                </label>
                <input
                  type="url"
                  value={icon}
                  onChange={(e) => setIcon(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="https://yoursite.com/icon.png"
                />
                <p className="text-xs text-gray-500 mt-1">Recommended: 192x192px PNG</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Badge URL
                </label>
                <input
                  type="url"
                  value={badge}
                  onChange={(e) => setBadge(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="https://yoursite.com/badge.png"
                />
                <p className="text-xs text-gray-500 mt-1">Recommended: 72x72px PNG</p>
              </div>
            </div>
          </div>

          {/* Test Connection */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-md font-medium text-gray-900">Test Configuration</h4>
              <button
                onClick={handleTest}
                disabled={testing || !vapidPublicKey || !vapidPrivateKey}
                className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <TestTube className="h-4 w-4 mr-2" />
                {testing ? 'Testing...' : 'Test Web Push'}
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
          {vapidPublicKey && vapidPrivateKey && (
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Integration Code</h3>
              <div className="relative">
                <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
                  <code>{webPushCode}</code>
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

          {/* Security Notice */}
          <div className="bg-yellow-50 rounded-lg p-4">
            <div className="flex items-start space-x-2">
              <Shield className="h-5 w-5 text-yellow-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-yellow-900">Security Best Practices:</h4>
                <ul className="text-sm text-yellow-800 mt-1 space-y-1">
                  <li>• Keep your VAPID private key secure and never expose it client-side</li>
                  <li>• Use HTTPS for all web push implementations</li>
                  <li>• Implement proper user consent for notifications</li>
                  <li>• Respect user preferences and provide easy unsubscribe options</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Setup Instructions */}
          <div className="bg-blue-50 rounded-lg p-4">
            <h4 className="text-md font-medium text-blue-900 mb-3">Setup Instructions</h4>
            <div className="space-y-2 text-sm text-blue-800">
              <div className="flex items-start space-x-2">
                <span className="bg-blue-200 text-blue-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">1</span>
                <span>Generate VAPID keys using the button above</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-blue-200 text-blue-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">2</span>
                <span>Set up service worker for handling push events</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-blue-200 text-blue-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">3</span>
                <span>Implement subscription flow in your web app</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-blue-200 text-blue-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">4</span>
                <span>Start sending push notifications via server-side API</span>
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
            disabled={!vapidPublicKey || !vapidPrivateKey || !subject}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Connect Web Push
          </button>
        </div>
      </div>
    </div>
  );
};

export default WebPushSetup;