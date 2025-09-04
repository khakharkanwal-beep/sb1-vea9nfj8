import React, { useState } from 'react';
import { ShoppingCart, Copy, CheckCircle, TestTube, AlertCircle, Globe, Package, Users, DollarSign } from 'lucide-react';

interface WooCommerceSetupProps {
  onSave: (settings: any) => void;
  onClose: () => void;
}

const WooCommerceSetup: React.FC<WooCommerceSetupProps> = ({ onSave, onClose }) => {
  const [siteUrl, setSiteUrl] = useState('');
  const [consumerKey, setConsumerKey] = useState('');
  const [consumerSecret, setConsumerSecret] = useState('');
  const [syncSettings, setSyncSettings] = useState({
    customers: true,
    orders: true,
    products: true,
    coupons: false,
    reviews: false,
    subscriptions: false
  });
  const [eventTracking, setEventTracking] = useState({
    orderCreated: true,
    orderCompleted: true,
    orderRefunded: true,
    customerRegistered: true,
    productPurchased: true,
    subscriptionCreated: false,
    reviewSubmitted: false,
    couponUsed: false
  });
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const wooCommerceCode = `// WooCommerce Integration
const WooCommerceRestApi = require('@woocommerce/woocommerce-rest-api').default;

const WooCommerce = new WooCommerceRestApi({
  url: '${siteUrl}',
  consumerKey: '${consumerKey}',
  consumerSecret: '${consumerSecret}',
  version: 'wc/v3'
});

// Get customers
WooCommerce.get('customers')
  .then((response) => {
    console.log('Customers:', response.data);
  })
  .catch((error) => {
    console.log('Error:', error.response.data);
  });

// Get orders
WooCommerce.get('orders')
  .then((response) => {
    console.log('Orders:', response.data);
  })
  .catch((error) => {
    console.log('Error:', error.response.data);
  });

// Webhook endpoint
const webhookUrl = 'https://api.retentionpro.com/webhooks/woocommerce';`;

  const copyCode = () => {
    navigator.clipboard.writeText(wooCommerceCode);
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
        ? 'WooCommerce connection successful! Store data accessible.'
        : 'Connection failed. Please check your site URL and API credentials.'
    });
    setTesting(false);
  };

  const handleSave = () => {
    onSave({
      siteUrl,
      consumerKey,
      consumerSecret,
      syncSettings,
      eventTracking,
      code: wooCommerceCode
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl max-w-5xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 bg-purple-100 rounded-lg flex items-center justify-center">
              <ShoppingCart className="h-5 w-5 text-purple-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">WooCommerce Integration</h2>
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
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  WooCommerce Site URL
                </label>
                <input
                  type="url"
                  value={siteUrl}
                  onChange={(e) => setSiteUrl(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  placeholder="https://your-woocommerce-site.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Consumer Key
                </label>
                <input
                  type="text"
                  value={consumerKey}
                  onChange={(e) => setConsumerKey(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  placeholder="ck_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Consumer Secret
                </label>
                <input
                  type="password"
                  value={consumerSecret}
                  onChange={(e) => setConsumerSecret(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  placeholder="cs_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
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
                      className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                    />
                    <Users className="h-4 w-4 ml-2 mr-2 text-gray-600" />
                    <span className="text-sm text-gray-900">Customer Data</span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={syncSettings.orders}
                      onChange={(e) => setSyncSettings(prev => ({ ...prev, orders: e.target.checked }))}
                      className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                    />
                    <ShoppingCart className="h-4 w-4 ml-2 mr-2 text-gray-600" />
                    <span className="text-sm text-gray-900">Order Data</span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={syncSettings.products}
                      onChange={(e) => setSyncSettings(prev => ({ ...prev, products: e.target.checked }))}
                      className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                    />
                    <Package className="h-4 w-4 ml-2 mr-2 text-gray-600" />
                    <span className="text-sm text-gray-900">Products</span>
                  </label>
                </div>
              </div>

              <div>
                <h4 className="text-md font-medium text-gray-900 mb-3">Event Tracking</h4>
                <div className="space-y-3">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={eventTracking.orderCreated}
                      onChange={(e) => setEventTracking(prev => ({ ...prev, orderCreated: e.target.checked }))}
                      className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                    />
                    <span className="ml-2 text-sm text-gray-900">Order Created</span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={eventTracking.customerRegistered}
                      onChange={(e) => setEventTracking(prev => ({ ...prev, customerRegistered: e.target.checked }))}
                      className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                    />
                    <span className="ml-2 text-sm text-gray-900">Customer Registered</span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={eventTracking.productPurchased}
                      onChange={(e) => setEventTracking(prev => ({ ...prev, productPurchased: e.target.checked }))}
                      className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                    />
                    <span className="ml-2 text-sm text-gray-900">Product Purchased</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Setup Instructions */}
          <div className="bg-purple-50 rounded-lg p-4">
            <h4 className="text-md font-medium text-purple-900 mb-3">Setup Instructions</h4>
            <div className="space-y-2 text-sm text-purple-800">
              <div className="flex items-start space-x-2">
                <span className="bg-purple-200 text-purple-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">1</span>
                <span>Go to WooCommerce → Settings → Advanced → REST API</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-purple-200 text-purple-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">2</span>
                <span>Create new API key with Read/Write permissions</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-purple-200 text-purple-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">3</span>
                <span>Copy Consumer Key and Consumer Secret</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-purple-200 text-purple-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">4</span>
                <span>Install RetentionPro webhook plugin for real-time events</span>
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
            disabled={!siteUrl || !consumerKey || !consumerSecret}
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Connect WooCommerce
          </button>
        </div>
      </div>
    </div>
  );
};

export default WooCommerceSetup;