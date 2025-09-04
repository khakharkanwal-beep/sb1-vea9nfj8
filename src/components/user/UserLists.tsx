import React, { useState } from 'react';
import { 
  List, Plus, Search, Filter, Download, Upload, Tag, 
  Users, Mail, MessageSquare, Bell, Phone, Edit, Trash2,
  Eye, Copy, Star, Calendar, TrendingUp, Target, Bot,
  CheckCircle, AlertCircle, Settings, MoreHorizontal
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface ContactList {
  id: string;
  name: string;
  description: string;
  contactCount: number;
  type: 'static' | 'dynamic';
  status: 'active' | 'inactive';
  created: string;
  updated: string;
  tags: string[];
  source: string;
  criteria?: any[];
  openRate?: number;
  clickRate?: number;
  lastCampaign?: string;
}

const UserLists = () => {
  const { user, hasPermission } = useAuth();
  const [lists, setLists] = useState<ContactList[]>([
    {
      id: '1',
      name: 'All Subscribers',
      description: 'All email subscribers across all channels',
      contactCount: 12847,
      type: 'dynamic',
      status: 'active',
      created: '2024-01-01',
      updated: '2 hours ago',
      tags: ['email', 'subscribers'],
      source: 'Auto-generated',
      criteria: [
        { field: 'email_subscribed', operator: 'equals', value: true }
      ],
      openRate: 24.8,
      clickRate: 7.2,
      lastCampaign: 'Welcome Series'
    },
    {
      id: '2',
      name: 'VIP Customers',
      description: 'High-value customers with $1000+ lifetime value',
      contactCount: 234,
      type: 'dynamic',
      status: 'active',
      created: '2024-01-10',
      updated: '1 hour ago',
      tags: ['vip', 'high-value'],
      source: 'Shopify',
      criteria: [
        { field: 'total_spent', operator: 'greater_than', value: 1000 },
        { field: 'order_count', operator: 'greater_than', value: 5 }
      ],
      openRate: 45.2,
      clickRate: 18.7,
      lastCampaign: 'VIP Exclusive Offer'
    },
    {
      id: '3',
      name: 'SMS Subscribers',
      description: 'Contacts who opted in for SMS marketing',
      contactCount: 5623,
      type: 'dynamic',
      status: 'active',
      created: '2024-01-05',
      updated: '30 minutes ago',
      tags: ['sms', 'mobile'],
      source: 'Website Forms',
      criteria: [
        { field: 'sms_subscribed', operator: 'equals', value: true },
        { field: 'phone', operator: 'not_empty', value: null }
      ],
      openRate: 89.5,
      clickRate: 32.1,
      lastCampaign: 'Flash Sale Alert'
    },
    {
      id: '4',
      name: 'Abandoned Cart',
      description: 'Users who abandoned cart in last 7 days',
      contactCount: 156,
      type: 'dynamic',
      status: 'active',
      created: '2024-01-12',
      updated: '15 minutes ago',
      tags: ['abandoned-cart', 'ecommerce'],
      source: 'WooCommerce',
      criteria: [
        { field: 'cart_abandoned', operator: 'equals', value: true },
        { field: 'cart_date', operator: 'within_days', value: 7 }
      ],
      openRate: 32.1,
      clickRate: 12.4,
      lastCampaign: 'Cart Recovery'
    },
    {
      id: '5',
      name: 'New Leads',
      description: 'Manually imported leads from trade show',
      contactCount: 89,
      type: 'static',
      status: 'active',
      created: '2024-01-14',
      updated: '1 day ago',
      tags: ['leads', 'trade-show'],
      source: 'Manual Import',
      openRate: 18.9,
      clickRate: 5.3,
      lastCampaign: 'Lead Nurture'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingList, setEditingList] = useState<ContactList | null>(null);

  const filteredLists = lists.filter(list => {
    const matchesSearch = list.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         list.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || list.type === filterType;
    const matchesStatus = filterStatus === 'all' || list.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const createNewList = () => {
    setShowCreateModal(true);
  };

  const duplicateList = (list: ContactList) => {
    const newList = {
      ...list,
      id: `list-${Date.now()}`,
      name: `${list.name} (Copy)`,
      contactCount: 0,
      created: new Date().toISOString().split('T')[0],
      updated: 'Just now'
    };
    setLists([...lists, newList]);
  };

  const toggleListStatus = (listId: string) => {
    setLists(lists.map(list => 
      list.id === listId 
        ? { ...list, status: list.status === 'active' ? 'inactive' : 'active' }
        : list
    ));
  };

  const deleteList = (listId: string) => {
    setLists(lists.filter(list => list.id !== listId));
  };

  return (
    <div>
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Contact Lists</h1>
            <p className="mt-2 text-gray-600">Organize and manage your contact lists for targeted campaigns</p>
          </div>
          {hasPermission('lists.create') && (
            <button 
              onClick={createNewList}
              className="flex items-center px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all duration-200"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create List
            </button>
          )}
        </div>
      </div>

      {/* List Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Total Lists</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{lists.length}</p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-blue-100">
              <List className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Total Contacts</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {lists.reduce((sum, list) => sum + list.contactCount, 0).toLocaleString()}
              </p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-green-100">
              <Users className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Active Lists</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {lists.filter(list => list.status === 'active').length}
              </p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-purple-100">
              <CheckCircle className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Avg. Open Rate</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {lists.length > 0 
                  ? Math.round(lists.reduce((sum, list) => sum + (list.openRate || 0), 0) / lists.length)
                  : 0}%
              </p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-orange-100">
              <TrendingUp className="h-6 w-6 text-orange-600" />
            </div>
          </div>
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
                placeholder="Search lists..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
          
          <div className="flex gap-2">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Types</option>
              <option value="static">Static Lists</option>
              <option value="dynamic">Dynamic Lists</option>
            </select>
            
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
            
            <button className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <Filter className="h-4 w-4 mr-2" />
              More Filters
            </button>
          </div>
        </div>
      </div>

      {/* Lists Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredLists.map((list) => (
          <div key={list.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{list.name}</h3>
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                    list.type === 'dynamic' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-blue-100 text-blue-800'
                  }`}>
                    {list.type}
                  </span>
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                    list.status === 'active' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {list.status}
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-3">{list.description}</p>
              </div>
              
              <div className="relative group">
                <button className="text-gray-400 hover:text-gray-600 p-1">
                  <MoreHorizontal className="h-5 w-5" />
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 z-10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="p-1">
                    <button
                      onClick={() => setEditingList(list)}
                      className="w-full flex items-center px-3 py-2 text-left hover:bg-gray-50 rounded text-sm"
                    >
                      <Edit className="h-4 w-4 mr-2" />
                      Edit List
                    </button>
                    <button
                      onClick={() => duplicateList(list)}
                      className="w-full flex items-center px-3 py-2 text-left hover:bg-gray-50 rounded text-sm"
                    >
                      <Copy className="h-4 w-4 mr-2" />
                      Duplicate
                    </button>
                    <button
                      onClick={() => toggleListStatus(list.id)}
                      className="w-full flex items-center px-3 py-2 text-left hover:bg-gray-50 rounded text-sm"
                    >
                      <Settings className="h-4 w-4 mr-2" />
                      {list.status === 'active' ? 'Deactivate' : 'Activate'}
                    </button>
                    <button
                      onClick={() => deleteList(list.id)}
                      className="w-full flex items-center px-3 py-2 text-left hover:bg-red-50 rounded text-sm text-red-600"
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4 text-gray-500" />
                  <span className="text-sm text-gray-600">Contacts</span>
                </div>
                <span className="text-lg font-bold text-gray-900">
                  {list.contactCount.toLocaleString()}
                </span>
              </div>

              {list.openRate !== undefined && (
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Eye className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-600">Open Rate</span>
                  </div>
                  <span className="text-sm font-medium text-green-600">
                    {list.openRate}%
                  </span>
                </div>
              )}

              {list.clickRate !== undefined && (
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Target className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-600">Click Rate</span>
                  </div>
                  <span className="text-sm font-medium text-blue-600">
                    {list.clickRate}%
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4 text-gray-500" />
                  <span className="text-sm text-gray-600">Updated</span>
                </div>
                <span className="text-sm text-gray-500">{list.updated}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="flex flex-wrap gap-1 mb-3">
                {list.tags.map((tag, index) => (
                  <span key={index} className="inline-flex px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>Source: {list.source}</span>
                {list.lastCampaign && (
                  <span>Last: {list.lastCampaign}</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create List Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full mx-4">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Create New List</h2>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">List Name</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter list name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  rows={3}
                  placeholder="Describe this list"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">List Type</label>
                <div className="grid grid-cols-2 gap-4">
                  <div className="border border-gray-200 rounded-lg p-4 cursor-pointer hover:border-blue-300">
                    <h4 className="font-medium text-gray-900 mb-2">Static List</h4>
                    <p className="text-sm text-gray-600">Manually add/remove contacts</p>
                  </div>
                  <div className="border border-gray-200 rounded-lg p-4 cursor-pointer hover:border-blue-300">
                    <h4 className="font-medium text-gray-900 mb-2">Dynamic List</h4>
                    <p className="text-sm text-gray-600">Auto-update based on criteria</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3 p-6 border-t border-gray-200">
              <button
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  // Create list logic
                  setShowCreateModal(false);
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Create List
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserLists;