import React, { useState } from 'react';
import { 
  CreditCard, DollarSign, TrendingUp, Users, Calendar, 
  Settings, Check, X, AlertCircle, ExternalLink, Copy,
  Shield, Globe, Smartphone, Zap, Crown, Gift, Star
} from 'lucide-react';

interface PaymentProvider {
  id: string;
  name: string;
  status: 'connected' | 'disconnected' | 'error';
  config: any;
  fees: {
    domestic: string;
    international: string;
    setup: string;
  };
  features: string[];
  countries: string[];
}

interface Transaction {
  id: string;
  userId: string;
  userName: string;
  plan: string;
  amount: number;
  currency: string;
  status: 'completed' | 'pending' | 'failed' | 'refunded';
  provider: string;
  transactionId: string;
  createdAt: string;
  description: string;
}

const AdminPayments = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [paymentProviders, setPaymentProviders] = useState<PaymentProvider[]>([
    {
      id: 'stripe',
      name: 'Stripe',
      status: 'disconnected',
      config: {},
      fees: {
        domestic: '2.9% + $0.30',
        international: '3.9% + $0.30',
        setup: 'Free'
      },
      features: [
        'Global payment processing',
        'Subscription management',
        'Advanced fraud protection',
        'Real-time analytics',
        'Mobile payments',
        'Recurring billing'
      ],
      countries: ['US', 'CA', 'UK', 'EU', 'AU', 'SG', 'IN', '40+ more']
    },
    {
      id: 'razorpay',
      name: 'Razorpay',
      status: 'disconnected',
      config: {},
      fees: {
        domestic: '2% (India)',
        international: '3% + $0.30',
        setup: 'Free'
      },
      features: [
        'India-focused payments',
        'UPI, Cards, Net Banking',
        'Instant settlements',
        'Smart routing',
        'Subscription billing',
        'Payment links'
      ],
      countries: ['IN', 'MY', 'SG', 'AE', 'US']
    }
  ]);

  const [transactions] = useState<Transaction[]>([
    {
      id: 'txn_1',
      userId: 'user_1',
      userName: 'John Smith',
      plan: 'Professional',
      amount: 99,
      currency: 'USD',
      status: 'completed',
      provider: 'stripe',
      transactionId: 'pi_1234567890',
      createdAt: '2024-01-15T10:30:00Z',
      description: 'Monthly subscription - Professional Plan'
    },
    {
      id: 'txn_2',
      userId: 'user_2',
      userName: 'Sarah Johnson',
      plan: 'Enterprise',
      amount: 299,
      currency: 'USD',
      status: 'completed',
      provider: 'stripe',
      transactionId: 'pi_0987654321',
      createdAt: '2024-01-14T15:45:00Z',
      description: 'Monthly subscription - Enterprise Plan'
    },
    {
      id: 'txn_3',
      userId: 'user_3',
      userName: 'Raj Patel',
      plan: 'Starter',
      amount: 2320, // ₹2320 (approx $29)
      currency: 'INR',
      status: 'completed',
      provider: 'razorpay',
      transactionId: 'pay_abcd123456',
      createdAt: '2024-01-13T08:20:00Z',
      description: 'Monthly subscription - Starter Plan'
    },
    {
      id: 'txn_4',
      userId: 'user_4',
      userName: 'Emily Davis',
      plan: 'Professional',
      amount: 99,
      currency: 'USD',
      status: 'failed',
      provider: 'stripe',
      transactionId: 'pi_failed123',
      createdAt: '2024-01-12T12:15:00Z',
      description: 'Monthly subscription - Professional Plan'
    }
  ]);

  const [showStripeSetup, setShowStripeSetup] = useState(false);
  const [showRazorpaySetup, setShowRazorpaySetup] = useState(false);

  const connectProvider = (providerId: string, config: any) => {
    setPaymentProviders(providers => 
      providers.map(provider => 
        provider.id === providerId 
          ? { ...provider, status: 'connected', config }
          : provider
      )
    );
  };

  const disconnectProvider = (providerId: string) => {
    setPaymentProviders(providers => 
      providers.map(provider => 
        provider.id === providerId 
          ? { ...provider, status: 'disconnected', config: {} }
          : provider
      )
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'failed': return 'bg-red-100 text-red-800';
      case 'refunded': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatAmount = (amount: number, currency: string) => {
    const formatter = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency
    });
    return formatter.format(amount);
  };

  const calculateRevenue = () => {
    const completedTransactions = transactions.filter(t => t.status === 'completed');
    const totalRevenue = completedTransactions.reduce((sum, t) => {
      // Convert to USD for calculation
      const usdAmount = t.currency === 'INR' ? t.amount / 80 : t.amount;
      return sum + usdAmount;
    }, 0);
    return totalRevenue;
  };

  const renderStripeSetup = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl max-w-2xl w-full mx-4">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Connect Stripe</h2>
          <button
            onClick={() => setShowStripeSetup(false)}
            className="text-gray-400 hover:text-gray-600"
          >
            ×
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="bg-blue-50 rounded-lg p-4">
            <h3 className="font-medium text-blue-900 mb-2">Stripe Integration</h3>
            <p className="text-blue-800 text-sm">
              Connect Stripe to accept payments globally with advanced fraud protection and subscription management.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Publishable Key
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="pk_test_..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Secret Key
              </label>
              <input
                type="password"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="sk_test_..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Webhook Endpoint Secret
              </label>
              <input
                type="password"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="whsec_..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Environment
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                <option value="test">Test Mode</option>
                <option value="live">Live Mode</option>
              </select>
            </div>
          </div>

          <div className="bg-yellow-50 rounded-lg p-4">
            <div className="flex items-start space-x-2">
              <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-yellow-900">Setup Instructions:</h4>
                <ol className="text-sm text-yellow-800 mt-1 space-y-1">
                  <li>1. Create a Stripe account at stripe.com</li>
                  <li>2. Get your API keys from the Stripe Dashboard</li>
                  <li>3. Set up webhooks for subscription events</li>
                  <li>4. Configure your products and pricing in Stripe</li>
                </ol>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end space-x-3 p-6 border-t border-gray-200">
          <button
            onClick={() => setShowStripeSetup(false)}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              connectProvider('stripe', { publishableKey: 'pk_test_...', secretKey: 'sk_test_...' });
              setShowStripeSetup(false);
            }}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Connect Stripe
          </button>
        </div>
      </div>
    </div>
  );

  const renderRazorpaySetup = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl max-w-2xl w-full mx-4">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Connect Razorpay</h2>
          <button
            onClick={() => setShowRazorpaySetup(false)}
            className="text-gray-400 hover:text-gray-600"
          >
            ×
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="bg-blue-50 rounded-lg p-4">
            <h3 className="font-medium text-blue-900 mb-2">Razorpay Integration</h3>
            <p className="text-blue-800 text-sm">
              Connect Razorpay to accept payments in India and other supported countries with local payment methods.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Key ID
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="rzp_test_..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Key Secret
              </label>
              <input
                type="password"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Your secret key"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Webhook Secret
              </label>
              <input
                type="password"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Webhook secret"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Environment
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                <option value="test">Test Mode</option>
                <option value="live">Live Mode</option>
              </select>
            </div>
          </div>

          <div className="bg-green-50 rounded-lg p-4">
            <h4 className="font-medium text-green-900 mb-2">Supported Payment Methods:</h4>
            <div className="grid grid-cols-2 gap-2 text-sm text-green-800">
              <div>• Credit/Debit Cards</div>
              <div>• UPI (India)</div>
              <div>• Net Banking</div>
              <div>• Digital Wallets</div>
              <div>• EMI Options</div>
              <div>• International Cards</div>
            </div>
          </div>
        </div>

        <div className="flex justify-end space-x-3 p-6 border-t border-gray-200">
          <button
            onClick={() => setShowRazorpaySetup(false)}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              connectProvider('razorpay', { keyId: 'rzp_test_...', keySecret: 'secret...' });
              setShowRazorpaySetup(false);
            }}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Connect Razorpay
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Payment Management</h1>
        <p className="mt-2 text-gray-600">Configure payment providers and manage transactions</p>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-6">
        <div className="flex border-b border-gray-200">
          {[
            { id: 'overview', label: 'Overview', icon: DollarSign },
            { id: 'providers', label: 'Payment Providers', icon: CreditCard },
            { id: 'transactions', label: 'Transactions', icon: TrendingUp },
            { id: 'settings', label: 'Settings', icon: Settings }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <tab.icon className="h-4 w-4 mr-2" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Revenue Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">Total Revenue</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">
                    ${calculateRevenue().toLocaleString()}
                  </p>
                  <p className="text-sm text-green-600 mt-1">+18% this month</p>
                </div>
                <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-green-100">
                  <DollarSign className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">Transactions</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{transactions.length}</p>
                  <p className="text-sm text-blue-600 mt-1">+12% this month</p>
                </div>
                <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-blue-100">
                  <CreditCard className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">Success Rate</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">
                    {Math.round((transactions.filter(t => t.status === 'completed').length / transactions.length) * 100)}%
                  </p>
                  <p className="text-sm text-green-600 mt-1">+2% this month</p>
                </div>
                <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-purple-100">
                  <TrendingUp className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">Avg. Order Value</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">
                    ${Math.round(calculateRevenue() / transactions.filter(t => t.status === 'completed').length)}
                  </p>
                  <p className="text-sm text-green-600 mt-1">+8% this month</p>
                </div>
                <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-orange-100">
                  <Users className="h-6 w-6 text-orange-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Recent Transactions</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Customer
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Plan
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Amount
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Provider
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {transactions.slice(0, 5).map((transaction) => (
                    <tr key={transaction.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{transaction.userName}</div>
                        <div className="text-sm text-gray-500">{transaction.transactionId}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {transaction.plan}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {formatAmount(transaction.amount, transaction.currency)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(transaction.status)}`}>
                          {transaction.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 capitalize">
                        {transaction.provider}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(transaction.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Payment Providers Tab */}
      {activeTab === 'providers' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {paymentProviders.map((provider) => (
              <div key={provider.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${
                      provider.id === 'stripe' ? 'bg-purple-100' : 'bg-blue-100'
                    }`}>
                      <CreditCard className={`h-6 w-6 ${
                        provider.id === 'stripe' ? 'text-purple-600' : 'text-blue-600'
                      }`} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{provider.name}</h3>
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        provider.status === 'connected' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {provider.status}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    {provider.status === 'connected' ? (
                      <>
                        <button
                          onClick={() => provider.id === 'stripe' ? setShowStripeSetup(true) : setShowRazorpaySetup(true)}
                          className="text-blue-600 hover:text-blue-900"
                        >
                          <Settings className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => disconnectProvider(provider.id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => provider.id === 'stripe' ? setShowStripeSetup(true) : setShowRazorpaySetup(true)}
                        className="text-green-600 hover:text-green-900"
                      >
                        <Check className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-2">Fees</h4>
                    <div className="text-sm text-gray-600 space-y-1">
                      <div>Domestic: {provider.fees.domestic}</div>
                      <div>International: {provider.fees.international}</div>
                      <div>Setup: {provider.fees.setup}</div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-2">Features</h4>
                    <div className="flex flex-wrap gap-1">
                      {provider.features.slice(0, 3).map((feature, index) => (
                        <span key={index} className="inline-flex px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded">
                          {feature}
                        </span>
                      ))}
                      {provider.features.length > 3 && (
                        <span className="inline-flex px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded">
                          +{provider.features.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-2">Countries</h4>
                    <div className="text-sm text-gray-600">
                      {provider.countries.slice(0, 4).join(', ')}
                      {provider.countries.length > 4 && ` +${provider.countries.length - 4} more`}
                    </div>
                  </div>
                </div>

                {provider.status !== 'connected' && (
                  <button
                    onClick={() => provider.id === 'stripe' ? setShowStripeSetup(true) : setShowRazorpaySetup(true)}
                    className={`w-full mt-4 py-2 px-4 rounded-lg font-medium transition-colors ${
                      provider.id === 'stripe'
                        ? 'bg-purple-600 hover:bg-purple-700 text-white'
                        : 'bg-blue-600 hover:bg-blue-700 text-white'
                    }`}
                  >
                    Connect {provider.name}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Transactions Tab */}
      {activeTab === 'transactions' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">All Transactions</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Transaction
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Customer
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Plan
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Provider
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {transactions.map((transaction) => (
                  <tr key={transaction.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{transaction.transactionId}</div>
                      <div className="text-sm text-gray-500">{transaction.description}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{transaction.userName}</div>
                      <div className="text-sm text-gray-500">ID: {transaction.userId}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {transaction.plan}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {formatAmount(transaction.amount, transaction.currency)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(transaction.status)}`}>
                        {transaction.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 capitalize">
                      {transaction.provider}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(transaction.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button className="text-blue-600 hover:text-blue-900">
                          View
                        </button>
                        {transaction.status === 'completed' && (
                          <button className="text-red-600 hover:text-red-900">
                            Refund
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Settings Tab */}
      {activeTab === 'settings' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Settings</h3>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Default Currency
                </label>
                <select className="w-full max-w-xs px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                  <option value="USD">USD - US Dollar</option>
                  <option value="EUR">EUR - Euro</option>
                  <option value="GBP">GBP - British Pound</option>
                  <option value="INR">INR - Indian Rupee</option>
                  <option value="CAD">CAD - Canadian Dollar</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Trial Period (Days)
                </label>
                <input
                  type="number"
                  defaultValue={14}
                  className="w-full max-w-xs px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div className="space-y-3">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">Enable automatic invoice generation</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">Send payment confirmation emails</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">Enable dunning management for failed payments</span>
                </label>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Setup Modals */}
      {showStripeSetup && renderStripeSetup()}
      {showRazorpaySetup && renderRazorpaySetup()}
    </div>
  );
};

export default AdminPayments;