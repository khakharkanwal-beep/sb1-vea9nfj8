import React, { useState } from 'react';
import { 
  Users, Tag, Filter, Plus, Edit, Trash2, Search, 
  ShoppingBag, DollarSign, Calendar, Mail, MessageSquare,
  TrendingUp, Target, Bot, Zap, CheckCircle, AlertCircle
} from 'lucide-react';

interface ContactSegment {
  id: string;
  name: string;
  description: string;
  conditions: any[];
  contactCount: number;
  source: string;
  lastUpdated: string;
  color: string;
  type: 'static' | 'dynamic';
}

interface ContactSegmentationProps {
  onClose: () => void;
  onSave: (segments: ContactSegment[]) => void;
}

const ContactSegmentation: React.FC<ContactSegmentationProps> = ({ onClose, onSave }) => {
  const [segments, setSegments] = useState<ContactSegment[]>([
    {
      id: '1',
      name: 'VIP Customers',
      description: 'High-value customers with $1000+ lifetime value',
      conditions: [
        { field: 'total_spent', operator: 'greater_than', value: 1000 },
        { field: 'order_count', operator: 'greater_than', value: 5 }
      ],
      contactCount: 234,
      source: 'Shopify',
      lastUpdated: '2 hours ago',
      color: 'purple',
      type: 'dynamic'
    },
    {
      id: '2',
      name: 'Abandoned Cart',
      description: 'Users who abandoned cart in last 7 days',
      conditions: [
        { field: 'cart_abandoned', operator: 'equals', value: true },
        { field: 'cart_date', operator: 'within_days', value: 7 }
      ],
      contactCount: 156,
      source: 'WooCommerce',
      lastUpdated: '1 hour ago',
      color: 'orange',
      type: 'dynamic'
    },
    {
      id: '3',
      name: 'New Subscribers',
      description: 'Email subscribers from last 30 days',
      conditions: [
        { field: 'subscribed_date', operator: 'within_days', value: 30 },
        { field: 'email_subscribed', operator: 'equals', value: true }
      ],
      contactCount: 892,
      source: 'Website API',
      lastUpdated: '30 minutes ago',
      color: 'green',
      type: 'dynamic'
    },
    {
      id: '4',
      name: 'Enterprise Prospects',
      description: 'B2B leads with enterprise potential',
      conditions: [
        { field: 'company_size', operator: 'greater_than', value: 100 },
        { field: 'lead_score', operator: 'greater_than', value: 80 }
      ],
      contactCount: 67,
      source: 'Manual',
      lastUpdated: '1 day ago',
      color: 'blue',
      type: 'static'
    }
  ]);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingSegment, setEditingSegment] = useState<ContactSegment | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const eventBasedSegments = [
    {
      name: 'Recent Purchasers',
      description: 'Customers who made a purchase in last 30 days',
      icon: ShoppingBag,
      color: 'green',
      conditions: [{ field: 'last_purchase_date', operator: 'within_days', value: 30 }]
    },
    {
      name: 'High Spenders',
      description: 'Customers with total spent > $500',
      icon: DollarSign,
      color: 'purple',
      conditions: [{ field: 'total_spent', operator: 'greater_than', value: 500 }]
    },
    {
      name: 'Email Engaged',
      description: 'Opened email in last 14 days',
      icon: Mail,
      color: 'blue',
      conditions: [{ field: 'last_email_opened', operator: 'within_days', value: 14 }]
    },
    {
      name: 'SMS Subscribers',
      description: 'Opted in for SMS marketing',
      icon: MessageSquare,
      color: 'green',
      conditions: [{ field: 'sms_subscribed', operator: 'equals', value: true }]
    },
    {
      name: 'Cart Abandoners',
      description: 'Abandoned cart without purchase',
      icon: ShoppingBag,
      color: 'orange',
      conditions: [
        { field: 'cart_abandoned', operator: 'equals', value: true },
        { field: 'cart_date', operator: 'within_days', value: 7 }
      ]
    },
    {
      name: 'Inactive Users',
      description: 'No activity in last 60 days',
      icon: AlertCircle,
      color: 'red',
      conditions: [{ field: 'last_activity', operator: 'older_than_days', value: 60 }]
    }
  ];

  const createSegmentFromTemplate = (template: any) => {
    const newSegment: ContactSegment = {
      id: `segment-${Date.now()}`,
      name: template.name,
      description: template.description,
      conditions: template.conditions,
      contactCount: Math.floor(Math.random() * 500) + 50,
      source: 'Auto-generated',
      lastUpdated: 'Just now',
      color: template.color,
      type: 'dynamic'
    };
    
    setSegments([...segments, newSegment]);
  };

  const filteredSegments = segments.filter(segment =>
    segment.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    segment.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'bg-blue-100 text-blue-800 border-blue-200',
      green: 'bg-green-100 text-green-800 border-green-200',
      purple: 'bg-purple-100 text-purple-800 border-purple-200',
      orange: 'bg-orange-100 text-orange-800 border-orange-200',
      red: 'bg-red-100 text-red-800 border-red-200',
      gray: 'bg-gray-100 text-gray-800 border-gray-200'
    };
    return colors[color as keyof typeof colors] || colors.gray;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl max-w-7xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <Users className="h-6 w-6 text-blue-600" />
            <h2 className="text-xl font-semibold text-gray-900">Contact Segmentation & Lists</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            ×
          </button>
        </div>

        <div className="p-6">
          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-blue-600 font-medium">Total Segments</p>
                  <p className="text-2xl font-bold text-blue-900">{segments.length}</p>
                </div>
                <Tag className="h-8 w-8 text-blue-600" />
              </div>
            </div>
            
            <div className="bg-green-50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-green-600 font-medium">Total Contacts</p>
                  <p className="text-2xl font-bold text-green-900">
                    {segments.reduce((sum, s) => sum + s.contactCount, 0).toLocaleString()}
                  </p>
                </div>
                <Users className="h-8 w-8 text-green-600" />
              </div>
            </div>
            
            <div className="bg-purple-50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-purple-600 font-medium">Dynamic Segments</p>
                  <p className="text-2xl font-bold text-purple-900">
                    {segments.filter(s => s.type === 'dynamic').length}
                  </p>
                </div>
                <Zap className="h-8 w-8 text-purple-600" />
              </div>
            </div>
            
            <div className="bg-orange-50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-orange-600 font-medium">Avg. Segment Size</p>
                  <p className="text-2xl font-bold text-orange-900">
                    {Math.round(segments.reduce((sum, s) => sum + s.contactCount, 0) / segments.length)}
                  </p>
                </div>
                <Target className="h-8 w-8 text-orange-600" />
              </div>
            </div>
          </div>

          {/* Quick Segment Templates */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Segment Templates</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {eventBasedSegments.map((template, index) => {
                const IconComponent = template.icon;
                return (
                  <button
                    key={index}
                    onClick={() => createSegmentFromTemplate(template)}
                    className={`p-4 border-2 border-dashed rounded-lg hover:border-solid transition-all text-left ${
                      template.color === 'blue' ? 'border-blue-300 hover:border-blue-500 hover:bg-blue-50' :
                      template.color === 'green' ? 'border-green-300 hover:border-green-500 hover:bg-green-50' :
                      template.color === 'purple' ? 'border-purple-300 hover:border-purple-500 hover:bg-purple-50' :
                      template.color === 'orange' ? 'border-orange-300 hover:border-orange-500 hover:bg-orange-50' :
                      'border-red-300 hover:border-red-500 hover:bg-red-50'
                    }`}
                  >
                    <div className="flex items-center space-x-3 mb-2">
                      <IconComponent className={`h-6 w-6 ${
                        template.color === 'blue' ? 'text-blue-600' :
                        template.color === 'green' ? 'text-green-600' :
                        template.color === 'purple' ? 'text-purple-600' :
                        template.color === 'orange' ? 'text-orange-600' :
                        'text-red-600'
                      }`} />
                      <h4 className="font-semibold text-gray-900">{template.name}</h4>
                    </div>
                    <p className="text-sm text-gray-600">{template.description}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Search and Filters */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="h-5 w-5 text-gray-400 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="Search segments..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
            
            <div className="flex space-x-2">
              <button className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </button>
              <button
                onClick={() => setShowCreateModal(true)}
                className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                <Plus className="h-4 w-4 mr-2" />
                Create Segment
              </button>
            </div>
          </div>

          {/* Segments List */}
          <div className="space-y-4">
            {filteredSegments.map((segment) => (
              <div key={segment.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className={`inline-flex px-3 py-1 text-sm font-medium rounded-full border ${getColorClasses(segment.color)}`}>
                        {segment.name}
                      </span>
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                        segment.type === 'dynamic' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {segment.type}
                      </span>
                    </div>
                    
                    <p className="text-gray-600 mb-3">{segment.description}</p>
                    
                    <div className="flex items-center space-x-6 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Users className="h-4 w-4" />
                        <span>{segment.contactCount.toLocaleString()} contacts</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Tag className="h-4 w-4" />
                        <span>Source: {segment.source}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>Updated: {segment.lastUpdated}</span>
                      </div>
                    </div>

                    {/* Conditions Preview */}
                    <div className="mt-3 flex flex-wrap gap-2">
                      {segment.conditions.map((condition, index) => (
                        <span key={index} className="inline-flex px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded">
                          {condition.field} {condition.operator.replace('_', ' ')} {condition.value}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setEditingSegment(segment)}
                      className="p-2 text-blue-600 hover:bg-blue-100 rounded"
                      title="Edit Segment"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button
                      className="p-2 text-green-600 hover:bg-green-100 rounded"
                      title="Export Contacts"
                    >
                      <Users className="h-4 w-4" />
                    </button>
                    <button
                      className="p-2 text-red-600 hover:bg-red-100 rounded"
                      title="Delete Segment"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* AI Segment Suggestions */}
          <div className="mt-8 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Bot className="h-6 w-6 text-purple-600" />
              <h3 className="text-lg font-semibold text-gray-900">AI Segment Suggestions</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4 border border-purple-200">
                <h4 className="font-medium text-gray-900 mb-2">🎯 Churn Risk Prediction</h4>
                <p className="text-sm text-gray-600 mb-3">
                  AI-identified customers at risk of churning based on behavior patterns
                </p>
                <button className="flex items-center px-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 text-sm">
                  <Bot className="h-4 w-4 mr-2" />
                  Generate Segment
                </button>
              </div>
              
              <div className="bg-white rounded-lg p-4 border border-blue-200">
                <h4 className="font-medium text-gray-900 mb-2">💰 Upsell Opportunities</h4>
                <p className="text-sm text-gray-600 mb-3">
                  Customers likely to purchase premium products based on purchase history
                </p>
                <button className="flex items-center px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Generate Segment
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end space-x-3 p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
          >
            Close
          </button>
          <button
            onClick={() => onSave(segments)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Save Segments
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContactSegmentation;