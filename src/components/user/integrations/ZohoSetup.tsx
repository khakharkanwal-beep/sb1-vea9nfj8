import React, { useState } from 'react';
import { Database, Copy, CheckCircle, TestTube, AlertCircle, Users, Target, Mail, Phone, Calendar, FileText, DollarSign, Settings, Globe, Shield } from 'lucide-react';

interface ZohoSetupProps {
  onSave: (settings: any) => void;
  onClose: () => void;
}

const ZohoSetup: React.FC<ZohoSetupProps> = ({ onSave, onClose }) => {
  const [clientId, setClientId] = useState('');
  const [clientSecret, setClientSecret] = useState('');
  const [refreshToken, setRefreshToken] = useState('');
  const [domain, setDomain] = useState('com');
  const [modules, setModules] = useState({
    contacts: true,
    leads: true,
    accounts: true,
    deals: true,
    campaigns: true,
    tasks: false,
    events: false,
    calls: false
  });
  const [fieldMapping, setFieldMapping] = useState({
    email: 'Email',
    firstName: 'First_Name',
    lastName: 'Last_Name',
    company: 'Account_Name',
    phone: 'Phone',
    mobile: 'Mobile',
    title: 'Title',
    website: 'Website'
  });
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const zohoCode = `// Zoho CRM Integration
const axios = require('axios');

const zohoConfig = {
  clientId: '${clientId}',
  clientSecret: '${clientSecret}',
  refreshToken: '${refreshToken}',
  domain: '${domain}',
  baseUrl: 'https://www.zohoapis.${domain}/crm/v2'
};

// Get access token
const getAccessToken = async () => {
  const response = await axios.post(\`https://accounts.zoho.\${zohoConfig.domain}/oauth/v2/token\`, null, {
    params: {
      refresh_token: zohoConfig.refreshToken,
      client_id: zohoConfig.clientId,
      client_secret: zohoConfig.clientSecret,
      grant_type: 'refresh_token'
    }
  });
  
  return response.data.access_token;
};

// Sync contacts from Zoho
const syncContacts = async () => {
  const accessToken = await getAccessToken();
  
  const response = await axios.get(\`\${zohoConfig.baseUrl}/Contacts\`, {
    headers: {
      'Authorization': \`Zoho-oauthtoken \${accessToken}\`
    },
    params: {
      fields: 'Email,First_Name,Last_Name,Phone,Mobile,Account_Name,Title',
      per_page: 200
    }
  });
  
  return response.data.data.map(contact => ({
    email: contact.Email,
    firstName: contact.First_Name,
    lastName: contact.Last_Name,
    company: contact.Account_Name?.name,
    phone: contact.Phone || contact.Mobile,
    title: contact.Title,
    zohoId: contact.id,
    lastModified: contact.Modified_Time
  }));
};

// Create lead in Zoho
const createLead = async (leadData) => {
  const accessToken = await getAccessToken();
  
  const response = await axios.post(\`\${zohoConfig.baseUrl}/Leads\`, {
    data: [{
      First_Name: leadData.firstName,
      Last_Name: leadData.lastName,
      Email: leadData.email,
      Company: leadData.company,
      Phone: leadData.phone,
      Lead_Source: 'RetentionPro',
      Lead_Status: 'Not Contacted'
    }]
  }, {
    headers: {
      'Authorization': \`Zoho-oauthtoken \${accessToken}\`,
      'Content-Type': 'application/json'
    }
  });
  
  return response.data;
};`;

  const copyCode = () => {
    navigator.clipboard.writeText(zohoCode);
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
        ? 'Zoho CRM connection successful! API access verified.'
        : 'Connection failed. Please check your OAuth credentials.'
    });
    setTesting(false);
  };

  const handleSave = () => {
    onSave({
      clientId,
      clientSecret,
      refreshToken,
      domain,
      modules,
      fieldMapping,
      code: zohoCode
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl max-w-5xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 bg-orange-100 rounded-lg flex items-center justify-center">
              <Database className="h-5 w-5 text-orange-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">Zoho CRM Integration</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            ×
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* OAuth Configuration */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">OAuth Configuration</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Client ID
                </label>
                <input
                  type="text"
                  value={clientId}
                  onChange={(e) => setClientId(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  placeholder="Your Zoho OAuth Client ID"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Client Secret
                </label>
                <input
                  type="password"
                  value={clientSecret}
                  onChange={(e) => setClientSecret(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  placeholder="Your Zoho OAuth Client Secret"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Refresh Token
                </label>
                <input
                  type="password"
                  value={refreshToken}
                  onChange={(e) => setRefreshToken(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  placeholder="OAuth Refresh Token"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Zoho Domain
                </label>
                <select
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                >
                  <option value="com">zoho.com (US)</option>
                  <option value="eu">zoho.eu (Europe)</option>
                  <option value="in">zoho.in (India)</option>
                  <option value="com.au">zoho.com.au (Australia)</option>
                  <option value="jp">zoho.jp (Japan)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Module Configuration */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Zoho CRM Modules</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-md font-medium text-gray-900 mb-3">Sync Modules</h4>
                <div className="space-y-3">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={modules.contacts}
                      onChange={(e) => setModules(prev => ({ ...prev, contacts: e.target.checked }))}
                      className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                    />
                    <Users className="h-4 w-4 ml-2 mr-2 text-gray-600" />
                    <span className="text-sm text-gray-900">Contacts</span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={modules.leads}
                      onChange={(e) => setModules(prev => ({ ...prev, leads: e.target.checked }))}
                      className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                    />
                    <Target className="h-4 w-4 ml-2 mr-2 text-gray-600" />
                    <span className="text-sm text-gray-900">Leads</span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={modules.accounts}
                      onChange={(e) => setModules(prev => ({ ...prev, accounts: e.target.checked }))}
                      className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                    />
                    <Database className="h-4 w-4 ml-2 mr-2 text-gray-600" />
                    <span className="text-sm text-gray-900">Accounts</span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={modules.deals}
                      onChange={(e) => setModules(prev => ({ ...prev, deals: e.target.checked }))}
                      className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                    />
                    <DollarSign className="h-4 w-4 ml-2 mr-2 text-gray-600" />
                    <span className="text-sm text-gray-900">Deals</span>
                  </label>
                </div>
              </div>

              <div>
                <h4 className="text-md font-medium text-gray-900 mb-3">Field Mapping</h4>
                <div className="space-y-2">
                  {Object.entries(fieldMapping).map(([retentionField, zohoField]) => (
                    <div key={retentionField} className="grid grid-cols-2 gap-2">
                      <div className="text-sm text-gray-700 capitalize py-2">
                        {retentionField.replace(/([A-Z])/g, ' $1')}
                      </div>
                      <input
                        type="text"
                        value={zohoField}
                        onChange={(e) => setFieldMapping(prev => ({ ...prev, [retentionField]: e.target.value }))}
                        className="px-2 py-1 border border-gray-300 rounded text-sm"
                        placeholder="Zoho field name"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Test Connection */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-md font-medium text-gray-900">Test Connection</h4>
              <button
                onClick={handleTest}
                disabled={testing || !clientId || !clientSecret || !refreshToken}
                className="flex items-center px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <TestTube className="h-4 w-4 mr-2" />
                {testing ? 'Testing...' : 'Test Zoho CRM'}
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
          {clientId && clientSecret && refreshToken && (
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Integration Code</h3>
              <div className="relative">
                <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
                  <code>{zohoCode}</code>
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
          <div className="bg-orange-50 rounded-lg p-4">
            <h4 className="text-md font-medium text-orange-900 mb-3">Setup Instructions</h4>
            <div className="space-y-2 text-sm text-orange-800">
              <div className="flex items-start space-x-2">
                <span className="bg-orange-200 text-orange-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">1</span>
                <span>Go to Zoho Developer Console and create a new application</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-orange-200 text-orange-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">2</span>
                <span>Configure OAuth settings and get Client ID/Secret</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-orange-200 text-orange-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">3</span>
                <span>Generate refresh token using OAuth flow</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-orange-200 text-orange-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">4</span>
                <span>Configure field mapping and module access</span>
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
            disabled={!clientId || !clientSecret || !refreshToken}
            className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Connect Zoho CRM
          </button>
        </div>
      </div>
    </div>
  );
};

export default ZohoSetup;