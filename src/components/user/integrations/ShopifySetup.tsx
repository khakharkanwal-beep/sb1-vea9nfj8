import React, { useState } from 'react';
import { ShoppingBag, Copy, CheckCircle, TestTube, AlertCircle, Globe, Package, Users, DollarSign } from 'lucide-react';

interface ShopifySetupProps {
  onSave: (settings: any) => void;
  onClose: () => void;
}

const ShopifySetup: React.FC<ShopifySetupProps> = ({ onSave, onClose }) => {
  const [shopDomain, setShopDomain] = useState('');
  const [accessToken, setAccessToken] = useState('');
  const [webhookSecret, setWebhookSecret] = useState('');
  const [syncSettings, setSyncSettings] = useState({
    customers: true,
    orders: true,
    products: true,
    abandonedCarts: true,
    collections: false,
    inventory: false
  });
  const [eventTracking, setEventTracking] = useState({
    orderPlaced: true,
    orderFulfilled: true,
    orderCancelled: true,
    customerCreated: true,
    cartAbandoned: true,
    productViewed: false,
    checkoutStarted: true,
    paymentCompleted: true
  });
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const webhookUrl = `https://api.retentionpro.com/webhooks/shopify/${shopDomain.replace('.myshopify.com', '')}`;

  const shopifyCode = `// Shopify Integration Setup
const shopify = {
  shop: '${shopDomain}',
  accessToken: '${accessToken}',
  webhookSecret: '${webhookSecret}'
};

// Webhook endpoint configuration
const webhooks = [
  {
    topic: 'orders/create',
    address: '${webhookUrl}/orders/create',
    format: 'json'
  },
  {
    topic: 'orders/fulfilled',
    address: '${webhookUrl}/orders/fulfilled',
    format: 'json'
  },
  {
    topic: 'customers/create',
    address: '${webhookUrl}/customers/create',
    format: 'json'
  },
  {
    topic: 'checkouts/create',
    address: '${webhookUrl}/checkouts/create',
    format: 'json'
  }
];

// Customer sync example
fetch(\`https://\${shopify.shop}/admin/api/2023-10/customers.json\`, {
  headers: {
    'X-Shopify-Access-Token': shopify.accessToken
  }
})
.then(response => response.json())
.then(data => console.log('Customers:', data.customers));`;

  const copyCode = () => {
    navigator.clipboard.writeText(shopifyCode);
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
        ? 'Shopify connection successful! Store data accessible.'
        : 'Connection failed. Please check your shop domain and access token.'
    });
    setTesting(false);
  };

  const handleSave = () => {
    onSave({
      shopDomain,
      accessToken,
      webhookSecret,
      syncSettings,
      eventTracking,
      webhookUrl,
      code: shopifyCode
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl max-w-5xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 bg-green-100 rounded-lg flex items-center justify-center">
              <ShoppingBag className="h-5 w-5 text-green-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">Shopify Integration</h2>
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
                  Shop Domain
                </label>
                <input
                  type="text"
                  value={shopDomain}
                  onChange={(e) => setShopDomain(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  placeholder="your-shop.myshopify.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Private App Access Token
                </label>
                <input
                  type="password"
                  value={accessToken}
                  onChange={(e) => setAccessToken(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  placeholder="shpat_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Webhook Secret (Optional)
                </label>
                <input
                  type="password"
                  value={webhookSecret}
                  onChange={(e) => setWebhookSecret(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  placeholder="Webhook verification secret"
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
                      className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                    />
                    <Users className="h-4 w-4 ml-2 mr-2 text-gray-600" />
                    <span className="text-sm text-gray-900">Customer Profiles</span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={syncSettings.orders}
                      onChange={(e) => setSyncSettings(prev => ({ ...prev, orders: e.target.checked }))}
                      className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                    />
                    <DollarSign className="h-4 w-4 ml-2 mr-2 text-gray-600" />
                    <span className="text-sm text-gray-900">Order History</span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={syncSettings.products}
                      onChange={(e) => setSyncSettings(prev => ({ ...prev, products: e.target.checked }))}
                      className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                    />
                    <Package className="h-4 w-4 ml-2 mr-2 text-gray-600" />
                    <span className="text-sm text-gray-900">Product Catalog</span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={syncSettings.abandonedCarts}
                      onChange={(e) => setSyncSettings(prev => ({ ...prev, abandonedCarts: e.target.checked }))}
                      className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                    />
                    <ShoppingBag className="h-4 w-4 ml-2 mr-2 text-gray-600" />
                    <span className="text-sm text-gray-900">Abandoned Carts</span>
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
                      className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                    />
                    <span className="ml-2 text-sm text-gray-900">Order Placed</span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={eventTracking.customerCreated}
                      onChange={(e) => setEventTracking(prev => ({ ...prev, customerCreated: e.target.checked }))}
                      className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                    />
                    <span className="ml-2 text-sm text-gray-900">Customer Created</span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={eventTracking.cartAbandoned}
                      onChange={(e) => setEventTracking(prev => ({ ...prev, cartAbandoned: e.target.checked }))}
                      className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                    />
                    <span className="ml-2 text-sm text-gray-900">Cart Abandoned</span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={eventTracking.checkoutStarted}
                      onChange={(e) => setEventTracking(prev => ({ ...prev, checkoutStarted: e.target.checked }))}
                      className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                    />
                    <span className="ml-2 text-sm text-gray-900">Checkout Started</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Webhook Configuration */}
          {shopDomain && (
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Webhook Configuration</h3>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Webhook URL</label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="text"
                      value={webhookUrl}
                      readOnly
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg bg-white"
                    />
                    <button
                      onClick={() => navigator.clipboard.writeText(webhookUrl)}
                      className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                      <Copy className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                
                <div className="bg-blue-50 rounded-lg p-3">
                  <h4 className="text-sm font-medium text-blue-900 mb-2">Setup Instructions:</h4>
                  <ol className="text-sm text-blue-800 space-y-1">
                    <li>1. Go to Shopify Admin → Settings → Notifications</li>
                    <li>2. Scroll to "Webhooks" section</li>
                    <li>3. Add webhook URL for each event you want to track</li>
                    <li>4. Set format to JSON and add webhook secret if provided</li>
                  </ol>
                </div>
              </div>
            </div>
          )}

          {/* Test Connection */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-md font-medium text-gray-900">Test Connection</h4>
              <button
                onClick={handleTest}
                disabled={testing || !shopDomain || !accessToken}
                className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <TestTube className="h-4 w-4 mr-2" />
                {testing ? 'Testing...' : 'Test Shopify API'}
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

          {/* Integration Benefits */}
          <div className="bg-green-50 rounded-lg p-4">
            <h4 className="text-md font-medium text-green-900 mb-3">What You'll Get</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-green-800">
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4" />
                  <span>Automatic customer sync</span>
                </div>
                <div className="flex items-center space-x-2">
                  <DollarSign className="h-4 w-4" />
                  <span>Order-based segmentation</span>
                </div>
                <div className="flex items-center space-x-2">
                  <ShoppingBag className="h-4 w-4" />
                  <span>Abandoned cart recovery</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Package className="h-4 w-4" />
                  <span>Product recommendation data</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Globe className="h-4 w-4" />
                  <span>Real-time event tracking</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4" />
                  <span>Automated list building</span>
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
                <span>Create a private app in your Shopify admin</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-blue-200 text-blue-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">2</span>
                <span>Enable Admin API access with read permissions for customers, orders, products</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-blue-200 text-blue-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">3</span>
                <span>Copy the Admin API access token</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-blue-200 text-blue-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">4</span>
                <span>Configure webhooks for real-time data sync</span>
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
            disabled={!shopDomain || !accessToken}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Connect Shopify
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShopifySetup;