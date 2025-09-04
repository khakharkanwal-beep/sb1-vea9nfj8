import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  MessageCircle, Plus, Send, Eye, Edit, Trash2, Play, Pause,
  Users, TrendingUp, Clock, Target, Bot, Image, FileText,
  Phone, CheckCircle, AlertCircle, BarChart3, Filter, Search,
  Calendar, Star, Heart, ThumbsUp, Share, Download, Upload,
  Settings, Zap, Crown, Gift, Package, ShoppingCart, CreditCard
} from 'lucide-react';
import { useIntegrations } from '../../../context/IntegrationContext';
import { useAuth } from '../../../context/AuthContext';
import WhatsAppChatFlow from './WhatsAppChatFlow';
import WhatsAppTemplateBuilder from './WhatsAppTemplateBuilder';

interface WhatsAppMessage {
  id: string;
  name: string;
  type: 'text' | 'media' | 'interactive' | 'template';
  templateType?: 'marketing' | 'utility' | 'authentication';
  status: 'draft' | 'pending_approval' | 'approved' | 'rejected' | 'active' | 'paused';
  content: {
    text?: string;
    mediaUrl?: string;
    mediaType?: 'image' | 'video' | 'document';
    buttons?: Array<{
      type: 'quick_reply' | 'url' | 'phone_number';
      text: string;
      payload?: string;
      url?: string;
      phone_number?: string;
    }>;
    header?: {
      type: 'text' | 'image' | 'video' | 'document';
      text?: string;
      mediaUrl?: string;
    };
    footer?: string;
  };
  audience: string;
  scheduled?: string;
  sent: number;
  delivered: number;
  read: number;
  replied: number;
  cost: number;
  created: string;
  lastSent?: string;
  category: string;
  language: string;
  approvalStatus?: string;
}

interface WhatsAppCampaign {
  id: string;
  name: string;
  description: string;
  messages: WhatsAppMessage[];
  audience: string;
  status: 'draft' | 'active' | 'completed' | 'paused';
  totalSent: number;
  totalCost: number;
  performance: {
    deliveryRate: number;
    readRate: number;
    replyRate: number;
    clickRate: number;
  };
  created: string;
  lastActivity: string;
}

const WhatsAppMarketing = () => {
  const { getIntegration, trackEvent } = useIntegrations();
  const { user, hasPermission } = useAuth();
  const [activeTab, setActiveTab] = useState('campaigns');
  const [showChatFlow, setShowChatFlow] = useState(false);
  const [showTemplateBuilder, setShowTemplateBuilder] = useState(false);
  const [editingMessage, setEditingMessage] = useState<WhatsAppMessage | null>(null);

  const whatsappIntegration = getIntegration('whatsapp-business');
  const isConnected = whatsappIntegration?.status === 'connected';

  // WhatsApp usage limits based on subscription
  const getWhatsAppLimits = () => {
    const plan = user?.subscription?.plan || 'free';
    const limits = {
      free: { messagesPerMonth: 100, templatesLimit: 3, chatFlowsLimit: 1 },
      starter: { messagesPerMonth: 1000, templatesLimit: 10, chatFlowsLimit: 3 },
      professional: { messagesPerMonth: 5000, templatesLimit: 25, chatFlowsLimit: 10 },
      enterprise: { messagesPerMonth: -1, templatesLimit: -1, chatFlowsLimit: -1 }
    };
    return limits[plan as keyof typeof limits] || limits.free;
  };

  const limits = getWhatsAppLimits();
  const currentUsage = {
    messagesThisMonth: 1247,
    templatesUsed: 8,
    chatFlowsActive: 2
  };

  const [campaigns] = useState<WhatsAppCampaign[]>([
    {
      id: '1',
      name: 'Welcome Series',
      description: 'Onboard new customers with WhatsApp messages',
      messages: [],
      audience: 'New Subscribers',
      status: 'active',
      totalSent: 1247,
      totalCost: 62.35,
      performance: {
        deliveryRate: 98.5,
        readRate: 89.2,
        replyRate: 23.4,
        clickRate: 12.8
      },
      created: '2024-01-15',
      lastActivity: '2 hours ago'
    },
    {
      id: '2',
      name: 'Order Updates',
      description: 'Automated order status notifications',
      messages: [],
      audience: 'Customers',
      status: 'active',
      totalSent: 892,
      totalCost: 44.60,
      performance: {
        deliveryRate: 99.1,
        readRate: 95.8,
        replyRate: 8.2,
        clickRate: 5.4
      },
      created: '2024-01-12',
      lastActivity: '1 hour ago'
    }
  ]);

  const [messages] = useState<WhatsAppMessage[]>([
    {
      id: '1',
      name: 'Welcome Message',
      type: 'template',
      templateType: 'marketing',
      status: 'approved',
      content: {
        text: 'Hi {{1}}, welcome to {{2}}! 🎉 We\'re excited to help you grow your business. Reply HELP for assistance or STOP to opt out.',
        header: {
          type: 'text',
          text: 'Welcome to RetentionPro!'
        },
        footer: 'RetentionPro - Customer Retention Platform',
        buttons: [
          { type: 'quick_reply', text: 'Get Started', payload: 'get_started' },
          { type: 'quick_reply', text: 'Learn More', payload: 'learn_more' },
          { type: 'url', text: 'Visit Dashboard', url: 'https://app.retentionpro.com' }
        ]
      },
      audience: 'New Subscribers',
      sent: 1247,
      delivered: 1228,
      read: 1095,
      replied: 287,
      cost: 62.35,
      created: '2024-01-15',
      lastSent: '2 hours ago',
      category: 'Welcome',
      language: 'en',
      approvalStatus: 'approved'
    },
    {
      id: '2',
      name: 'Order Confirmation',
      type: 'template',
      templateType: 'utility',
      status: 'approved',
      content: {
        text: 'Your order #{{1}} has been confirmed! 📦\n\nTotal: ${{2}}\nEstimated delivery: {{3}}\n\nTrack your order: {{4}}',
        header: {
          type: 'text',
          text: 'Order Confirmed'
        },
        buttons: [
          { type: 'url', text: 'Track Order', url: 'https://track.example.com/{{1}}' },
          { type: 'phone_number', text: 'Call Support', phone_number: '+1234567890' }
        ]
      },
      audience: 'Customers',
      sent: 892,
      delivered: 884,
      read: 847,
      replied: 73,
      cost: 44.60,
      created: '2024-01-12',
      lastSent: '1 hour ago',
      category: 'Transactional',
      language: 'en',
      approvalStatus: 'approved'
    }
  ]);

  const [chatFlows] = useState([
    {
      id: '1',
      name: 'Customer Support Flow',
      description: 'Automated customer support with FAQ responses',
      triggers: ['help', 'support', 'question'],
      steps: 5,
      activeUsers: 234,
      completionRate: 78.5,
      avgResponseTime: '2.3 minutes',
      status: 'active',
      created: '2024-01-10'
    },
    {
      id: '2',
      name: 'Product Recommendation Flow',
      description: 'Personalized product recommendations based on preferences',
      triggers: ['recommend', 'products', 'shop'],
      steps: 7,
      activeUsers: 156,
      completionRate: 65.2,
      avgResponseTime: '4.1 minutes',
      status: 'active',
      created: '2024-01-14'
    }
  ]);

  const messageTypes = [
    {
      type: 'text',
      name: 'Text Message',
      description: 'Simple text messages with emojis and formatting',
      cost: '$0.05 per message',
      icon: MessageCircle,
      color: 'blue',
      features: ['Rich text', 'Emojis', 'Personalization', 'Quick replies']
    },
    {
      type: 'media',
      name: 'Media Message',
      description: 'Images, videos, documents with captions',
      cost: '$0.08 per message',
      icon: Image,
      color: 'green',
      features: ['Images', 'Videos', 'Documents', 'Captions', 'Interactive buttons']
    },
    {
      type: 'interactive',
      name: 'Interactive Message',
      description: 'Buttons, lists, and quick reply options',
      cost: '$0.06 per message',
      icon: Target,
      color: 'purple',
      features: ['Action buttons', 'Quick replies', 'List messages', 'Call-to-action']
    },
    {
      type: 'template',
      name: 'Template Message',
      description: 'Pre-approved templates for marketing and notifications',
      cost: '$0.04 per message',
      icon: FileText,
      color: 'orange',
      features: ['Pre-approved', 'Marketing campaigns', 'Notifications', 'Lower cost']
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': case 'active': return 'bg-green-100 text-green-800';
      case 'pending_approval': return 'bg-yellow-100 text-yellow-800';
      case 'rejected': case 'paused': return 'bg-red-100 text-red-800';
      case 'draft': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'text': return <MessageCircle className="h-4 w-4" />;
      case 'media': return <Image className="h-4 w-4" />;
      case 'interactive': return <Target className="h-4 w-4" />;
      case 'template': return <FileText className="h-4 w-4" />;
      default: return <MessageCircle className="h-4 w-4" />;
    }
  };

  const createNewMessage = (type: string) => {
    setEditingMessage({
      id: '',
      name: '',
      type: type as any,
      status: 'draft',
      content: {},
      audience: '',
      sent: 0,
      delivered: 0,
      read: 0,
      replied: 0,
      cost: 0,
      created: new Date().toISOString().split('T')[0],
      category: 'Custom',
      language: 'en'
    });
    setShowTemplateBuilder(true);
  };

  const sendMessage = async (messageId: string) => {
    const message = messages.find(m => m.id === messageId);
    if (!message) return;

    // Track WhatsApp message send
    trackEvent('whatsapp_message_sent', {
      message_id: messageId,
      message_type: message.type,
      template_type: message.templateType,
      audience: message.audience,
      estimated_cost: message.cost
    });

    console.log('Sending WhatsApp message:', message);
  };

  const calculateUsagePercentage = (used: number, limit: number) => {
    if (limit === -1) return 0; // Unlimited
    return Math.min((used / limit) * 100, 100);
  };

  if (!isConnected) {
    return (
      <div className="text-center py-12">
        <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <MessageCircle className="h-8 w-8 text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">WhatsApp Business Not Connected</h2>
        <p className="text-gray-600 mb-6 max-w-md mx-auto">
          Connect your WhatsApp Business account to start sending marketing messages and building chat flows.
        </p>
        <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors">
          Connect WhatsApp Business
        </button>
      </div>
    );
  }

  if (showChatFlow) {
    return (
      <WhatsAppChatFlow
        onBack={() => setShowChatFlow(false)}
        onSave={(flowData) => {
          console.log('Chat flow saved:', flowData);
          setShowChatFlow(false);
        }}
      />
    );
  }

  if (showTemplateBuilder) {
    return (
      <WhatsAppTemplateBuilder
        message={editingMessage}
        onBack={() => {
          setShowTemplateBuilder(false);
          setEditingMessage(null);
        }}
        onSave={(messageData) => {
          console.log('WhatsApp message saved:', messageData);
          setShowTemplateBuilder(false);
          setEditingMessage(null);
        }}
      />
    );
  }

  return (
    <div>
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">WhatsApp Marketing</h1>
            <p className="mt-2 text-gray-600">Create and manage WhatsApp Business campaigns and chat flows</p>
          </div>
          <div className="flex space-x-2">
            {hasPermission('campaigns.create') && (
              <>
                <button
                  onClick={() => setShowChatFlow(true)}
                  className="flex items-center px-4 py-2 border border-green-300 text-green-700 rounded-lg hover:bg-green-50"
                >
                  <Bot className="h-4 w-4 mr-2" />
                  Create Chat Flow
                </button>
                <div className="relative group">
                  <button className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                    <Plus className="h-4 w-4 mr-2" />
                    Create Message
                  </button>
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 z-10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <div className="p-2">
                      {messageTypes.map((type) => (
                        <button
                          key={type.type}
                          onClick={() => createNewMessage(type.type)}
                          className="w-full flex items-center px-3 py-3 text-left hover:bg-gray-50 rounded-lg transition-colors"
                        >
                          <div className={`h-8 w-8 bg-${type.color}-100 rounded-lg flex items-center justify-center mr-3`}>
                            <type.icon className={`h-4 w-4 text-${type.color}-600`} />
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">{type.name}</div>
                            <div className="text-xs text-gray-500">{type.cost}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Usage Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-gray-600 font-medium">Messages This Month</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {currentUsage.messagesThisMonth.toLocaleString()}
              </p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-green-100">
              <MessageCircle className="h-6 w-6 text-green-600" />
            </div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-green-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${calculateUsagePercentage(currentUsage.messagesThisMonth, limits.messagesPerMonth)}%` }}
            />
          </div>
          <p className="text-xs text-gray-500 mt-2">
            {limits.messagesPerMonth === -1 ? 'Unlimited' : `${limits.messagesPerMonth - currentUsage.messagesThisMonth} remaining`}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Delivery Rate</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">98.7%</p>
              <p className="text-sm text-green-600 mt-1">+2.1% vs last month</p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-blue-100">
              <CheckCircle className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Read Rate</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">89.4%</p>
              <p className="text-sm text-green-600 mt-1">+5.2% vs last month</p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-purple-100">
              <Eye className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Total Cost</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">$127.45</p>
              <p className="text-sm text-blue-600 mt-1">This month</p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-orange-100">
              <CreditCard className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-6">
        <div className="flex border-b border-gray-200">
          {[
            { id: 'campaigns', label: 'Campaigns', icon: Target },
            { id: 'messages', label: 'Messages & Templates', icon: MessageCircle },
            { id: 'chatflows', label: 'Chat Flows', icon: Bot },
            { id: 'analytics', label: 'Analytics', icon: BarChart3 }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-green-500 text-green-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <tab.icon className="h-4 w-4 mr-2" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Campaigns Tab */}
      {activeTab === 'campaigns' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">WhatsApp Campaigns</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Campaign
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Messages Sent
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Performance
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Cost
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {campaigns.map((campaign) => (
                    <tr key={campaign.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{campaign.name}</div>
                          <div className="text-sm text-gray-500">{campaign.description}</div>
                          <div className="text-xs text-gray-400">Audience: {campaign.audience}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(campaign.status)}`}>
                          {campaign.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {campaign.totalSent.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          <div>📱 {campaign.performance.deliveryRate}% delivered</div>
                          <div>👁️ {campaign.performance.readRate}% read</div>
                          <div>💬 {campaign.performance.replyRate}% replied</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        ${campaign.totalCost.toFixed(2)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex space-x-2">
                          <button className="text-blue-600 hover:text-blue-900">
                            <Eye className="h-4 w-4" />
                          </button>
                          <button className="text-green-600 hover:text-green-900">
                            <Edit className="h-4 w-4" />
                          </button>
                          <button className="text-gray-600 hover:text-gray-900">
                            {campaign.status === 'active' ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Messages & Templates Tab */}
      {activeTab === 'messages' && (
        <div className="space-y-6">
          {/* Message Types Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {messageTypes.map((type) => (
              <div key={type.type} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className={`h-12 w-12 bg-${type.color}-100 rounded-xl flex items-center justify-center mb-4`}>
                  <type.icon className={`h-6 w-6 text-${type.color}-600`} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{type.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{type.description}</p>
                <div className="text-sm font-medium text-green-600 mb-4">{type.cost}</div>
                <ul className="text-xs text-gray-500 space-y-1 mb-4">
                  {type.features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <CheckCircle className="h-3 w-3 text-green-500 mr-1" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => createNewMessage(type.type)}
                  className={`w-full bg-${type.color}-600 text-white py-2 px-4 rounded-lg hover:bg-${type.color}-700 transition-colors text-sm`}
                >
                  Create {type.name}
                </button>
              </div>
            ))}
          </div>

          {/* Messages Table */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">WhatsApp Messages & Templates</h3>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-500">
                    {currentUsage.templatesUsed}/{limits.templatesLimit === -1 ? '∞' : limits.templatesLimit} templates used
                  </span>
                </div>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Message
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Type & Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Performance
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Cost
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {messages.map((message) => (
                    <tr key={message.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="h-10 w-10 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                            {getTypeIcon(message.type)}
                          </div>
                          <div>
                            <div className="text-sm font-medium text-gray-900">{message.name}</div>
                            <div className="text-sm text-gray-500">{message.category} • {message.language}</div>
                            <div className="text-xs text-gray-400">Audience: {message.audience}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded capitalize">
                              {message.type}
                            </span>
                            {message.templateType && (
                              <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded capitalize">
                                {message.templateType}
                              </span>
                            )}
                          </div>
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(message.status)}`}>
                            {message.status.replace('_', ' ')}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          <div>📤 {message.sent.toLocaleString()} sent</div>
                          <div>📱 {message.delivered.toLocaleString()} delivered ({message.sent > 0 ? Math.round((message.delivered / message.sent) * 100) : 0}%)</div>
                          <div>👁️ {message.read.toLocaleString()} read ({message.sent > 0 ? Math.round((message.read / message.sent) * 100) : 0}%)</div>
                          <div>💬 {message.replied.toLocaleString()} replied ({message.sent > 0 ? Math.round((message.replied / message.sent) * 100) : 0}%)</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        ${message.cost.toFixed(2)}
                        <div className="text-xs text-gray-500">
                          ${(message.cost / Math.max(message.sent, 1)).toFixed(4)} per msg
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex space-x-2">
                          <button
                            onClick={() => {
                              setEditingMessage(message);
                              setShowTemplateBuilder(true);
                            }}
                            className="text-blue-600 hover:text-blue-900"
                            title="Edit Message"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => sendMessage(message.id)}
                            disabled={message.status !== 'approved' && message.status !== 'active'}
                            className="text-green-600 hover:text-green-900 disabled:text-gray-400"
                            title="Send Message"
                          >
                            <Send className="h-4 w-4" />
                          </button>
                          <button className="text-purple-600 hover:text-purple-900" title="Duplicate">
                            <Target className="h-4 w-4" />
                          </button>
                          <button className="text-red-600 hover:text-red-900" title="Delete">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Chat Flows Tab */}
      {activeTab === 'chatflows' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Automated Chat Flows</h3>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-500">
                  {currentUsage.chatFlowsActive}/{limits.chatFlowsLimit === -1 ? '∞' : limits.chatFlowsLimit} flows active
                </span>
                <button
                  onClick={() => setShowChatFlow(true)}
                  className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Create Chat Flow
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {chatFlows.map((flow) => (
                <div key={flow.id} className="border border-gray-200 rounded-lg p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">{flow.name}</h4>
                      <p className="text-gray-600 text-sm">{flow.description}</p>
                    </div>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(flow.status)}`}>
                      {flow.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900">{flow.activeUsers}</div>
                      <div className="text-xs text-gray-500">Active Users</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900">{flow.completionRate}%</div>
                      <div className="text-xs text-gray-500">Completion Rate</div>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm text-gray-600 mb-4">
                    <div className="flex justify-between">
                      <span>Steps:</span>
                      <span>{flow.steps}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Avg Response Time:</span>
                      <span>{flow.avgResponseTime}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Triggers:</span>
                      <span>{flow.triggers.join(', ')}</span>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <button
                      onClick={() => setShowChatFlow(true)}
                      className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-sm"
                    >
                      Edit Flow
                    </button>
                    <button className="px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                      <BarChart3 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Analytics Tab */}
      {activeTab === 'analytics' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Message Performance</h3>
              <div className="space-y-4">
                {[
                  { label: 'Delivery Rate', value: '98.7%', color: 'green' },
                  { label: 'Read Rate', value: '89.4%', color: 'blue' },
                  { label: 'Reply Rate', value: '18.6%', color: 'purple' },
                  { label: 'Click Rate', value: '9.2%', color: 'orange' }
                ].map((metric) => (
                  <div key={metric.label} className="flex justify-between items-center">
                    <span className="text-gray-600">{metric.label}</span>
                    <span className={`font-semibold text-${metric.color}-600`}>{metric.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Cost Analysis</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">This Month</span>
                  <span className="font-semibold text-gray-900">$127.45</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Avg. Cost per Message</span>
                  <span className="font-semibold text-gray-900">$0.058</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Cost per Conversion</span>
                  <span className="font-semibold text-green-600">$2.34</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">ROI</span>
                  <span className="font-semibold text-green-600">340%</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Template Status</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Approved</span>
                  <span className="font-semibold text-green-600">
                    {messages.filter(m => m.status === 'approved').length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Pending Approval</span>
                  <span className="font-semibold text-yellow-600">
                    {messages.filter(m => m.status === 'pending_approval').length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Draft</span>
                  <span className="font-semibold text-gray-600">
                    {messages.filter(m => m.status === 'draft').length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Rejected</span>
                  <span className="font-semibold text-red-600">
                    {messages.filter(m => m.status === 'rejected').length}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Performance Chart Placeholder */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">WhatsApp Performance Trends</h3>
            <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
              <div className="text-center text-gray-500">
                <BarChart3 className="h-12 w-12 mx-auto mb-2" />
                <p>Performance charts coming soon</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Usage Limits Warning */}
      {limits.messagesPerMonth !== -1 && currentUsage.messagesThisMonth > limits.messagesPerMonth * 0.8 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
          <div className="flex items-center space-x-2">
            <AlertCircle className="h-5 w-5 text-yellow-600" />
            <div>
              <p className="text-yellow-800 font-medium">Approaching WhatsApp Message Limit</p>
              <p className="text-yellow-700 text-sm">
                You've used {currentUsage.messagesThisMonth} of {limits.messagesPerMonth} messages this month. 
                Consider upgrading your plan to send more messages.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WhatsAppMarketing;