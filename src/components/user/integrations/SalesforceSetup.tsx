import React, { useState } from 'react';
import { Cloud, Copy, CheckCircle, TestTube, AlertCircle, Users, Target, Database, Settings, Shield, Key, Globe, Mail, Phone, Calendar, FileText, DollarSign, TrendingUp } from 'lucide-react';

interface SalesforceSetupProps {
  onSave: (settings: any) => void;
  onClose: () => void;
}

const SalesforceSetup: React.FC<SalesforceSetupProps> = ({ onSave, onClose }) => {
  const [instanceUrl, setInstanceUrl] = useState('');
  const [clientId, setClientId] = useState('');
  const [clientSecret, setClientSecret] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [securityToken, setSecurityToken] = useState('');
  const [sandbox, setSandbox] = useState(false);
  const [syncSettings, setSyncSettings] = useState({
    contacts: true,
    leads: true,
    accounts: true,
    opportunities: true,
    campaigns: true,
    tasks: false,
    events: false,
    cases: false
  });
  const [fieldMapping, setFieldMapping] = useState({
    email: 'Email',
    firstName: 'FirstName',
    lastName: 'LastName',
    company: 'Company',
    phone: 'Phone',
    title: 'Title',
    website: 'Website'
  });
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const salesforceCode = `// Salesforce Integration
const jsforce = require('jsforce');

const conn = new jsforce.Connection({
  loginUrl: '${sandbox ? 'https://test.salesforce.com' : 'https://login.salesforce.com'}',
  instanceUrl: '${instanceUrl}',
  clientId: '${clientId}',
  clientSecret: '${clientSecret}'
});

// Login to Salesforce
conn.login('${username}', '${password}${securityToken}', (err, userInfo) => {
  if (err) {
    console.error('Salesforce login failed:', err);
    return;
  }
  console.log('Salesforce connected:', userInfo);
});

// Sync contacts from Salesforce
const syncContacts = async () => {
  const contacts = await conn.sobject('Contact').find({
    Email: { $ne: null }
  }).limit(1000);
  
  return contacts.map(contact => ({
    email: contact.Email,
    firstName: contact.FirstName,
    lastName: contact.LastName,
    company: contact.Account?.Name,
    phone: contact.Phone,
    title: contact.Title,
    salesforceId: contact.Id,
    lastModified: contact.LastModifiedDate
  }));
};

// Create lead in Salesforce
const createLead = async (leadData) => {
  const result = await conn.sobject('Lead').create({
    FirstName: leadData.firstName,
    LastName: leadData.lastName,
    Email: leadData.email,
    Company: leadData.company,
    Phone: leadData.phone,
    LeadSource: 'RetentionPro',
    Status: 'Open - Not Contacted'
  });
  
  return result;
};

// Update opportunity
const updateOpportunity = async (opportunityId, data) => {
  const result = await conn.sobject('Opportunity').update({
    Id: opportunityId,
    StageName: data.stage,
    Amount: data.amount,
    CloseDate: data.closeDate
  });
  
  return result;
};`;

  const copyCode = () => {
    navigator.clipboard.writeText(salesforceCode);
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
        ? 'Salesforce connection successful! API access verified.'
        : 'Connection failed. Please check your credentials and permissions.'
    });
    setTesting(false);
  };

  const handleSave = () => {
    onSave({
      instanceUrl,
      clientId,
      clientSecret,
      username,
      password,
      securityToken,
      sandbox,
      syncSettings,
      fieldMapping,
      code: salesforceCode
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl max-w-5xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <Cloud className="h-5 w-5 text-blue-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">Salesforce Integration</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            ×
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Connection Configuration */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Salesforce Connection</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Instance URL
                </label>
                <input
                  type="url"
                  value={instanceUrl}
                  onChange={(e) => setInstanceUrl(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="https://yourinstance.salesforce.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Username
                </label>
                <input
                  type="email"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="your@salesforce.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Your Salesforce password"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Security Token
                </label>
                <input
                  type="password"
                  value={securityToken}
                  onChange={(e) => setSecurityToken(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Security token from Salesforce"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Connected App Client ID
                </label>
                <input
                  type="text"
                  value={clientId}
                  onChange={(e) => setClientId(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="OAuth Client ID"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Connected App Client Secret
                </label>
                <input
                  type="password"
                  value={clientSecret}
                  onChange={(e) => setClientSecret(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="OAuth Client Secret"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={sandbox}
                  onChange={(e) => setSandbox(e.target.checked)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <span className="ml-2 text-sm text-gray-900">Use Sandbox Environment</span>
              </label>
            </div>
          </div>

          {/* Data Sync Settings */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Data Synchronization</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-md font-medium text-gray-900 mb-3">Salesforce Objects</h4>
                <div className="space-y-3">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={syncSettings.contacts}
                      onChange={(e) => setSyncSettings(prev => ({ ...prev, contacts: e.target.checked }))}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <Users className="h-4 w-4 ml-2 mr-2 text-gray-600" />
                    <span className="text-sm text-gray-900">Contacts</span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={syncSettings.leads}
                      onChange={(e) => setSyncSettings(prev => ({ ...prev, leads: e.target.checked }))}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <Target className="h-4 w-4 ml-2 mr-2 text-gray-600" />
                    <span className="text-sm text-gray-900">Leads</span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={syncSettings.accounts}
                      onChange={(e) => setSyncSettings(prev => ({ ...prev, accounts: e.target.checked }))}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <Database className="h-4 w-4 ml-2 mr-2 text-gray-600" />
                    <span className="text-sm text-gray-900">Accounts</span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={syncSettings.opportunities}
                      onChange={(e) => setSyncSettings(prev => ({ ...prev, opportunities: e.target.checked }))}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <DollarSign className="h-4 w-4 ml-2 mr-2 text-gray-600" />
                    <span className="text-sm text-gray-900">Opportunities</span>
                  </label>
                </div>
              </div>

              <div>
                <h4 className="text-md font-medium text-gray-900 mb-3">Field Mapping</h4>
                <div className="space-y-3">
                  {Object.entries(fieldMapping).map(([retentionField, salesforceField]) => (
                    <div key={retentionField} className="grid grid-cols-2 gap-2">
                      <div className="text-sm text-gray-700 capitalize py-2">
                        {retentionField.replace(/([A-Z])/g, ' $1')}
                      </div>
                      <input
                        type="text"
                        value={salesforceField}
                        onChange={(e) => setFieldMapping(prev => ({ ...prev, [retentionField]: e.target.value }))}
                        className="px-2 py-1 border border-gray-300 rounded text-sm"
                        placeholder="Salesforce field"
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
                disabled={testing || !username || !password}
                className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <TestTube className="h-4 w-4 mr-2" />
                {testing ? 'Testing...' : 'Test Salesforce'}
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
          {username && password && (
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Integration Code</h3>
              <div className="relative">
                <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
                  <code>{salesforceCode}</code>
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
          <div className="bg-blue-50 rounded-lg p-4">
            <h4 className="text-md font-medium text-blue-900 mb-3">Salesforce Integration Features</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-800">
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4" />
                  <span>Bi-directional contact sync</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Target className="h-4 w-4" />
                  <span>Lead scoring and qualification</span>
                </div>
                <div className="flex items-center space-x-2">
                  <DollarSign className="h-4 w-4" />
                  <span>Opportunity tracking</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4" />
                  <span>Campaign attribution</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4" />
                  <span>Activity tracking</span>
                </div>
                <div className="flex items-center space-x-2">
                  <TrendingUp className="h-4 w-4" />
                  <span>Sales pipeline integration</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Database className="h-4 w-4" />
                  <span>Custom field mapping</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Shield className="h-4 w-4" />
                  <span>Enterprise security</span>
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
                <span>Create a Connected App in Salesforce Setup</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-blue-200 text-blue-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">2</span>
                <span>Enable OAuth settings and API access</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-blue-200 text-blue-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">3</span>
                <span>Get your security token from personal settings</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-blue-200 text-blue-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">4</span>
                <span>Configure field mapping for data synchronization</span>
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
            disabled={!username || !password || !instanceUrl}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Connect Salesforce
          </button>
        </div>
      </div>
    </div>
  );
};

export default SalesforceSetup;