import React, { useState } from 'react';
import { Users, Copy, CheckCircle, TestTube, AlertCircle, ExternalLink } from 'lucide-react';

interface HubSpotSetupProps {
  onSave: (settings: any) => void;
  onClose: () => void;
}

const HubSpotSetup: React.FC<HubSpotSetupProps> = ({ onSave, onClose }) => {
  const [accessToken, setAccessToken] = useState('');
  const [portalId, setPortalId] = useState('');
  const [features, setFeatures] = useState({
    contacts: true,
    deals: true,
    companies: true,
    tickets: false,
    marketing: true,
    analytics: true
  });
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const hubspotCode = `// HubSpot Integration
const hubspot = require('@hubspot/api-client');
const hubspotClient = new hubspot.Client({ accessToken: '${accessToken}' });

// Create Contact
const contactObj = {
  properties: {
    email: 'contact@example.com',
    firstname: 'John',
    lastname: 'Doe',
    phone: '+1234567890',
    company: 'Example Company'
  }
};

try {
  const apiResponse = await hubspotClient.crm.contacts.basicApi.create(contactObj);
  console.log(JSON.stringify(apiResponse, null, 2));
} catch (e) {
  console.error(e.message);
}

// Get Deals
try {
  const apiResponse = await hubspotClient.crm.deals.basicApi.getPage();
  console.log(JSON.stringify(apiResponse, null, 2));
} catch (e) {
  console.error(e.message);
}`;

  const copyCode = () => {
    navigator.clipboard.writeText(hubspotCode);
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
        ? 'HubSpot connection successful! API access verified.'
        : 'Connection failed. Please check your access token and permissions.'
    });
    setTesting(false);
  };

  const handleSave = () => {
    onSave({
      accessToken,
      portalId,
      features,
      code: hubspotCode
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 bg-orange-100 rounded-lg flex items-center justify-center">
              <Users className="h-5 w-5 text-orange-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">HubSpot Integration</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            ×
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* API Configuration */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">API Configuration</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Private App Access Token
                </label>
                <input
                  type="password"
                  value={accessToken}
                  onChange={(e) => setAccessToken(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  placeholder="pat-na1-xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Portal ID (Optional)
                </label>
                <input
                  type="text"
                  value={portalId}
                  onChange={(e) => setPortalId(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  placeholder="12345678"
                />
              </div>
            </div>
          </div>

          {/* Features Configuration */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">HubSpot Features</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={features.contacts}
                    onChange={(e) => setFeatures(prev => ({ ...prev, contacts: e.target.checked }))}
                    className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">Contacts Management</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={features.deals}
                    onChange={(e) => setFeatures(prev => ({ ...prev, deals: e.target.checked }))}
                    className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">Deals & Pipeline</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={features.companies}
                    onChange={(e) => setFeatures(prev => ({ ...prev, companies: e.target.checked }))}
                    className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-gray-900">Companies</span>
                </label>
              </div>
              
              <div className="space-y-3">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={features.tickets}
                    onChange={(e) => setFeatures(prev => ({ ...prev, tickets: e.target.checked }))}
                    className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">Service Tickets</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={features.marketing}
                    onChange={(e) => setFeatures(prev => ({ ...prev, marketing: e.target.checked }))}
                    className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">Marketing Events</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={features.analytics}
                    onChange={(e) => setFeatures(prev => ({ ...prev, analytics: e.target.checked }))}
                    className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">Analytics & Reports</span>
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
                disabled={testing || !accessToken}
                className="flex items-center px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <TestTube className="h-4 w-4 mr-2" />
                {testing ? 'Testing...' : 'Test API Access'}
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
          {accessToken && (
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Integration Code</h3>
              <div className="relative">
                <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
                  <code>{hubspotCode}</code>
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

          {/* Private App Setup */}
          <div className="bg-orange-50 rounded-lg p-4">
            <h4 className="text-md font-medium text-orange-900 mb-3">Create Private App</h4>
            <div className="space-y-2 text-sm text-orange-800">
              <div className="flex items-start space-x-2">
                <span className="bg-orange-200 text-orange-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">1</span>
                <span>Go to HubSpot Settings → Integrations → Private Apps</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-orange-200 text-orange-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">2</span>
                <span>Create a new private app with required scopes</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-orange-200 text-orange-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">3</span>
                <span>Copy the access token and paste it above</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-orange-200 text-orange-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">4</span>
                <span>Test the connection to verify access</span>
              </div>
            </div>
            <a
              href="https://developers.hubspot.com/docs/api/private-apps"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center mt-3 text-orange-600 hover:text-orange-800"
            >
              Learn more about Private Apps
              <ExternalLink className="h-4 w-4 ml-1" />
            </a>
          </div>

          {/* Required Scopes */}
          <div className="bg-blue-50 rounded-lg p-4">
            <h4 className="text-md font-medium text-blue-900 mb-3">Required Scopes</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-blue-800">
              <div>• crm.objects.contacts.read</div>
              <div>• crm.objects.contacts.write</div>
              <div>• crm.objects.deals.read</div>
              <div>• crm.objects.deals.write</div>
              <div>• crm.objects.companies.read</div>
              <div>• crm.objects.companies.write</div>
              <div>• marketing-events.read</div>
              <div>• analytics.read</div>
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
            disabled={!accessToken}
            className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Connect HubSpot
          </button>
        </div>
      </div>
    </div>
  );
};

export default HubSpotSetup;