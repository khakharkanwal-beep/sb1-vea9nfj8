import React from 'react';
import { FileText } from 'lucide-react';
import TemplateBuilder from '../user/TemplateBuilder';

const AdminTemplates = () => {
  const [userCreatedTemplates, setUserCreatedTemplates] = useState([
    {
      id: 'user-email-1',
      name: 'User Welcome Email',
      type: 'email',
      category: 'Welcome',
      author: 'Demo User',
      created: '2024-01-20',
      usage: 12,
      content: { subject: 'Welcome!', html: '<h1>Welcome to our platform!</h1>' }
    },
    {
      id: 'user-sms-1', 
      name: 'User Flash Sale SMS',
      type: 'sms',
      category: 'Promotional',
      author: 'Marketing Team',
      created: '2024-01-19',
      usage: 8,
      content: { message: '🔥 Flash Sale: 50% off everything! Use code FLASH50' }
    }
  ]);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Admin Templates</h1>
        <p className="mt-2 text-gray-600">Manage platform-wide templates and user-created templates</p>
      </div>

      {/* Template Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Platform Templates</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">24</p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-blue-100">
              <FileText className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">User Created</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{userCreatedTemplates.length}</p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-green-100">
              <Users className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Total Usage</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {userCreatedTemplates.reduce((sum, t) => sum + t.usage, 0)}
              </p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-purple-100">
              <BarChart3 className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Active Users</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">156</p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-orange-100">
              <Target className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* User Created Templates Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-6">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">User Created Templates</h2>
          <p className="text-sm text-gray-600">Templates created by platform users</p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Template
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Author
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Usage
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Created
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {userCreatedTemplates.map((template) => (
                <tr key={template.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                        {template.type === 'email' && <Mail className="h-5 w-5 text-blue-600" />}
                        {template.type === 'sms' && <MessageSquare className="h-5 w-5 text-green-600" />}
                        {template.type === 'push' && <Bell className="h-5 w-5 text-purple-600" />}
                        {template.type === 'whatsapp' && <Phone className="h-5 w-5 text-green-600" />}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">{template.name}</div>
                        <div className="text-sm text-gray-500">{template.category}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800 capitalize">
                      {template.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {template.author}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {template.usage} times
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {template.created}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-900" title="View Template">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="text-green-600 hover:text-green-900" title="Approve for Platform">
                        <CheckCircle className="h-4 w-4" />
                      </button>
                      <button className="text-purple-600 hover:text-purple-900" title="Duplicate">
                        <Copy className="h-4 w-4" />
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

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <TemplateBuilder />
      </div>
    </div>
  );
};

export default AdminTemplates;