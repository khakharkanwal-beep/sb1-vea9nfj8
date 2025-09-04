import React, { useState } from 'react';
import { Mail, MessageSquare, Bell, Phone, Plus, Play, Pause, Edit, Trash2, Eye, ArrowLeft, Send, Calendar, Users, Target, BarChart3, Filter, Search, Copy, Star, Settings, Zap, Bot, CheckCircle, AlertCircle } from 'lucide-react';
import { useIntegrations } from '../../context/IntegrationContext';
import { useAuth } from '../../context/AuthContext';
import CampaignBuilder from './campaigns/CampaignBuilder';

const UserCampaigns = () => {
  const { trackEvent } = useIntegrations();
  const { user, hasPermission } = useAuth();
  const [showBuilder, setShowBuilder] = useState(false);
  const [builderType, setBuilderType] = useState<'email' | 'sms' | 'push' | 'whatsapp'>('email');
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const [campaigns] = useState([
    {
      id: 1,
      name: 'Welcome Email Series',
      type: 'Email',
      status: 'Active',
      recipients: 1250,
      sent: 1250,
      delivered: 1235,
      opened: 312,
      clicked: 89,
      conversions: 23,
      revenue: 2890.50,
      created: '2024-01-15',
      lastSent: '2 hours ago',
      description: 'Automated welcome series for new subscribers',
      schedule: 'Immediate',
      tags: ['welcome', 'onboarding'],
      openRate: 25.0,
      clickRate: 7.1,
      conversionRate: 1.8
    },
    {
      id: 2,
      name: 'Flash Sale Alert',
      type: 'SMS',
      status: 'Completed',
      recipients: 890,
      sent: 890,
      delivered: 883,
      opened: 445,
      clicked: 156,
      conversions: 67,
      revenue: 8945.00,
      created: '2024-01-14',
      lastSent: '1 day ago',
      description: '24-hour flash sale promotion',
      schedule: 'Scheduled',
      tags: ['promotion', 'sale'],
      openRate: 50.0,
      clickRate: 17.5,
      conversionRate: 7.5
    },
    {
      id: 3,
      name: 'Product Launch Push',
      type: 'Push',
      status: 'Active',
      recipients: 2100,
      sent: 2100,
      delivered: 1992,
      opened: 630,
      clicked: 189,
      conversions: 45,
      revenue: 4567.80,
      created: '2024-01-13',
      lastSent: '3 hours ago',
      description: 'New product announcement push notification',
      schedule: 'Recurring',
      tags: ['product', 'launch'],
      openRate: 31.6,
      clickRate: 9.5,
      conversionRate: 2.1
    },
    {
      id: 4,
      name: 'Re-engagement WhatsApp',
      type: 'WhatsApp',
      status: 'Draft',
      recipients: 450,
      sent: 0,
      delivered: 0,
      opened: 0,
      clicked: 0,
      conversions: 0,
      revenue: 0,
      created: '2024-01-12',
      lastSent: 'Never',
      description: 'Win-back campaign for inactive users',
      schedule: 'Draft',
      tags: ['re-engagement', 'winback'],
      openRate: 0,
      clickRate: 0,
      conversionRate: 0
    },
    {
      id: 5,
      name: 'Newsletter Weekly',
      type: 'Email',
      status: 'Scheduled',
      recipients: 3450,
      sent: 0,
      delivered: 0,
      opened: 0,
      clicked: 0,
      conversions: 0,
      revenue: 0,
      created: '2024-01-16',
      lastSent: 'Scheduled for tomorrow',
      description: 'Weekly newsletter with industry insights',
      schedule: 'Weekly',
      tags: ['newsletter', 'content'],
      openRate: 0,
      clickRate: 0,
      conversionRate: 0
    },
    {
      id: 6,
      name: 'Abandoned Cart Recovery',
      type: 'SMS',
      status: 'Active',
      recipients: 234,
      sent: 234,
      delivered: 230,
      opened: 189,
      clicked: 78,
      conversions: 34,
      revenue: 3456.90,
      created: '2024-01-11',
      lastSent: '1 hour ago',
      description: 'Recover abandoned shopping carts',
      schedule: 'Triggered',
      tags: ['ecommerce', 'recovery'],
      openRate: 82.2,
      clickRate: 33.9,
      conversionRate: 14.8
    }
  ]);

  const campaignTypes = [
    {
      type: 'email',
      name: 'Email Campaign',
      description: 'Rich HTML emails with advanced design tools',
      icon: Mail,
      color: 'blue',
      features: ['Drag & drop builder', 'HTML editor', 'A/B testing', 'Personalization', 'Templates', 'Analytics']
    },
    {
      type: 'sms',
      name: 'SMS Campaign',
      description: 'Text messages with high open rates',
      icon: MessageSquare,
      color: 'green',
      features: ['160 char optimization', 'Link shortening', 'Delivery tracking', 'Opt-out management', 'Personalization']
    },
    {
      type: 'push',
      name: 'Push Notification',
      description: 'Mobile and web push notifications',
      icon: Bell,
      color: 'purple',
      features: ['Rich media', 'Action buttons', 'Deep linking', 'Scheduling', 'Segmentation', 'A/B testing']
    },
    {
      type: 'whatsapp',
      name: 'WhatsApp Message',
      description: 'WhatsApp Business messages and templates',
      icon: Phone,
      color: 'green',
      features: ['Template messages', 'Interactive buttons', 'Media support', 'Chat flows', 'Business API']
    }
  ];

  const filteredCampaigns = campaigns.filter(campaign => {
    const matchesSearch = campaign.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         campaign.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTab = activeTab === 'all' || campaign.type.toLowerCase() === activeTab;
    const matchesStatus = filterStatus === 'all' || campaign.status.toLowerCase() === filterStatus;
    return matchesSearch && matchesTab && matchesStatus;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Email': return <Mail className="h-5 w-5 text-blue-600" />;
      case 'SMS': return <MessageSquare className="h-5 w-5 text-green-600" />;
      case 'Push': return <Bell className="h-5 w-5 text-purple-600" />;
      case 'WhatsApp': return <Phone className="h-5 w-5 text-green-600" />;
      default: return <Mail className="h-5 w-5 text-gray-600" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Email': return 'bg-blue-100';
      case 'SMS': return 'bg-green-100';
      case 'Push': return 'bg-purple-100';
      case 'WhatsApp': return 'bg-green-100';
      default: return 'bg-gray-100';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Completed': return 'bg-blue-100 text-blue-800';
      case 'Scheduled': return 'bg-purple-100 text-purple-800';
      case 'Paused': return 'bg-yellow-100 text-yellow-800';
      case 'Draft': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleCreateCampaign = (type: 'email' | 'sms' | 'push' | 'whatsapp') => {
    setBuilderType(type);
    setShowBuilder(true);
    
    // Track campaign creation start
    trackEvent('campaign_creation_started', {
      campaign_type: type,
      user_id: user?.id,
      timestamp: new Date().toISOString()
    });
  };

  const handleSaveCampaign = (campaignData: any) => {
    console.log('Saving campaign:', campaignData);
    
    // Track campaign creation event
    trackEvent('campaign_created', {
      campaign_type: builderType,
      campaign_name: campaignData.name,
      status: campaignData.status,
      user_id: user?.id
    });
    
    setShowBuilder(false);
  };

  const duplicateCampaign = (campaign: any) => {
    console.log('Duplicating campaign:', campaign);
    trackEvent('campaign_duplicated', {
      original_campaign_id: campaign.id,
      campaign_type: campaign.type.toLowerCase()
    });
  };

  const toggleCampaignStatus = (campaignId: number) => {
    const campaign = campaigns.find(c => c.id === campaignId);
    if (campaign) {
      const newStatus = campaign.status === 'Active' ? 'Paused' : 'Active';
      console.log(`Changing campaign ${campaignId} status to ${newStatus}`);
      trackEvent('campaign_status_changed', {
        campaign_id: campaignId,
        old_status: campaign.status,
        new_status: newStatus
      });
    }
  };

  if (showBuilder) {
    return (
      <CampaignBuilder
        campaignType={builderType}
        onBack={() => setShowBuilder(false)}
        onSave={handleSaveCampaign}
      />
    );
  }

  return (
    <div>
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Multi-Channel Campaigns</h1>
            <p className="mt-2 text-gray-600">Create and manage campaigns across email, SMS, push notifications, and WhatsApp</p>
          </div>
          <div className="relative group">
            {hasPermission('campaigns.create') && (
              <>
                <button className="flex items-center px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all duration-200">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Campaign
                </button>
                
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-200 z-10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="p-4">
                    <h3 className="text-sm font-medium text-gray-900 mb-3">Choose Campaign Type</h3>
                    <div className="space-y-2">
                      {campaignTypes.map((type) => (
                        <button
                          key={type.type}
                          onClick={() => handleCreateCampaign(type.type as 'email' | 'sms' | 'push' | 'whatsapp')}
                          className="w-full flex items-start px-3 py-3 text-left hover:bg-gray-50 rounded-lg transition-colors border border-gray-100"
                        >
                          <div className={`h-10 w-10 bg-${type.color}-100 rounded-lg flex items-center justify-center mr-3 flex-shrink-0`}>
                            <type.icon className={`h-5 w-5 text-${type.color}-600`} />
                          </div>
                          <div className="flex-1">
                            <div className="font-medium text-gray-900">{type.name}</div>
                            <div className="text-xs text-gray-500 mb-2">{type.description}</div>
                            <div className="flex flex-wrap gap-1">
                              {type.features.slice(0, 3).map((feature, index) => (
                                <span key={index} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                                  {feature}
                                </span>
                              ))}
                              {type.features.length > 3 && (
                                <span className="text-xs text-gray-500">+{type.features.length - 3} more</span>
                              )}
                            </div>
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

      {/* Campaign Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Total Campaigns</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{campaigns.length}</p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-blue-100">
              <Mail className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Active Campaigns</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {campaigns.filter(c => c.status === 'Active').length}
              </p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-green-100">
              <Play className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Total Sent</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {campaigns.reduce((sum, c) => sum + c.sent, 0).toLocaleString()}
              </p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-purple-100">
              <Send className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Avg. Open Rate</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {campaigns.length > 0 
                  ? Math.round((campaigns.reduce((sum, c) => sum + c.openRate, 0) / campaigns.length))
                  : 0}%
              </p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-orange-100">
              <Eye className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Total Revenue</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                ${campaigns.reduce((sum, c) => sum + c.revenue, 0).toLocaleString()}
              </p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-green-100">
              <Target className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Campaign Type Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-6">
        <div className="flex border-b border-gray-200">
          {[
            { id: 'all', label: 'All Campaigns', icon: BarChart3 },
            { id: 'email', label: 'Email', icon: Mail },
            { id: 'sms', label: 'SMS', icon: MessageSquare },
            { id: 'push', label: 'Push', icon: Bell },
            { id: 'whatsapp', label: 'WhatsApp', icon: Phone }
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
              <span className="ml-2 bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
                {tab.id === 'all' ? campaigns.length : campaigns.filter(c => c.type.toLowerCase() === tab.id).length}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="h-5 w-5 text-gray-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder="Search campaigns..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
          
          <div className="flex gap-2">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="completed">Completed</option>
              <option value="scheduled">Scheduled</option>
              <option value="draft">Draft</option>
              <option value="paused">Paused</option>
            </select>
            
            <button className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <Filter className="h-4 w-4 mr-2" />
              More Filters
            </button>
          </div>
        </div>
      </div>

      {/* Campaigns Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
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
                  Recipients
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Performance
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Revenue
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Activity
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredCampaigns.map((campaign) => (
                <tr key={campaign.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${getTypeColor(campaign.type)}`}>
                        {getTypeIcon(campaign.type)}
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{campaign.name}</div>
                        <div className="text-sm text-gray-500">{campaign.description}</div>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {campaign.tags.map((tag, index) => (
                            <span key={index} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(campaign.status)}`}>
                      {campaign.status}
                    </span>
                    <div className="text-xs text-gray-500 mt-1">{campaign.schedule}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div className="font-medium">{campaign.recipients.toLocaleString()}</div>
                    <div className="text-xs text-gray-500">
                      {campaign.sent > 0 ? `${campaign.sent.toLocaleString()} sent` : 'Not sent'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      <div className="flex items-center space-x-4">
                        <div className="text-center">
                          <div className="font-medium">{campaign.openRate}%</div>
                          <div className="text-xs text-gray-500">Open</div>
                        </div>
                        <div className="text-center">
                          <div className="font-medium">{campaign.clickRate}%</div>
                          <div className="text-xs text-gray-500">Click</div>
                        </div>
                        <div className="text-center">
                          <div className="font-medium">{campaign.conversionRate}%</div>
                          <div className="text-xs text-gray-500">Convert</div>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      ${campaign.revenue.toLocaleString()}
                    </div>
                    <div className="text-xs text-gray-500">
                      {campaign.conversions} conversions
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {campaign.lastSent}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => {
                          setBuilderType(campaign.type.toLowerCase() as 'email' | 'sms' | 'push' | 'whatsapp');
                          setShowBuilder(true);
                        }}
                        className="text-blue-600 hover:text-blue-900"
                        title="Edit Campaign"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => duplicateCampaign(campaign)}
                        className="text-purple-600 hover:text-purple-900"
                        title="Duplicate Campaign"
                      >
                        <Copy className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => toggleCampaignStatus(campaign.id)}
                        className={campaign.status === 'Active' ? 'text-yellow-600 hover:text-yellow-900' : 'text-green-600 hover:text-green-900'}
                        title={campaign.status === 'Active' ? 'Pause Campaign' : 'Activate Campaign'}
                      >
                        {campaign.status === 'Active' ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                      </button>
                      <button className="text-gray-600 hover:text-gray-900" title="View Analytics">
                        <BarChart3 className="h-4 w-4" />
                      </button>
                      <button className="text-red-600 hover:text-red-900" title="Delete Campaign">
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

      {/* Campaign Performance Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Channel Performance</h3>
          <div className="space-y-6">
            {[
              { channel: 'Email', campaigns: campaigns.filter(c => c.type === 'Email').length, avgOpen: 24.8, avgClick: 7.2, color: 'blue', icon: Mail },
              { channel: 'SMS', campaigns: campaigns.filter(c => c.type === 'SMS').length, avgOpen: 89.5, avgClick: 32.1, color: 'green', icon: MessageSquare },
              { channel: 'Push', campaigns: campaigns.filter(c => c.type === 'Push').length, avgOpen: 31.6, avgClick: 9.5, color: 'purple', icon: Bell },
              { channel: 'WhatsApp', campaigns: campaigns.filter(c => c.type === 'WhatsApp').length, avgOpen: 95.2, avgClick: 45.8, color: 'green', icon: Phone }
            ].map((channel) => (
              <div key={channel.channel} className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`h-8 w-8 rounded-lg flex items-center justify-center bg-${channel.color}-100`}>
                      <channel.icon className={`h-4 w-4 text-${channel.color}-600`} />
                    </div>
                    <span className="font-medium text-gray-900">{channel.channel}</span>
                  </div>
                  <div className="text-sm text-gray-500">
                    {channel.campaigns} campaigns
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500">Avg Open Rate</p>
                    <p className="font-medium text-gray-900">{channel.avgOpen}%</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Avg Click Rate</p>
                    <p className="font-medium text-gray-900">{channel.avgClick}%</p>
                  </div>
                </div>
                
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`bg-${channel.color}-600 h-2 rounded-full transition-all duration-500`}
                    style={{ width: `${channel.avgOpen}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Recent Campaign Activity</h3>
          <div className="space-y-4">
            {campaigns.slice(0, 5).map((campaign) => (
              <div key={campaign.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${getTypeColor(campaign.type)}`}>
                    {getTypeIcon(campaign.type)}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{campaign.name}</p>
                    <p className="text-sm text-gray-500">{campaign.type} • {campaign.lastSent}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">{campaign.sent.toLocaleString()} sent</p>
                    <p className="text-sm text-gray-500">{campaign.opened} opens</p>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(campaign.status)}`}>
                    {campaign.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserCampaigns;