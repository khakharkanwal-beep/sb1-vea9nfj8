import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  Mail, MessageSquare, Bell, Phone, TrendingUp, Users, Target, Zap, 
  Plus, BarChart3, Workflow, FileText, GitBranch, List, UserCheck, 
  Plug, Calendar, Clock, Star, CheckCircle, ArrowRight, Eye, Send,
  Bot, Settings, CreditCard, Crown, Gift, Shield
} from 'lucide-react';

const UserOverview = () => {
  const { user, hasPermission } = useAuth();
  
  const stats = [
    { name: 'Total Contacts', value: '12,847', change: '+12%', icon: Users, color: 'blue', description: 'Active contacts in database' },
    { name: 'Active Campaigns', value: '24', change: '+8%', icon: Mail, color: 'green', description: 'Running campaigns across all channels' },
    { name: 'Open Rate', value: '24.8%', change: '+3%', icon: TrendingUp, color: 'purple', description: 'Average open rate this month' },
    { name: 'Conversions', value: '1,234', change: '+18%', icon: Target, color: 'orange', description: 'Total conversions this month' },
  ];

  const recentCampaigns = [
    { 
      name: 'Welcome Series', 
      type: 'Email', 
      status: 'Active', 
      sent: 1250, 
      opens: 312, 
      clicks: 89,
      revenue: 2890.50,
      performance: 'High'
    },
    { 
      name: 'Flash Sale Alert', 
      type: 'SMS', 
      status: 'Completed', 
      sent: 890, 
      opens: 445, 
      clicks: 156,
      revenue: 8945.00,
      performance: 'Excellent'
    },
    { 
      name: 'Product Launch', 
      type: 'Push', 
      status: 'Active', 
      sent: 2100, 
      opens: 630, 
      clicks: 189,
      revenue: 4567.80,
      performance: 'Good'
    },
    { 
      name: 'Re-engagement', 
      type: 'WhatsApp', 
      status: 'Scheduled', 
      sent: 0, 
      opens: 0, 
      clicks: 0,
      revenue: 0,
      performance: 'Pending'
    },
  ];

  const quickActions = [
    { 
      name: 'Create Campaign', 
      description: 'Start a new multi-channel campaign',
      icon: Mail, 
      color: 'blue',
      href: '/dashboard/campaigns',
      permission: 'campaigns.create',
      gradient: 'from-blue-500 to-blue-600'
    },
    { 
      name: 'Import Contacts', 
      description: 'Add new contacts to your database',
      icon: Users, 
      color: 'green',
      href: '/dashboard/contacts',
      permission: 'contacts.create',
      gradient: 'from-green-500 to-green-600'
    },
    { 
      name: 'Build Automation', 
      description: 'Create automated workflows',
      icon: Workflow, 
      color: 'purple',
      href: '/dashboard/automation',
      permission: 'automation.create',
      gradient: 'from-purple-500 to-purple-600'
    },
    { 
      name: 'Create Template', 
      description: 'Design reusable templates',
      icon: FileText, 
      color: 'orange',
      href: '/dashboard/templates',
      permission: 'templates.create',
      gradient: 'from-orange-500 to-orange-600'
    },
    { 
      name: 'Build Sequence', 
      description: 'Create automated message sequences',
      icon: GitBranch, 
      color: 'indigo',
      href: '/dashboard/sequences',
      permission: 'sequences.create',
      gradient: 'from-indigo-500 to-indigo-600'
    },
    { 
      name: 'Manage Lists', 
      description: 'Organize your contact lists',
      icon: List, 
      color: 'pink',
      href: '/dashboard/lists',
      permission: 'lists.create',
      gradient: 'from-pink-500 to-pink-600'
    },
    { 
      name: 'Track Leads', 
      description: 'Manage and score your leads',
      icon: UserCheck, 
      color: 'yellow',
      href: '/dashboard/leads',
      permission: 'leads.view',
      gradient: 'from-yellow-500 to-yellow-600'
    },
    { 
      name: 'Setup Integrations', 
      description: 'Connect your favorite tools',
      icon: Plug, 
      color: 'gray',
      href: '/dashboard/integrations',
      permission: 'integrations.view',
      gradient: 'from-gray-500 to-gray-600'
    }
  ].filter(action => hasPermission(action.permission));

  const channelStats = [
    { name: 'Email', sent: 12450, delivered: 12201, opened: 3050, clicked: 915, icon: Mail, color: 'blue' },
    { name: 'SMS', sent: 8900, delivered: 8834, opened: 4450, clicked: 1560, icon: MessageSquare, color: 'green' },
    { name: 'Push', sent: 21000, delivered: 19920, opened: 6300, clicked: 1890, icon: Bell, color: 'purple' },
    { name: 'WhatsApp', sent: 4500, delivered: 4320, opened: 2160, clicked: 648, icon: Phone, color: 'orange' },
  ];

  const getPerformanceColor = (performance: string) => {
    switch (performance) {
      case 'Excellent': return 'text-green-600 bg-green-100';
      case 'High': return 'text-blue-600 bg-blue-100';
      case 'Good': return 'text-purple-600 bg-purple-100';
      case 'Pending': return 'text-gray-600 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div>
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
            <p className="mt-2 text-gray-600">
              Welcome back, {user?.firstName || user?.name}! Here's your marketing performance at a glance.
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <button className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
              <Calendar className="h-4 w-4 mr-2" />
              Last 30 Days
            </button>
            <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              <Eye className="h-4 w-4 mr-2" />
              View Reports
            </button>
          </div>
        </div>
      </div>

      {/* User Plan Info */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white mb-8">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-2 mb-2">
              {user?.subscription?.plan === 'enterprise' && <Crown className="h-5 w-5" />}
              {user?.subscription?.plan === 'professional' && <Star className="h-5 w-5" />}
              {user?.subscription?.plan === 'starter' && <Zap className="h-5 w-5" />}
              {user?.subscription?.plan === 'free' && <Gift className="h-5 w-5" />}
              <h3 className="text-lg font-semibold">
                {user?.role !== 'user' ? (
                  <span className="capitalize">{user?.role.replace('_', ' ')} Access</span>
                ) : (
                  <span>{user?.subscription?.plan?.charAt(0).toUpperCase()}{user?.subscription?.plan?.slice(1)} Plan</span>
                )}
              </h3>
            </div>
            {user?.teamRole ? (
              <div className="text-blue-100 text-sm space-y-1">
                <p>Department: <span className="capitalize">{user.teamRole.department}</span></p>
                <p>Level: <span className="capitalize">{user.teamRole.level}</span></p>
                <p>Permissions: {user.permissions?.length || 0} granted</p>
              </div>
            ) : (
              <div className="text-blue-100 text-sm space-y-1">
                <p>AI Generations: {user?.subscription?.aiGenerations || 0} / {user?.subscription?.maxAiGenerations === -1 ? 'Unlimited' : user?.subscription?.maxAiGenerations || 0}</p>
                <p>Max Contacts: {user?.subscription?.maxUsers === -1 ? 'Unlimited' : (user?.subscription?.maxUsers || 0).toLocaleString()}</p>
              </div>
            )}
          </div>
          <div className="text-right">
            {user?.role === 'user' ? (
              <div className="space-y-2">
                {hasPermission('campaigns.create') && (
                  <a href="/dashboard/campaigns" className="block w-full bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                    <Mail className="h-4 w-4 inline mr-2" />
                    Create Campaign
                  </a>
                )}
                {hasPermission('automation.create') && (
                  <Link to="/dashboard/automation" className="block w-full bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                    <Workflow className="h-4 w-4 inline mr-2" />
                    Build Automation
                  </Link>
                )}
                {hasPermission('contacts.create') && (
                  <a href="/dashboard/contacts" className="block w-full bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                    <Users className="h-4 w-4 inline mr-2" />
                    Import Contacts
                  </a>
                )}
              </div>
            ) : (
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <Shield className="h-5 w-5" />
                  <p className="text-lg font-bold">Team Member</p>
                </div>
                <p className="text-sm text-blue-100">Role-based access enabled</p>
                {user?.teamRole?.canInviteUsers && (
                  <button className="mt-2 w-full bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                    Invite Team Member
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 font-medium">{stat.name}</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</p>
                <p className={`text-sm mt-1 flex items-center ${
                  stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stat.change.startsWith('+') ? '↗' : '↘'} {stat.change} from last month
                </p>
              </div>
              <div className={`h-12 w-12 rounded-lg flex items-center justify-center bg-${stat.color}-100`}>
                <stat.icon className={`h-6 w-6 text-${stat.color}-600`} />
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100">
              <p className="text-xs text-gray-500">{stat.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Recent Campaigns */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Recent Campaigns</h3>
              <Link to="/dashboard/campaigns" className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center">
                View All
                <ArrowRight className="h-4 w-4 ml-1" />
              </Link>
            </div>
            <div className="space-y-4">
              {recentCampaigns.map((campaign, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center space-x-4">
                    <div className={`h-12 w-12 rounded-lg flex items-center justify-center ${
                      campaign.type === 'Email' ? 'bg-blue-100' :
                      campaign.type === 'SMS' ? 'bg-green-100' :
                      campaign.type === 'Push' ? 'bg-purple-100' : 'bg-orange-100'
                    }`}>
                      {campaign.type === 'Email' && <Mail className="h-6 w-6 text-blue-600" />}
                      {campaign.type === 'SMS' && <MessageSquare className="h-6 w-6 text-green-600" />}
                      {campaign.type === 'Push' && <Bell className="h-6 w-6 text-purple-600" />}
                      {campaign.type === 'WhatsApp' && <Phone className="h-6 w-6 text-orange-600" />}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{campaign.name}</p>
                      <p className="text-sm text-gray-500">{campaign.type} Campaign</p>
                      <div className="flex items-center space-x-4 mt-1">
                        <span className="text-xs text-gray-500">{campaign.sent.toLocaleString()} sent</span>
                        <span className="text-xs text-gray-500">{campaign.opens} opens</span>
                        <span className="text-xs text-gray-500">{campaign.clicks} clicks</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        campaign.status === 'Active' ? 'bg-green-100 text-green-800' :
                        campaign.status === 'Completed' ? 'bg-blue-100 text-blue-800' :
                        campaign.status === 'Scheduled' ? 'bg-purple-100 text-purple-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {campaign.status}
                      </span>
                      <span className={`px-2 py-1 text-xs rounded-full ${getPerformanceColor(campaign.performance)}`}>
                        {campaign.performance}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-gray-900">${campaign.revenue.toLocaleString()}</p>
                    <p className="text-xs text-gray-500">Revenue</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions & Performance */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Channel Performance</h3>
            <div className="space-y-4">
              {channelStats.map((channel) => (
                <div key={channel.name} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className={`h-6 w-6 rounded flex items-center justify-center bg-${channel.color}-100`}>
                        <channel.icon className={`h-3 w-3 text-${channel.color}-600`} />
                      </div>
                      <span className="text-sm font-medium text-gray-900">{channel.name}</span>
                    </div>
                    <span className="text-sm text-gray-500">
                      {Math.round((channel.opened / channel.sent) * 100)}% open
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div 
                      className={`bg-${channel.color}-600 h-1.5 rounded-full transition-all duration-500`}
                      style={{ width: `${(channel.opened / channel.sent) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Quick Actions</h3>
              <Zap className="h-6 w-6" />
            </div>
            <div className="space-y-3">
              <Link to="/dashboard/campaigns" className="block w-full bg-white/20 hover:bg-white/30 text-white px-4 py-3 rounded-lg text-sm font-medium transition-colors flex items-center">
                <Mail className="h-4 w-4 mr-3" />
                <div className="text-left">
                  <div>✉️ Create Campaign</div>
                  <div className="text-xs opacity-80">Multi-channel marketing</div>
                </div>
              </Link>
              <a href="/dashboard/automation" className="block w-full bg-white/20 hover:bg-white/30 text-white px-4 py-3 rounded-lg text-sm font-medium transition-colors flex items-center">
                <Workflow className="h-4 w-4 mr-3" />
                <div className="text-left">
                  <div>🔄 Build Automation</div>
                  <div className="text-xs opacity-80">Drag & drop workflows</div>
                </div>
              </a>
              <Link to="/dashboard/contacts" className="block w-full bg-white/20 hover:bg-white/30 text-white px-4 py-3 rounded-lg text-sm font-medium transition-colors flex items-center">
                <Users className="h-4 w-4 mr-3" />
                <div className="text-left">
                  <div>👥 Import Contacts</div>
                  <div className="text-xs opacity-80">Grow your audience</div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickActions.map((action) => (
          <Link
            key={action.name}
            to={action.href}
            className="group bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-lg hover:border-blue-200 transition-all"
          >
            <div className={`h-12 w-12 rounded-lg flex items-center justify-center bg-gradient-to-r ${action.gradient} mb-4 group-hover:scale-110 transition-transform`}>
              <action.icon className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{action.name}</h3>
            <p className="text-gray-600 text-sm">{action.description}</p>
            <div className="mt-4 flex items-center text-blue-600 text-sm font-medium">
              Get Started
              <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default UserOverview;