import React, { useState } from 'react';
import { Users, Plus, Search, Filter, Download, Upload, Tag, FileText, AlertCircle, CheckCircle, ShoppingBag, DollarSign, Calendar, Target, Bot } from 'lucide-react';
import { useIntegrations } from '../../context/IntegrationContext';
import { useAuth } from '../../context/AuthContext';

const UserContacts = () => {
  const { trackEvent } = useIntegrations();
  const { user, users, hasPermission } = useAuth();
  const [showSegmentModal, setShowSegmentModal] = useState(false);
  const [selectedContacts, setSelectedContacts] = useState<number[]>([]);
  const [availableLabels] = useState([
    { id: 'vip', name: 'VIP Customer', color: 'purple', icon: '👑' },
    { id: 'new', name: 'New Customer', color: 'green', icon: '🆕' },
    { id: 'high-value', name: 'High Value', color: 'blue', icon: '💎' },
    { id: 'at-risk', name: 'At Risk', color: 'red', icon: '⚠️' },
    { id: 'engaged', name: 'Highly Engaged', color: 'green', icon: '🔥' },
    { id: 'inactive', name: 'Inactive', color: 'gray', icon: '😴' },
    { id: 'cart-abandoner', name: 'Cart Abandoner', color: 'orange', icon: '🛒' },
    { id: 'repeat-buyer', name: 'Repeat Buyer', color: 'blue', icon: '🔄' }
  ]);

  const [contacts] = useState([
    // Convert users to contacts format
    ...users.filter(u => u.role === 'user').map(user => ({
      id: parseInt(user.id.replace('user_', '') || '1'),
      name: user.name,
      email: user.email,
      phone: user.phone || 'Not provided',
      status: user.status === 'active' ? 'Active' : 'Inactive',
      segments: [
        user.subscription?.plan === 'enterprise' ? 'Enterprise' : 
        user.subscription?.plan === 'professional' ? 'Professional' : 'Starter',
        'Email Subscribers'
      ],
      lastActivity: user.lastLogin,
      source: 'Website Registration',
      company: user.company,
      website: user.website,
      registrationDate: user.registrationDate,
      totalSpent: Math.floor(Math.random() * 2000) + 100,
      orderCount: Math.floor(Math.random() * 10) + 1,
      lastPurchase: user.lastLogin,
      labels: user.subscription?.plan === 'enterprise' ? ['vip', 'high-value'] : 
              user.subscription?.plan === 'professional' ? ['engaged'] : ['new'],
      events: [
        { type: 'registration', date: user.registrationDate, source: 'website' },
        { type: 'login', date: user.lastLogin, source: 'platform' }
      ]
    })),
    // Add some sample contacts
    {
      id: 9999,
      name: 'Sample Contact',
      email: 'sample@example.com',
      phone: '+1234567890',
      status: 'Active',
      segments: ['VIP', 'Email Subscribers'],
      lastActivity: '2 hours ago',
      source: 'Import',
      company: 'Sample Company',
      website: 'https://sample.com',
      registrationDate: '2024-01-10',
      totalSpent: 750.00,
      orderCount: 4,
      lastPurchase: '2024-01-12',
      labels: ['repeat-buyer', 'engaged'],
      events: [
        { type: 'purchase', date: '2024-01-12', source: 'shopify', value: 150 },
        { type: 'email_opened', date: '2024-01-11', source: 'campaign' },
        { type: 'cart_abandoned', date: '2024-01-09', source: 'shopify' }
      ]
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showImportModal, setShowImportModal] = useState(false);
  const [importStep, setImportStep] = useState(1);
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [uploadedFile, setUploadedFile] = useState(null);
  const [importResults, setImportResults] = useState(null);

  const handleContactSelect = (contactId: number) => {
    setSelectedContacts(prev => 
      prev.includes(contactId) 
        ? prev.filter(id => id !== contactId)
        : [...prev, contactId]
    );
  };

  const applyLabelToSelected = (labelId: string) => {
    console.log(`Applying label ${labelId} to contacts:`, selectedContacts);
    // Track labeling event
    trackEvent('contacts_labeled', {
      label_id: labelId,
      contact_count: selectedContacts.length
    });
    setSelectedContacts([]);
  };

  const createSegmentFromSelected = () => {
    console.log('Creating segment from selected contacts:', selectedContacts);
    setShowSegmentModal(true);
  };

  const getLabelColor = (labelId: string) => {
    const label = availableLabels.find(l => l.id === labelId);
    const colors = {
      purple: 'bg-purple-100 text-purple-800',
      green: 'bg-green-100 text-green-800',
      blue: 'bg-blue-100 text-blue-800',
      red: 'bg-red-100 text-red-800',
      orange: 'bg-orange-100 text-orange-800',
      gray: 'bg-gray-100 text-gray-800'
    };
    return colors[label?.color as keyof typeof colors] || colors.gray;
  };

  const importTemplates = [
    {
      id: 'basic',
      name: 'Basic Contact Import',
      description: 'Name, Email, Phone',
      fields: ['first_name', 'last_name', 'email', 'phone'],
      sample: 'John,Doe,john@example.com,+1234567890'
    },
    {
      id: 'detailed',
      name: 'Detailed Contact Import',
      description: 'Full contact information with company details',
      fields: ['first_name', 'last_name', 'email', 'phone', 'company', 'job_title', 'website'],
      sample: 'John,Doe,john@example.com,+1234567890,Acme Corp,Manager,acme.com'
    },
    {
      id: 'ecommerce',
      name: 'E-commerce Customer Import',
      description: 'Customer data with purchase history',
      fields: ['first_name', 'last_name', 'email', 'phone', 'total_spent', 'last_purchase_date', 'customer_segment'],
      sample: 'John,Doe,john@example.com,+1234567890,299.99,2024-01-15,VIP'
    },
    {
      id: 'leads',
      name: 'Lead Import',
      description: 'Lead information with source and score',
      fields: ['first_name', 'last_name', 'email', 'phone', 'lead_source', 'lead_score', 'status'],
      sample: 'John,Doe,john@example.com,+1234567890,Website,85,Qualified'
    }
  ];

  const downloadSampleCSV = (template) => {
    const csvContent = [
      template.fields.join(','),
      template.sample
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${template.name.toLowerCase().replace(/\s+/g, '_')}_sample.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setUploadedFile(file);
      setImportStep(3);
    }
  };

  const processImport = async () => {
    // Simulate import processing
    setImportStep(4);
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Track contact import event
    trackEvent('contacts_imported', {
      template_type: selectedTemplate,
      total_contacts: 150,
      successful: 142,
      failed: 8
    });
    
    setImportResults({
      total: 150,
      successful: 142,
      failed: 8,
      duplicates: 5,
      errors: [
        'Row 15: Invalid email format',
        'Row 23: Missing required field',
        'Row 45: Phone number format error'
      ]
    });
    setImportStep(5);
  };

  const filteredContacts = contacts.filter(contact => {
    const matchesSearch = contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contact.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || contact.status.toLowerCase() === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div>
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Contacts</h1>
            <p className="mt-2 text-gray-600">Manage your contact database and segments</p>
          </div>
          <div className="flex space-x-2">
            {selectedContacts.length > 0 && (
              <div className="flex space-x-2">
                <div className="relative group">
                  <button className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
                    <Tag className="h-4 w-4 mr-2" />
                    Label ({selectedContacts.length})
                  </button>
                  <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 z-10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <div className="p-2">
                      {availableLabels.map(label => (
                        <button
                          key={label.id}
                          onClick={() => applyLabelToSelected(label.id)}
                          className="w-full flex items-center px-3 py-2 text-left hover:bg-gray-50 rounded"
                        >
                          <span className="mr-2">{label.icon}</span>
                          <span className="text-sm font-medium">{label.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                {hasPermission('lists.create') && (
                  <button
                    onClick={createSegmentFromSelected}
                    className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    <Users className="h-4 w-4 mr-2" />
                    Create Segment
                  </button>
                )}
              </div>
            )}
            {hasPermission('contacts.create') && (
              <>
                <button 
                  onClick={() => setShowImportModal(true)}
                  className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  Import Contacts
                </button>
                <button className="flex items-center px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all duration-200">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Contact
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Contact Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Total Contacts</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{contacts.length.toLocaleString()}</p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-blue-100">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Active Contacts</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {contacts.filter(c => c.status === 'Active').length.toLocaleString()}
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
              <p className="text-sm text-gray-600 font-medium">Segments</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">12</p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-purple-100">
              <Tag className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Growth Rate</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">+12%</p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-orange-100">
              <Users className="h-6 w-6 text-orange-600" />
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
                placeholder="Search contacts..."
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
              <option value="inactive">Inactive</option>
            </select>
            
            <button className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <Filter className="h-4 w-4 mr-2" />
              More Filters
            </button>
            
            <button className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <Download className="h-4 w-4 mr-2" />
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Contacts Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left">
                  <input
                    type="checkbox"
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedContacts(filteredContacts.map(c => c.id));
                      } else {
                        setSelectedContacts([]);
                      }
                    }}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  E-commerce Data
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Labels
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Segments
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Source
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
              {filteredContacts.map((contact) => (
                <tr key={contact.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input
                      type="checkbox"
                      checked={selectedContacts.includes(contact.id)}
                      onChange={() => handleContactSelect(contact.id)}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 bg-gray-300 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-gray-600">
                          {contact.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{contact.name}</div>
                        <div className="text-sm text-gray-500">{contact.email}</div>
                        {contact.phone && contact.phone !== 'Not provided' && (
                          <div className="text-sm text-gray-500">{contact.phone}</div>
                        )}
                        {contact.company && (
                          <div className="text-sm text-gray-500">{contact.company}</div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {contact.totalSpent !== undefined ? (
                      <div className="text-sm">
                        <div className="flex items-center space-x-1 text-gray-900">
                          <DollarSign className="h-3 w-3" />
                          <span className="font-medium">${contact.totalSpent.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center space-x-1 text-gray-500">
                          <ShoppingBag className="h-3 w-3" />
                          <span>{contact.orderCount} orders</span>
                        </div>
                        <div className="flex items-center space-x-1 text-gray-500">
                          <Calendar className="h-3 w-3" />
                          <span>Last: {contact.lastPurchase}</span>
                        </div>
                      </div>
                    ) : (
                      <span className="text-sm text-gray-400">No purchase data</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex flex-wrap gap-1">
                      {contact.labels?.map((labelId: string, index: number) => {
                        const label = availableLabels.find(l => l.id === labelId);
                        return label ? (
                          <span key={index} className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded-full ${getLabelColor(labelId)}`}>
                            <span className="mr-1">{label.icon}</span>
                            {label.name}
                          </span>
                        ) : null;
                      })}
                      {(!contact.labels || contact.labels.length === 0) && (
                        <span className="text-xs text-gray-400">No labels</span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      contact.status === 'Active' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {contact.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex flex-wrap gap-1">
                      {contact.segments.map((segment, index) => (
                        <span key={index} className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800">
                          {segment}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {contact.source}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {contact.lastActivity}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button className="text-blue-600 hover:text-blue-900 mr-3">
                      Edit
                    </button>
                    <button className="text-purple-600 hover:text-purple-900 mr-3">
                      <Tag className="h-4 w-4" />
                    </button>
                    <button className="text-red-600 hover:text-red-900">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Import Modal */}
      {showImportModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Import Contacts</h2>
              <button
                onClick={() => {
                  setShowImportModal(false);
                  setImportStep(1);
                  setSelectedTemplate('');
                  setUploadedFile(null);
                  setImportResults(null);
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>

            <div className="p-6">
              {/* Progress Steps */}
              <div className="flex items-center justify-center mb-8">
                <div className="flex items-center space-x-4">
                  {[1, 2, 3, 4, 5].map((step) => (
                    <div key={step} className="flex items-center">
                      <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                        importStep >= step ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
                      }`}>
                        {importStep > step ? <CheckCircle className="h-4 w-4" /> : step}
                      </div>
                      {step < 5 && (
                        <div className={`w-16 h-1 ${importStep > step ? 'bg-blue-600' : 'bg-gray-200'}`} />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Step 1: Choose Template */}
              {importStep === 1 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Choose Import Template</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {importTemplates.map((template) => (
                      <div
                        key={template.id}
                        className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                          selectedTemplate === template.id
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                        onClick={() => setSelectedTemplate(template.id)}
                      >
                        <h4 className="font-semibold text-gray-900 mb-2">{template.name}</h4>
                        <p className="text-sm text-gray-600 mb-3">{template.description}</p>
                        <div className="text-xs text-gray-500">
                          Fields: {template.fields.join(', ')}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-end mt-6">
                    <button
                      onClick={() => setImportStep(2)}
                      disabled={!selectedTemplate}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Next: Download Sample
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Download Sample */}
              {importStep === 2 && selectedTemplate && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Download Sample CSV</h3>
                  <div className="bg-blue-50 rounded-lg p-6 mb-6">
                    <div className="flex items-center space-x-4">
                      <FileText className="h-12 w-12 text-blue-600" />
                      <div>
                        <h4 className="font-semibold text-blue-900">
                          {importTemplates.find(t => t.id === selectedTemplate)?.name}
                        </h4>
                        <p className="text-blue-700 text-sm">
                          Download the sample CSV file and format your data accordingly
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => downloadSampleCSV(importTemplates.find(t => t.id === selectedTemplate))}
                      className="mt-4 flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download Sample CSV
                    </button>
                  </div>
                  
                  <div className="bg-yellow-50 rounded-lg p-4 mb-6">
                    <div className="flex items-start space-x-2">
                      <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-yellow-900">Important Notes:</h4>
                        <ul className="text-sm text-yellow-800 mt-1 space-y-1">
                          <li>• Use the exact column headers from the sample file</li>
                          <li>• Email addresses must be valid and unique</li>
                          <li>• Phone numbers should include country code</li>
                          <li>• Maximum file size: 10MB</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <button
                      onClick={() => setImportStep(1)}
                      className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                    >
                      Back
                    </button>
                    <button
                      onClick={() => setImportStep(3)}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                      Next: Upload File
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Upload File */}
              {importStep === 3 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Upload Your CSV File</h3>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                    <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-lg font-medium text-gray-900 mb-2">
                      {uploadedFile ? uploadedFile.name : 'Choose a CSV file to upload'}
                    </p>
                    <p className="text-sm text-gray-500 mb-4">
                      or drag and drop your file here
                    </p>
                    <input
                      type="file"
                      accept=".csv"
                      onChange={handleFileUpload}
                      className="hidden"
                      id="csv-upload"
                    />
                    <label
                      htmlFor="csv-upload"
                      className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer"
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      Select File
                    </label>
                  </div>

                  {uploadedFile && (
                    <div className="mt-6 flex justify-between">
                      <button
                        onClick={() => setImportStep(2)}
                        className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                      >
                        Back
                      </button>
                      <button
                        onClick={processImport}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                      >
                        Process Import
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Step 4: Processing */}
              {importStep === 4 && (
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Processing Import...</h3>
                  <p className="text-gray-600">Please wait while we import your contacts</p>
                </div>
              )}

              {/* Step 5: Results */}
              {importStep === 5 && importResults && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Import Complete</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <div className="bg-blue-50 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-blue-600">{importResults.total}</div>
                      <div className="text-sm text-blue-800">Total Processed</div>
                    </div>
                    <div className="bg-green-50 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-green-600">{importResults.successful}</div>
                      <div className="text-sm text-green-800">Successfully Imported</div>
                    </div>
                    <div className="bg-yellow-50 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-yellow-600">{importResults.duplicates}</div>
                      <div className="text-sm text-yellow-800">Duplicates Skipped</div>
                    </div>
                    <div className="bg-red-50 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-red-600">{importResults.failed}</div>
                      <div className="text-sm text-red-800">Failed</div>
                    </div>
                  </div>

                  {importResults.errors.length > 0 && (
                    <div className="bg-red-50 rounded-lg p-4 mb-6">
                      <h4 className="font-medium text-red-900 mb-2">Import Errors:</h4>
                      <ul className="text-sm text-red-800 space-y-1">
                        {importResults.errors.map((error, index) => (
                          <li key={index}>• {error}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="flex justify-end">
                    <button
                      onClick={() => {
                        setShowImportModal(false);
                        setImportStep(1);
                        setSelectedTemplate('');
                        setUploadedFile(null);
                        setImportResults(null);
                      }}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                      Done
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserContacts;