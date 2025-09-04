import React, { useState } from 'react';
import { Mail, MessageSquare, Bell, Phone, Plus, Play, Pause, Edit, Trash2, Clock, Users, BarChart3, Calendar, GitBranch, Filter, Zap, Copy, Eye, Target, Bot, Save, X } from 'lucide-react';
import CampaignBuilder from '../user/campaigns/CampaignBuilder';

const AdminSequences = () => {
  const [sequences, setSequences] = useState([
    {
      id: 1,
      name: 'Welcome Email Series',
      type: 'Email',
      status: 'Active',
      steps: 5,
      subscribers: 1250,
      openRate: 24.8,
      clickRate: 7.2,
      created: '2024-01-15',
      description: 'Onboard new users with a 5-email welcome series',
      author: 'Admin',
      category: 'Onboarding',
      sequenceSteps: [
        { id: 1, type: 'email', template: 'Welcome Email', delay: { amount: 0, unit: 'immediate' }, event: null },
        { id: 2, type: 'email', template: 'Getting Started Guide', delay: { amount: 1, unit: 'days' }, event: 'email_opened' },
        { id: 3, type: 'email', template: 'Feature Highlights', delay: { amount: 3, unit: 'days' }, event: null },
        { id: 4, type: 'email', template: 'Success Stories', delay: { amount: 7, unit: 'days' }, event: 'link_clicked' },
        { id: 5, type: 'email', template: 'Feedback Request', delay: { amount: 14, unit: 'days' }, event: null }
      ]
    },
    {
      id: 2,
      name: 'Abandoned Cart Recovery',
      type: 'Multi-channel',
      status: 'Active',
      steps: 3,
      subscribers: 890,
      openRate: 32.1,
      clickRate: 12.4,
      created: '2024-01-14',
      description: 'Email + SMS sequence to recover abandoned carts',
      author: 'Admin',
      category: 'E-commerce',
      sequenceSteps: [
        { id: 1, type: 'email', template: 'Cart Reminder', delay: { amount: 1, unit: 'hours' }, event: 'cart_abandoned' },
        { id: 2, type: 'sms', template: 'Flash Sale SMS', delay: { amount: 24, unit: 'hours' }, event: null },
        { id: 3, type: 'email', template: 'Final Chance', delay: { amount: 72, unit: 'hours' }, event: null }
      ]
    },
    {
      id: 3,
      name: 'Product Launch Announcement',
      type: 'Push',
      status: 'Paused',
      steps: 4,
      subscribers: 2100,
      openRate: 18.5,
      clickRate: 5.8,
      created: '2024-01-13',
      description: 'Push notification sequence for product launches',
      author: 'Admin',
      category: 'Marketing',
      sequenceSteps: [
        { id: 1, type: 'push', template: 'Product Teaser', delay: { amount: 0, unit: 'immediate' }, event: null },
        { id: 2, type: 'push', template: 'Launch Announcement', delay: { amount: 7, unit: 'days' }, event: null },
        { id: 3, type: 'push', template: 'Feature Highlights', delay: { amount: 14, unit: 'days' }, event: 'link_clicked' },
        { id: 4, type: 'push', template: 'Customer Reviews', delay: { amount: 21, unit: 'days' }, event: null }
      ]
    }
  ]);

  const [showSequenceBuilder, setShowSequenceBuilder] = useState(false);
  const [showTypeSelector, setShowTypeSelector] = useState(false);
  const [selectedSequenceType, setSelectedSequenceType] = useState('');
  const [showCampaignBuilder, setShowCampaignBuilder] = useState(false);
  const [builderType, setBuilderType] = useState('email');
  const [editingSequence, setEditingSequence] = useState(null);

  const sequenceTypes = [
    {
      type: 'email',
      name: 'Email Sequence',
      icon: Mail,
      description: 'Create automated email sequences with rich content',
      color: 'bg-blue-100 text-blue-600'
    },
    {
      type: 'sms',
      name: 'SMS Sequence',
      icon: MessageSquare,
      description: 'Send automated text message sequences',
      color: 'bg-green-100 text-green-600'
    },
    {
      type: 'push',
      name: 'Push Sequence',
      icon: Bell,
      description: 'Automated push notification sequences',
      color: 'bg-purple-100 text-purple-600'
    },
    {
      type: 'whatsapp',
      name: 'WhatsApp Sequence',
      icon: Phone,
      description: 'WhatsApp business message sequences',
      color: 'bg-green-100 text-green-600'
    }
  ];

  const createNewSequence = () => {
    setShowTypeSelector(true);
  };

  const selectSequenceType = (type) => {
    setSelectedSequenceType(type);
    setShowTypeSelector(false);
    setShowSequenceBuilder(true);
  };

  const editSequence = (sequence) => {
    setEditingSequence(sequence);
    setSelectedSequenceType(sequence.type.toLowerCase());
    setShowSequenceBuilder(true);
  };

  const deleteSequence = (sequenceId) => {
    if (window.confirm('Are you sure you want to delete this sequence?')) {
      setSequences(sequences.filter(s => s.id !== sequenceId));
    }
  };

  const toggleSequenceStatus = (sequenceId) => {
    setSequences(sequences.map(sequence => 
      sequence.id === sequenceId 
        ? { ...sequence, status: sequence.status === 'Active' ? 'Paused' : 'Active' }
        : sequence
    ));
  };

  const duplicateSequence = (sequence) => {
    const newSequence = {
      ...sequence,
      id: Date.now(),
      name: `${sequence.name} (Copy)`,
      subscribers: 0,
      created: new Date().toISOString().split('T')[0]
    };
    setSequences([...sequences, newSequence]);
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'Email': return <Mail className="h-5 w-5 text-blue-600" />;
      case 'SMS': return <MessageSquare className="h-5 w-5 text-green-600" />;
      case 'Push': return <Bell className="h-5 w-5 text-purple-600" />;
      case 'WhatsApp': return <Phone className="h-5 w-5 text-green-600" />;
      case 'Multi-channel': return <BarChart3 className="h-5 w-5 text-orange-600" />;
      default: return <Mail className="h-5 w-5 text-gray-600" />;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'Email': return 'bg-blue-100';
      case 'SMS': return 'bg-green-100';
      case 'Push': return 'bg-purple-100';
      case 'WhatsApp': return 'bg-green-100';
      case 'Multi-channel': return 'bg-orange-100';
      default: return 'bg-gray-100';
    }
  };

  if (showCampaignBuilder) {
    return (
      <CampaignBuilder
        campaignType={builderType}
        onBack={() => setShowCampaignBuilder(false)}
        onSave={(data) => {
          console.log('Sequence step saved:', data);
          setShowCampaignBuilder(false);
        }}
      />
    );
  }

  return (
    <div>
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Sequences</h1>
            <p className="mt-2 text-gray-600">Manage platform-wide automated sequences and templates</p>
          </div>
          <button 
            onClick={createNewSequence}
            className="flex items-center px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all duration-200"
          >
            <Plus className="h-4 w-4 mr-2" />
            Create New Sequence
          </button>
        </div>
      </div>

      {/* Sequence Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Total Sequences</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{sequences.length}</p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-blue-100">
              <Mail className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Active Sequences</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {sequences.filter(s => s.status === 'Active').length}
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
              <p className="text-sm text-gray-600 font-medium">Total Subscribers</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {sequences.reduce((sum, s) => sum + s.subscribers, 0).toLocaleString()}
              </p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-purple-100">
              <Users className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Avg. Open Rate</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {sequences.length > 0 
                  ? Math.round(sequences.reduce((sum, s) => sum + s.openRate, 0) / sequences.length)
                  : 0}%
              </p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-orange-100">
              <BarChart3 className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Sequences Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Platform Sequences</h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Sequence
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Steps
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Subscribers
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Performance
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {sequences.map((sequence) => (
                <tr key={sequence.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${getTypeColor(sequence.type)}`}>
                        {getTypeIcon(sequence.type)}
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{sequence.name}</div>
                        <div className="text-sm text-gray-500">{sequence.description}</div>
                        <div className="text-xs text-gray-400">By {sequence.author} • {sequence.category}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      sequence.status === 'Active' ? 'bg-green-100 text-green-800' :
                      sequence.status === 'Paused' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {sequence.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 text-gray-400 mr-1" />
                      <span className="text-sm text-gray-900">{sequence.steps} steps</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {sequence.subscribers.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      <div className="flex items-center space-x-4">
                        <div>
                          <span className="font-medium">{sequence.openRate}%</span>
                          <span className="text-xs text-gray-500 block">Open Rate</span>
                        </div>
                        <div>
                          <span className="font-medium">{sequence.clickRate}%</span>
                          <span className="text-xs text-gray-500 block">Click Rate</span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-2">
                      <div className="w-full bg-gray-200 rounded-full h-1.5">
                        <div 
                          className="bg-blue-600 h-1.5 rounded-full transition-all duration-500"
                          style={{ width: `${sequence.openRate}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => editSequence(sequence)}
                        className="text-blue-600 hover:text-blue-900"
                        title="Edit Sequence"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button 
                        onClick={() => duplicateSequence(sequence)}
                        className="text-purple-600 hover:text-purple-900"
                        title="Duplicate Sequence"
                      >
                        <Copy className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => toggleSequenceStatus(sequence.id)}
                        className={sequence.status === 'Active' ? 'text-yellow-600 hover:text-yellow-900' : 'text-green-600 hover:text-green-900'}
                        title={sequence.status === 'Active' ? 'Pause Sequence' : 'Activate Sequence'}
                      >
                        {sequence.status === 'Active' ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                      </button>
                      <button 
                        onClick={() => deleteSequence(sequence.id)}
                        className="text-red-600 hover:text-red-900"
                        title="Delete Sequence"
                      >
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

      {/* Sequence Type Selector Modal */}
      {showTypeSelector && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full mx-4">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Choose Sequence Type</h2>
              <button
                onClick={() => setShowTypeSelector(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {sequenceTypes.map((type) => {
                  const IconComponent = type.icon;
                  return (
                    <button
                      key={type.type}
                      onClick={() => selectSequenceType(type.type)}
                      className="p-6 border-2 border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-all duration-200 text-left"
                    >
                      <div className={`h-12 w-12 rounded-lg flex items-center justify-center ${type.color} mb-4`}>
                        <IconComponent className="h-6 w-6" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{type.name}</h3>
                      <p className="text-sm text-gray-600">{type.description}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sequence Builder Modal */}
      {showSequenceBuilder && (
        <div className="fixed inset-0 bg-white z-50">
          <div className="h-full flex flex-col">
            <div className="bg-white border-b border-gray-200 px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => {
                      setShowSequenceBuilder(false);
                      setEditingSequence(null);
                    }}
                    className="flex items-center text-gray-600 hover:text-gray-900"
                  >
                    ← Back to Sequences
                  </button>
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                      {editingSequence ? `Edit ${editingSequence.name}` : `Create ${selectedSequenceType.charAt(0).toUpperCase() + selectedSequenceType.slice(1)} Sequence`}
                    </h1>
                    <p className="text-sm text-gray-500">Build your automated sequence</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => {
                      setShowSequenceBuilder(false);
                      setEditingSequence(null);
                    }}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                    <Save className="h-4 w-4 mr-2" />
                    Save Sequence
                  </button>
                </div>
              </div>
            </div>

            <div className="flex-1 p-6 bg-gray-50">
              <div className="bg-white rounded-lg p-6 h-full">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Sequence Builder</h3>
                <p className="text-gray-600">Advanced sequence builder coming soon. Use the campaign builders for now.</p>
                
                <div className="mt-6">
                  <button
                    onClick={() => {
                      setBuilderType(selectedSequenceType);
                      setShowCampaignBuilder(true);
                    }}
                    className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Sequence Step
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminSequences;