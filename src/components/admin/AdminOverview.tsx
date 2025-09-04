import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Users, DollarSign, TrendingUp, Activity, Phone } from 'lucide-react';

const AdminOverview = () => {
  const { users, contactRequests } = useAuth();
  
  const calculateRevenue = () => {
    return users.reduce((total, user) => {
      if (user.role === 'user' && user.subscription) {
        const planPrices = { starter: 29, professional: 99, enterprise: 299 };
        return total + (planPrices[user.subscription.plan] || 0);
      }
      return total;
    }, 0);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-blue-100 text-blue-800';
      case 'contacted': return 'bg-yellow-100 text-yellow-800';
      case 'scheduled': return 'bg-purple-100 text-purple-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };
  
  const stats = [
    { name: 'Total Users', value: users.length.toString(), change: '+12%', icon: Users, color: 'blue' },
    { name: 'Contact Requests', value: contactRequests.length.toString(), change: `+${contactRequests.filter(r => r.status === 'new').length}`, icon: Phone, color: 'green' },
    { name: 'Monthly Revenue', value: `$${calculateRevenue().toLocaleString()}`, change: '+18%', icon: DollarSign, color: 'green' },
    { name: 'Active Users', value: users.filter(u => u.status === 'active').length.toString(), change: '+5%', icon: Activity, color: 'purple' }
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="mt-2 text-gray-600">Platform overview and key metrics</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 font-medium">{stat.name}</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</p>
                <p className={`text-sm mt-1 ${
                  stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stat.change} from last month
                </p>
              </div>
              <div className={`h-12 w-12 rounded-lg flex items-center justify-center bg-${stat.color}-100`}>
                <stat.icon className={`h-6 w-6 text-${stat.color}-600`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Contact Requests</h3>
          <div className="space-y-4">
            {contactRequests.slice(0, 4).map((request, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="h-8 w-8 bg-gray-300 rounded-full flex items-center justify-center">
                  <span className="text-xs font-medium text-gray-600">
                    {request.firstName[0]}{request.lastName[0]}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{request.firstName} {request.lastName}</p>
                  <p className="text-xs text-gray-500">{request.company} - {request.preferredContactMethod}</p>
                </div>
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(request.status)}`}>
                  {request.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">System Health</h3>
          <div className="space-y-4">
            {[
              { service: 'Email Service', status: 'Operational', uptime: '99.9%' },
              { service: 'SMS Gateway', status: 'Operational', uptime: '99.8%' },
              { service: 'Push Notifications', status: 'Operational', uptime: '100%' },
              { service: 'WhatsApp API', status: 'Degraded', uptime: '98.2%' },
              { service: 'Database', status: 'Operational', uptime: '99.9%' },
            ].map((service, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-900">{service.service}</p>
                  <p className="text-xs text-gray-500">Uptime: {service.uptime}</p>
                </div>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  service.status === 'Operational' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {service.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminOverview;