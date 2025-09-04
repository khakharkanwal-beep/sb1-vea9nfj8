import React, { useState } from 'react';
import { BarChart3, TrendingUp, Users, Mail, MessageSquare, Bell, Phone, Target } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const UserAnalytics = () => {
  const { user } = useAuth();
  const [timeRange, setTimeRange] = useState('7d');

  const channelStats = [
    { name: 'Email', sent: 12450, delivered: 12201, opened: 3050, clicked: 915, icon: Mail, color: 'blue' },
    { name: 'SMS', sent: 8900, delivered: 8834, opened: 4450, clicked: 1560, icon: MessageSquare, color: 'green' },
    { name: 'Push', sent: 21000, delivered: 19920, opened: 6300, clicked: 1890, icon: Bell, color: 'purple' },
    { name: 'WhatsApp', sent: 4500, delivered: 4320, opened: 2160, clicked: 648, icon: Phone, color: 'orange' },
    { name: 'CleverTap', sent: 15600, delivered: 15234, opened: 4570, clicked: 1371, icon: Target, color: 'indigo' },
  ];

  const funnelData = [
    { stage: 'Visitors', count: 50000, percentage: 100 },
    { stage: 'Leads', count: 15000, percentage: 30 },
    { stage: 'Qualified', count: 7500, percentage: 15 },
    { stage: 'Customers', count: 2500, percentage: 5 },
  ];

  return (
    <div>
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
            <p className="mt-2 text-gray-600">Track performance across all your marketing channels</p>
          </div>
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="24h">Last 24 Hours</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
          </select>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Total Reach</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">46,850</p>
              <p className="text-sm text-green-600 mt-1">+12% vs last period</p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-blue-100">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Engagement Rate</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">24.8%</p>
              <p className="text-sm text-green-600 mt-1">+3.2% vs last period</p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-green-100">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Conversions</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">5,013</p>
              <p className="text-sm text-green-600 mt-1">+18% vs last period</p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-purple-100">
              <Target className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">ROI</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">340%</p>
              <p className="text-sm text-green-600 mt-1">+25% vs last period</p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-orange-100">
              <BarChart3 className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Channel Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Channel Performance</h3>
          <div className="space-y-6">
            {channelStats.map((channel) => (
              <div key={channel.name} className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`h-8 w-8 rounded-lg flex items-center justify-center bg-${channel.color}-100`}>
                      <channel.icon className={`h-4 w-4 text-${channel.color}-600`} />
                    </div>
                    <span className="font-medium text-gray-900">{channel.name}</span>
                  </div>
                  <div className="text-sm text-gray-500">
                    {channel.sent.toLocaleString()} sent
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500">Delivered</p>
                    <p className="font-medium text-gray-900">
                      {Math.round((channel.delivered / channel.sent) * 100)}%
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500">Opened</p>
                    <p className="font-medium text-gray-900">
                      {Math.round((channel.opened / channel.sent) * 100)}%
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500">Clicked</p>
                    <p className="font-medium text-gray-900">
                      {Math.round((channel.clicked / channel.sent) * 100)}%
                    </p>
                  </div>
                </div>
                
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`bg-${channel.color}-600 h-2 rounded-full`}
                    style={{ width: `${(channel.opened / channel.sent) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Conversion Funnel</h3>
          <div className="space-y-4">
            {funnelData.map((stage, index) => (
              <div key={stage.stage} className="relative">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-900">{stage.stage}</span>
                  <div className="text-right">
                    <span className="text-lg font-bold text-gray-900">
                      {stage.count.toLocaleString()}
                    </span>
                    <span className="text-sm text-gray-500 ml-2">
                      ({stage.percentage}%)
                    </span>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-blue-600 to-purple-600 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${stage.percentage}%` }}
                  ></div>
                </div>
                {index < funnelData.length - 1 && (
                  <div className="text-center text-xs text-gray-500 mt-2">
                    {Math.round(((funnelData[index].count - funnelData[index + 1].count) / funnelData[index].count) * 100)}% drop-off
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Recent Campaign Performance</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Campaign
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Channel
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Sent
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Open Rate
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Click Rate
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Conversions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {[
                { name: 'Welcome Series', channel: 'Email', sent: 1250, openRate: 25, clickRate: 7, conversions: 89 },
                { name: 'Flash Sale Alert', channel: 'SMS', sent: 890, openRate: 50, clickRate: 18, conversions: 156 },
                { name: 'Product Launch', channel: 'Push', sent: 2100, openRate: 30, clickRate: 9, conversions: 189 },
                { name: 'Re-engagement', channel: 'WhatsApp', sent: 450, openRate: 48, clickRate: 14, conversions: 63 },
              ].map((campaign, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {campaign.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {campaign.channel}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {campaign.sent.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {campaign.openRate}%
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {campaign.clickRate}%
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {campaign.conversions}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UserAnalytics;