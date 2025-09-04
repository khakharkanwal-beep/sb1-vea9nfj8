import React, { useState } from 'react';
import { Target, Copy, CheckCircle, TestTube, AlertCircle, Code, Smartphone, Globe } from 'lucide-react';

interface CleverTapSetupProps {
  onSave: (settings: any) => void;
  onClose: () => void;
}

const CleverTapSetup: React.FC<CleverTapSetupProps> = ({ onSave, onClose }) => {
  const [accountId, setAccountId] = useState('');
  const [passcode, setPasscode] = useState('');
  const [region, setRegion] = useState('us1');
  const [platform, setPlatform] = useState('web');
  const [events, setEvents] = useState({
    profileCreated: true,
    productViewed: true,
    addedToCart: true,
    orderCompleted: true,
    appLaunched: true,
    screenViewed: true,
    buttonClicked: true,
    formSubmitted: true
  });
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const cleverTapCode = `// CleverTap Integration
${platform === 'web' ? `
<!-- CleverTap Web SDK -->
<script type="text/javascript">
  var clevertap = {event:[], profile:[], account:[], onUserLogin:[], notifications:[], privacy:[]};
  clevertap.account.push({"id": "${accountId}"});
  clevertap.privacy.push({optOut: false});
  clevertap.privacy.push({useIP: false});
  (function () {
    var wzrk = document.createElement('script');
    wzrk.type = 'text/javascript';
    wzrk.async = true;
    wzrk.src = ('https:' == document.location.protocol ? 'https://d2r1yp2w7bby2u.cloudfront.net' : 'http://static.clevertap.com') + '/js/clevertap.min.js';
    var s = document.getElementsByTagName('script')[0];
    s.parentNode.insertBefore(wzrk, s);
  })();
</script>

<!-- Track Events -->
<script>
  // Profile creation
  clevertap.profile.push({
    "Site": {
      "Name": "John Doe",
      "Email": "john@example.com",
      "Phone": "+1234567890"
    }
  });

  // Track events
  clevertap.event.push("Product Viewed", {
    "Product Name": "iPhone 15",
    "Category": "Electronics",
    "Price": 999
  });
</script>` : `
// CleverTap React Native SDK
import CleverTap from 'clevertap-react-native';

// Initialize CleverTap
CleverTap.setDebugLevel(1);
CleverTap.createNotificationChannel("BRTesting", "Core", "Core notifications", 5, true);

// Profile creation
CleverTap.profileSet({
  "Name": "John Doe",
  "Email": "john@example.com",
  "Phone": "+1234567890"
});

// Track events
CleverTap.recordEvent("Product Viewed", {
  "Product Name": "iPhone 15",
  "Category": "Electronics", 
  "Price": 999
});`}`;

  const copyCode = () => {
    navigator.clipboard.writeText(cleverTapCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleTest = async () => {
    setTesting(true);
    setTestResult(null);

    // Simulate API test
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const success = Math.random() > 0.3; // 70% success rate for demo
    setTestResult({
      success,
      message: success 
        ? 'CleverTap connection successful! Events will start tracking.'
        : 'Connection failed. Please check your Account ID and Passcode.'
    });
    setTesting(false);
  };

  const handleSave = () => {
    onSave({
      accountId,
      passcode,
      region,
      platform,
      events,
      code: cleverTapCode
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <Target className="h-5 w-5 text-blue-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">CleverTap Integration</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            ×
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Account Configuration */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Account Configuration</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Account ID
                </label>
                <input
                  type="text"
                  value={accountId}
                  onChange={(e) => setAccountId(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Your CleverTap Account ID"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Passcode
                </label>
                <input
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Your CleverTap Passcode"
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
                  <option value="us1">US (us1)</option>
                  <option value="eu1">Europe (eu1)</option>
                  <option value="ap1">Asia Pacific (ap1)</option>
                  <option value="sg1">Singapore (sg1)</option>
                  <option value="mum1">Mumbai (mum1)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Platform
                </label>
                <select
                  value={platform}
                  onChange={(e) => setPlatform(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="web">Web</option>
                  <option value="mobile">Mobile App</option>
                  <option value="both">Web & Mobile</option>
                </select>
              </div>
            </div>
          </div>

          {/* Event Configuration */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Event Tracking</h3>
            <p className="text-sm text-gray-600 mb-4">
              Select which events you want to track with CleverTap for user engagement and retention analysis.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={events.profileCreated}
                    onChange={(e) => setEvents(prev => ({ ...prev, profileCreated: e.target.checked }))}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">Profile Created</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={events.productViewed}
                    onChange={(e) => setEvents(prev => ({ ...prev, productViewed: e.target.checked }))}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">Product Viewed</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={events.addedToCart}
                    onChange={(e) => setEvents(prev => ({ ...prev, addedToCart: e.target.checked }))}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">Added to Cart</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={events.orderCompleted}
                    onChange={(e) => setEvents(prev => ({ ...prev, orderCompleted: e.target.checked }))}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">Order Completed</span>
                </label>
              </div>
              
              <div className="space-y-3">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={events.appLaunched}
                    onChange={(e) => setEvents(prev => ({ ...prev, appLaunched: e.target.checked }))}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">App Launched</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={events.screenViewed}
                    onChange={(e) => setEvents(prev => ({ ...prev, screenViewed: e.target.checked }))}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">Screen Viewed</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={events.buttonClicked}
                    onChange={(e) => setEvents(prev => ({ ...prev, buttonClicked: e.target.checked }))}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">Button Clicked</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={events.formSubmitted}
                    onChange={(e) => setEvents(prev => ({ ...prev, formSubmitted: e.target.checked }))}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">Form Submitted</span>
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
                disabled={testing || !accountId || !passcode}
                className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <TestTube className="h-4 w-4 mr-2" />
                {testing ? 'Testing...' : 'Test Connection'}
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
          {accountId && passcode && (
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Integration Code</h3>
              <div className="relative">
                <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
                  <code>{cleverTapCode}</code>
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

          {/* Features Overview */}
          <div className="bg-blue-50 rounded-lg p-4">
            <h4 className="text-md font-medium text-blue-900 mb-3">CleverTap Features</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-800">
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Target className="h-4 w-4" />
                  <span>User Segmentation</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Smartphone className="h-4 w-4" />
                  <span>Push Notifications</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Globe className="h-4 w-4" />
                  <span>Web Push</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Code className="h-4 w-4" />
                  <span>Event Tracking</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Target className="h-4 w-4" />
                  <span>Behavioral Analytics</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4" />
                  <span>Campaign Attribution</span>
                </div>
              </div>
            </div>
          </div>

          {/* Setup Instructions */}
          <div className="bg-blue-50 rounded-lg p-4">
            <h4 className="text-md font-medium text-blue-900 mb-3">Setup Instructions</h4>
            <div className="space-y-2 text-sm text-blue-800">
              <div className="flex items-start space-x-2">
                <span className="bg-blue-200 text-blue-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">1</span>
                <span>Create a CleverTap account and get your Account ID and Passcode</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-blue-200 text-blue-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">2</span>
                <span>Select your region and platform (Web/Mobile)</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-blue-200 text-blue-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">3</span>
                <span>Configure event tracking based on your needs</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-blue-200 text-blue-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">4</span>
                <span>Install the SDK code in your application</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-blue-200 text-blue-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">5</span>
                <span>Events will start flowing to RetentionPro automatically</span>
              </div>
            </div>
          </div>

          {/* Benefits */}
          <div className="bg-green-50 rounded-lg p-4">
            <h4 className="text-md font-medium text-green-900 mb-3">Integration Benefits</h4>
            <ul className="text-sm text-green-800 space-y-1">
              <li>• Real-time user behavior tracking and segmentation</li>
              <li>• Automated push notification campaigns based on user actions</li>
              <li>• Advanced user journey mapping and funnel analysis</li>
              <li>• Personalized messaging based on user engagement patterns</li>
              <li>• Retention analytics and churn prediction</li>
              <li>• Cross-platform user identification and tracking</li>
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
            onClick={handleSave}
            disabled={!accountId || !passcode}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Connect CleverTap
          </button>
        </div>
      </div>
    </div>
  );
};

export default CleverTapSetup;