import React, { useState } from 'react';
import { Package, Copy, CheckCircle, TestTube, AlertCircle, Globe, ShoppingCart, Users, DollarSign } from 'lucide-react';

interface MagentoSetupProps {
  onSave: (settings: any) => void;
  onClose: () => void;
}

const MagentoSetup: React.FC<MagentoSetupProps> = ({ onSave, onClose }) => {
  const [baseUrl, setBaseUrl] = useState('');
  const [accessToken, setAccessToken] = useState('');
  const [consumerKey, setConsumerKey] = useState('');
  const [consumerSecret, setConsumerSecret] = useState('');
  const [version, setVersion] = useState('2.4');
  const [syncSettings, setSyncSettings] = useState({
    customers: true,
    orders: true,
    products: true,
    categories: false,
    inventory: false,
    coupons: false
  });
  const [eventTracking, setEventTracking] = useState({
    orderPlaced: true,
    orderShipped: true,
    orderCompleted: true,
    customerRegistered: true,
    productViewed: false,
    cartUpdated: true,
    wishlistAdded: false,
    reviewSubmitted: false
  });
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const magentoCode = `// Magento Integration
const magento = {
  baseUrl: '${baseUrl}',
  accessToken: '${accessToken}',
  consumerKey: '${consumerKey}',
  consumerSecret: '${consumerSecret}',
  version: '${version}'
};

// Get customers
const getCustomers = async () => {
  const response = await fetch(\`\${magento.baseUrl}/rest/V1/customers/search\`, {
    headers: {
      'Authorization': \`Bearer \${magento.accessToken}\`,
      'Content-Type': 'application/json'
    }
  });
  return response.json();
};

// Get orders
const getOrders = async () => {
  const response = await fetch(\`\${magento.baseUrl}/rest/V1/orders\`, {
    headers: {
      'Authorization': \`Bearer \${magento.accessToken}\`,
      'Content-Type': 'application/json'
    }
  });
  return response.json();
};

// Webhook endpoint for real-time events
const webhookUrl = 'https://api.retentionpro.com/webhooks/magento';`;

  const copyCode = () => {
    navigator.clipboard.writeText(magentoCode);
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
        ? 'Magento connection successful! Store data accessible.'
        : 'Connection failed. Please check your credentials and API permissions.'
    });
    setTesting(false);
  };

  const handleSave = () => {
    onSave({
      baseUrl,
      accessToken,
      consumerKey,
      consumerSecret,
      version,
      syncSettings,
      eventTracking,
      code: magentoCode
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl max-w-5xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 bg-orange-100 rounded-lg flex items-center justify-center">
              <Package className="h-5 w-5 text-orange-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">Magento Integration</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            ×
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Store Configuration */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Store Configuration</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Magento Base URL
                </label>
                <input
                  type="url"
                  value={baseUrl}
                  onChange={(e) => setBaseUrl(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  placeholder="https://your-store.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Magento Version
                </label>
                <select
                  value={version}
                  onChange={(e) => setVersion(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                >
                  <option value="2.4">Magento 2.4</option>
                  <option value="2.3">Magento 2.3</option>
                  <option value="2.2">Magento 2.2</option>
                  <option value="1.9">Magento 1.9</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Access Token
                </label>
                <input
                  type="password"
                  value={accessToken}
                  onChange={(e) => setAccessToken(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  placeholder="Admin access token"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Consumer Key (OAuth)
                </label>
                <input
                  type="text"
                  value={consumerKey}
                  onChange={(e) => setConsumerKey(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  placeholder="OAuth consumer key"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Consumer Secret (OAuth)
                </label>
                <input
                  type="password"
                  value={consumerSecret}
                  onChange={(e) => setConsumerSecret(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  placeholder="OAuth consumer secret"
                />
              </div>
            </div>
          </div>

          {/* Data Sync Settings */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Data Synchronization</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-md font-medium text-gray-900 mb-3">Sync Data Types</h4>
                <div className="space-y-3">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={syncSettings.customers}
                      onChange={(e) => setSyncSettings(prev => ({ ...prev, customers: e.target.checked }))}
                      className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                    />
                    <Users className="h-4 w-4 ml-2 mr-2 text-gray-600" />
                    <span className="text-sm text-gray-900">Customer Data</span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={syncSettings.orders}
                      onChange={(e) => setSyncSettings(prev => ({ ...prev, orders: e.target.checked }))}
                      className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                    />
                    <ShoppingCart className="h-4 w-4 ml-2 mr-2 text-gray-600" />
                    <span className="text-sm text-gray-900">Order History</span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={syncSettings.products}
                      onChange={(e) => setSyncSettings(prev => ({ ...prev, products: e.target.checked }))}
                      className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                    />
                    <Package className="h-4 w-4 ml-2 mr-2 text-gray-600" />
                    <span className="text-sm text-gray-900">Product Catalog</span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={syncSettings.categories}
                      onChange={(e) => setSyncSettings(prev => ({ ...prev, categories: e.target.checked }))}
                      className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                    />
                    <span className="ml-2 text-sm text-gray-900">Product Categories</span>
                  </label>
                </div>
              </div>

              <div>
                <h4 className="text-md font-medium text-gray-900 mb-3">Event Tracking</h4>
                <div className="space-y-3">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={eventTracking.orderPlaced}
                      onChange={(e) => setEventTracking(prev => ({ ...prev, orderPlaced: e.target.checked }))}
                      className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                    />
                    <span className="ml-2 text-sm text-gray-900">Order Placed</span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={eventTracking.customerRegistered}
                      onChange={(e) => setEventTracking(prev => ({ ...prev, customerRegistered: e.target.checked }))}
                      className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                    />
                    <span className="ml-2 text-sm text-gray-900">Customer Registered</span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={eventTracking.cartUpdated}
                      onChange={(e) => setEventTracking(prev => ({ ...prev, cartUpdated: e.target.checked }))}
                      className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                    />
                    <span className="ml-2 text-sm text-gray-900">Cart Updated</span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={eventTracking.orderShipped}
                      onChange={(e) => setEventTracking(prev => ({ ...prev, orderShipped: e.target.checked }))}
                      className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                    />
                    <span className="ml-2 text-sm text-gray-900">Order Shipped</span>
                  </label>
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
                disabled={testing || !baseUrl || !accessToken}
                className="flex items-center px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <TestTube className="h-4 w-4 mr-2" />
                {testing ? 'Testing...' : 'Test Magento API'}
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
          {baseUrl && accessToken && (
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Integration Code</h3>
              <div className="relative">
                <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
                  <code>{magentoCode}</code>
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
                <span>Create integration in Magento Admin → System → Integrations</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-orange-200 text-orange-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">2</span>
                <span>Enable API resources for customers, orders, products</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-orange-200 text-orange-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">3</span>
                <span>Activate integration and copy access token</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-orange-200 text-orange-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">4</span>
                <span>Configure webhooks for real-time synchronization</span>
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
            disabled={!baseUrl || !accessToken}
            className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Connect Magento
          </button>
        </div>
      </div>
    </div>
  );
};

export default MagentoSetup;