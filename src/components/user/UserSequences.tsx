import React, { useState } from 'react';
import { 
  GitBranch, Plus, Play, Pause, Edit, Trash2, Clock, Users, 
  BarChart3, Calendar, Filter, Zap, Copy, Eye, Target, Bot, 
  Save, X, Mail, MessageSquare, Bell, Phone, Settings, ArrowRight,
  CheckCircle, AlertCircle, Send, FileText, Layout, ShoppingCart,
  Tag, Gift, Database
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import CampaignBuilder from './campaigns/CampaignBuilder';

const UserSequences = () => {
  const { user, hasPermission } = useAuth();
  const [showSequenceBuilder, setShowSequenceBuilder] = useState(false);
  const [showTypeSelector, setShowTypeSelector] = useState(false);
  const [showListSelector, setShowListSelector] = useState(false);
  const [showStepTypeSelector, setShowStepTypeSelector] = useState(false);
  const [showTemplateSelector, setShowTemplateSelector] = useState(false);
  const [showDelaySelector, setShowDelaySelector] = useState(false);
  const [showEventSelector, setShowEventSelector] = useState(false);
  const [selectedSequenceType, setSelectedSequenceType] = useState('');
  const [selectedList, setSelectedList] = useState('');
  const [selectedStepType, setSelectedStepType] = useState('');
  const [selectedDelay, setSelectedDelay] = useState({ amount: 1, unit: 'days' });
  const [selectedEvent, setSelectedEvent] = useState('');
  const [showCampaignBuilder, setShowCampaignBuilder] = useState(false);
  const [builderType, setBuilderType] = useState('email');
  const [editingSequence, setEditingSequence] = useState(null);
  const [currentSequence, setCurrentSequence] = useState(null);
  const [pendingStep, setPendingStep] = useState(null);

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
      author: 'You',
      category: 'Onboarding',
      targetList: 'All Subscribers',
      sequenceSteps: [
        { id: 1, type: 'email', template: 'Welcome Email', delay: 0 },
        { id: 2, type: 'email', template: 'Getting Started Guide', delay: 1 },
        { id: 3, type: 'email', template: 'Feature Highlights', delay: 3 },
        { id: 4, type: 'email', template: 'Success Stories', delay: 7 },
        { id: 5, type: 'email', template: 'Feedback Request', delay: 14 }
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
      author: 'You',
      category: 'E-commerce',
      targetList: 'Abandoned Cart',
      sequenceSteps: [
        { id: 1, type: 'email', template: 'Cart Reminder', delay: 1 },
        { id: 2, type: 'sms', template: 'Flash Sale SMS', delay: 24 },
        { id: 3, type: 'email', template: 'Final Chance', delay: 72 }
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
      author: 'You',
      category: 'Marketing',
      targetList: 'Push Enabled',
      sequenceSteps: [
        { id: 1, type: 'push', template: 'Product Teaser', delay: 0 },
        { id: 2, type: 'push', template: 'Launch Announcement', delay: 7 },
        { id: 3, type: 'push', template: 'Feature Highlights', delay: 14 },
        { id: 4, type: 'push', template: 'Customer Reviews', delay: 21 }
      ]
    }
  ]);

  const [availableLists] = useState([
    { id: '1', name: 'All Subscribers', contactCount: 12847, type: 'dynamic' },
    { id: '2', name: 'VIP Customers', contactCount: 234, type: 'dynamic' },
    { id: '3', name: 'New Users', contactCount: 892, type: 'dynamic' },
    { id: '4', name: 'Inactive Users', contactCount: 456, type: 'dynamic' },
    { id: '5', name: 'SMS Subscribers', contactCount: 5623, type: 'dynamic' },
    { id: '6', name: 'Push Enabled', contactCount: 8934, type: 'dynamic' },
    { id: '7', name: 'WhatsApp Contacts', contactCount: 4567, type: 'dynamic' },
    { id: '8', name: 'Abandoned Cart', contactCount: 156, type: 'dynamic' },
    { id: '9', name: 'High Value Customers', contactCount: 345, type: 'dynamic' },
    { id: '10', name: 'Email Engaged', contactCount: 2341, type: 'dynamic' }
  ]);

  const delayOptions = [
    { amount: 0, unit: 'immediate', label: 'Send Immediately' },
    { amount: 1, unit: 'hours', label: '1 Hour' },
    { amount: 2, unit: 'hours', label: '2 Hours' },
    { amount: 6, unit: 'hours', label: '6 Hours' },
    { amount: 12, unit: 'hours', label: '12 Hours' },
    { amount: 1, unit: 'days', label: '1 Day' },
    { amount: 2, unit: 'days', label: '2 Days' },
    { amount: 3, unit: 'days', label: '3 Days' },
    { amount: 7, unit: 'days', label: '1 Week' },
    { amount: 14, unit: 'days', label: '2 Weeks' },
    { amount: 30, unit: 'days', label: '1 Month' },
    { amount: 'custom', unit: 'custom', label: 'Custom Delay' }
  ];

  const eventConditions = [
    { id: 'email_opened', name: 'Email Opened', description: 'When recipient opens any email', icon: Mail },
    { id: 'link_clicked', name: 'Link Clicked', description: 'When recipient clicks any link', icon: Target },
    { id: 'purchase_made', name: 'Purchase Made', description: 'When recipient makes a purchase', icon: ShoppingCart },
    { id: 'form_submitted', name: 'Form Submitted', description: 'When recipient submits a form', icon: FileText },
    { id: 'tag_added', name: 'Tag Added', description: 'When a specific tag is added', icon: Tag },
    { id: 'page_visited', name: 'Page Visited', description: 'When recipient visits a specific page', icon: Eye },
    { id: 'cart_abandoned', name: 'Cart Abandoned', description: 'When recipient abandons shopping cart', icon: ShoppingCart },
    { id: 'subscription_changed', name: 'Subscription Changed', description: 'When subscription status changes', icon: Settings },
    { id: 'birthday', name: 'Birthday', description: 'On recipient\'s birthday', icon: Gift },
    { id: 'anniversary', name: 'Anniversary', description: 'On signup anniversary', icon: Calendar },
    { id: 'inactivity', name: 'Inactivity Period', description: 'After period of no activity', icon: Clock },
    { id: 'custom_field', name: 'Custom Field Change', description: 'When custom field value changes', icon: Database }
  ];

  const [availableTemplates] = useState([
    // Email Templates
    { id: 'welcome-email', name: 'Welcome Email', type: 'email', category: 'Welcome', usage: 45 },
    { id: 'getting-started', name: 'Getting Started Guide', type: 'email', category: 'Onboarding', usage: 32 },
    { id: 'feature-highlights', name: 'Feature Highlights', type: 'email', category: 'Product', usage: 28 },
    { id: 'success-stories', name: 'Success Stories', type: 'email', category: 'Social Proof', usage: 19 },
    { id: 'feedback-request', name: 'Feedback Request', type: 'email', category: 'Engagement', usage: 15 },
    { id: 'cart-reminder', name: 'Cart Reminder', type: 'email', category: 'E-commerce', usage: 67 },
    { id: 'final-chance', name: 'Final Chance', type: 'email', category: 'E-commerce', usage: 43 },
    { id: 'newsletter', name: 'Newsletter Template', type: 'email', category: 'Content', usage: 89 },
    
    // SMS Templates
    { id: 'welcome-sms', name: 'Welcome SMS', type: 'sms', category: 'Welcome', usage: 23 },
    { id: 'flash-sale-sms', name: 'Flash Sale SMS', type: 'sms', category: 'Promotional', usage: 56 },
    { id: 'appointment-reminder', name: 'Appointment Reminder', type: 'sms', category: 'Reminder', usage: 34 },
    { id: 'order-update-sms', name: 'Order Update SMS', type: 'sms', category: 'Transactional', usage: 78 },
    
    // Push Templates
    { id: 'product-teaser', name: 'Product Teaser', type: 'push', category: 'Product', usage: 41 },
    { id: 'launch-announcement', name: 'Launch Announcement', type: 'push', category: 'Product', usage: 35 },
    { id: 'welcome-push', name: 'Welcome Push', type: 'push', category: 'Welcome', usage: 29 },
    { id: 'new-feature-push', name: 'New Feature Push', type: 'push', category: 'Product', usage: 22 },
    
    // WhatsApp Templates
    { id: 'welcome-whatsapp', name: 'Welcome WhatsApp', type: 'whatsapp', category: 'Welcome', usage: 18 },
    { id: 'order-update-whatsapp', name: 'Order Update WhatsApp', type: 'whatsapp', category: 'Transactional', usage: 31 },
    { id: 'support-whatsapp', name: 'Support WhatsApp', type: 'whatsapp', category: 'Support', usage: 25 },
    { id: 'promotional-whatsapp', name: 'Promotional WhatsApp', type: 'whatsapp', category: 'Promotional', usage: 14 }
  ]);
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
    },
    {
      type: 'multi-channel',
      name: 'Multi-Channel Sequence',
      icon: BarChart3,
      description: 'Combine email, SMS, push, and WhatsApp in one sequence',
      color: 'bg-orange-100 text-orange-600'
    }
  ];

  const createNewSequence = () => {
    setShowTypeSelector(true);
  };

  const selectSequenceType = (type) => {
    setSelectedSequenceType(type);
    setShowTypeSelector(false);
    setShowListSelector(true);
  };

  const selectTargetList = (listId) => {
    setSelectedList(listId);
    setShowListSelector(false);
    
    // Create new sequence object
    const newSequence = {
      id: Date.now(),
      name: `New ${selectedSequenceType.charAt(0).toUpperCase() + selectedSequenceType.slice(1)} Sequence`,
      type: selectedSequenceType,
      status: 'Draft',
      steps: 0,
      subscribers: 0,
      openRate: 0,
      clickRate: 0,
      created: new Date().toISOString().split('T')[0],
      description: `Automated ${selectedSequenceType} sequence`,
      author: 'You',
      category: 'Custom',
      targetList: availableLists.find(l => l.id === listId)?.name || 'Unknown',
      sequenceSteps: []
    };
    
    setCurrentSequence(newSequence);
    setShowSequenceBuilder(true);
  };

  const addSequenceStep = () => {
    setShowStepTypeSelector(true);
  };

  const selectStepType = (stepType) => {
    setSelectedStepType(stepType);
    setShowStepTypeSelector(false);
    setShowTemplateSelector(true);
  };

  const selectTemplate = (template) => {
    setShowTemplateSelector(false);
    
    // Store template info and show delay selector
    setPendingStep({
      type: selectedStepType,
      template: template.name,
      templateId: template.id
    });
    
    // If it's the first step, skip delay and event selection
    if (currentSequence?.sequenceSteps.length === 0) {
      addStepToSequence({
        type: selectedStepType,
        template: template.name,
        templateId: template.id,
        delay: { amount: 0, unit: 'immediate' },
        event: null
      });
    } else {
      setShowDelaySelector(true);
    }
  };

  const selectDelay = (delay) => {
    setSelectedDelay(delay);
    setShowDelaySelector(false);
    
    if (delay.amount === 0 || delay.unit === 'immediate') {
      // No event condition for immediate steps
      addStepToSequence({
        ...pendingStep,
        delay,
        event: null
      });
    } else {
      setShowEventSelector(true);
    }
  };

  const selectEvent = (event) => {
    setSelectedEvent(event);
    setShowEventSelector(false);
    
    addStepToSequence({
      ...pendingStep,
      delay: selectedDelay,
      event: event || null
    });
  };

  const addStepToSequence = (stepData) => {
    const newStep = {
      id: Date.now(),
      ...stepData
    };
    
    const updatedSequence = {
      ...currentSequence,
      sequenceSteps: [...(currentSequence?.sequenceSteps || []), newStep],
      steps: (currentSequence?.steps || 0) + 1
    };
    
    setCurrentSequence(updatedSequence);
    setPendingStep(null);
    setSelectedStepType('');
    setSelectedDelay({ amount: 1, unit: 'days' });
    setSelectedEvent('');
  };

  const createNewTemplate = () => {
    setShowTemplateSelector(false);
    setBuilderType(selectedStepType);
    // Scroll to top when opening builder
    window.scrollTo(0, 0);
    setShowCampaignBuilder(true);
  };

  const saveSequence = () => {
    if (currentSequence) {
      setSequences([...sequences, currentSequence]);
      setShowSequenceBuilder(false);
      setCurrentSequence(null);
      setSelectedList('');
      setSelectedSequenceType('');
    }
  };

  const editSequence = (sequence) => {
    setEditingSequence(sequence);
    setCurrentSequence(sequence);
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
      case 'multi-channel': return <BarChart3 className="h-5 w-5 text-orange-600" />;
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
      case 'multi-channel': return 'bg-orange-100';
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
          
          // Add the created template to current sequence
          if (currentSequence && selectedStepType) {
            const newStep = {
              id: Date.now(),
              type: selectedStepType,
              template: data.name || `New ${selectedStepType} Template`,
              templateId: `template-${Date.now()}`,
              delay: currentSequence.sequenceSteps.length === 0 ? 0 : 1
            };
            
            const updatedSequence = {
              ...currentSequence,
              sequenceSteps: [...currentSequence.sequenceSteps, newStep],
              steps: currentSequence.steps + 1
            };
            
            setCurrentSequence(updatedSequence);
            setSelectedStepType('');
          }
        }}
      />
    );
  }

  return (
    <div>
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Sequences</h1>
            <p className="mt-2 text-gray-600">Create and manage automated message sequences</p>
          </div>
          {hasPermission('sequences.create') && (
            <button 
              onClick={createNewSequence}
              className="flex items-center px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all duration-200"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Sequence
            </button>
          )}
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
              <GitBranch className="h-6 w-6 text-blue-600" />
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
          <h2 className="text-lg font-semibold text-gray-900">Your Sequences</h2>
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
                      {sequence.openRate}% open
                    </div>
                    <div className="text-sm text-gray-500">
                      {sequence.clickRate}% click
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

      {/* List Selector Modal */}
      {showListSelector && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl max-w-3xl w-full mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Select Target Audience</h2>
              <button
                onClick={() => setShowListSelector(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>

            <div className="p-6">
              <p className="text-gray-600 mb-6">
                Choose which contact list or segment will receive this {selectedSequenceType} sequence.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {availableLists
                  .filter(list => {
                    // Filter lists based on sequence type
                    if (selectedSequenceType === 'sms') return list.name.toLowerCase().includes('sms') || list.name === 'All Subscribers';
                    if (selectedSequenceType === 'push') return list.name.toLowerCase().includes('push') || list.name === 'All Subscribers';
                    if (selectedSequenceType === 'whatsapp') return list.name.toLowerCase().includes('whatsapp') || list.name === 'All Subscribers';
                    return true; // Email and multi-channel can use all lists
                  })
                  .map((list) => (
                    <button
                      key={list.id}
                      onClick={() => selectTargetList(list.id)}
                      className="p-4 border-2 border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-all duration-200 text-left"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{list.name}</h3>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          list.type === 'dynamic' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                        }`}>
                          {list.type}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Users className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600">{list.contactCount.toLocaleString()} contacts</span>
                        </div>
                        <ArrowRight className="h-4 w-4 text-blue-600" />
                      </div>
                    </button>
                  ))}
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
                      setCurrentSequence(null);
                      setSelectedList('');
                      setSelectedSequenceType('');
                    }}
                    className="flex items-center text-gray-600 hover:text-gray-900"
                  >
                    ← Back to Sequences
                  </button>
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                      {editingSequence ? `Edit ${editingSequence.name}` : currentSequence?.name || 'New Sequence'}
                    </h1>
                    <p className="text-sm text-gray-500">
                      Target: {currentSequence?.targetList} • Type: {selectedSequenceType}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => {
                      setShowSequenceBuilder(false);
                      setEditingSequence(null);
                      setCurrentSequence(null);
                    }}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={saveSequence}
                    className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    <Save className="h-4 w-4 mr-2" />
                    Save Sequence
                  </button>
                </div>
              </div>
            </div>

            <div className="flex-1 p-6 bg-gray-50">
              <div className="bg-white rounded-lg p-6 h-full">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Sequence Steps</h3>
                    <p className="text-gray-600">Build your automated sequence step by step</p>
                  </div>
                  <button
                    onClick={addSequenceStep}
                    className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Step
                  </button>
                </div>

                {/* Sequence Steps List */}
                {currentSequence?.sequenceSteps && currentSequence.sequenceSteps.length > 0 ? (
                  <div className="space-y-4">
                    {currentSequence.sequenceSteps.map((step, index) => (
                      <div key={step.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="h-10 w-10 bg-blue-100 rounded-lg flex items-center justify-center">
                              <span className="text-blue-600 font-bold">{index + 1}</span>
                            </div>
                            <div>
                              <div className="flex items-center space-x-2">
                                {getTypeIcon(step.type.charAt(0).toUpperCase() + step.type.slice(1))}
                                <h4 className="font-medium text-gray-900">{step.template}</h4>
                              </div>
                              <p className="text-sm text-gray-500 capitalize">
                                {step.type} • {step.delay?.amount === 0 || step.delay?.unit === 'immediate' ? 'Immediate' : 
                                  `${step.delay?.amount} ${step.delay?.unit} delay`}
                                {step.event && ` • Triggered by: ${eventConditions.find(e => e.id === step.event)?.name || step.event}`}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <button className="text-blue-600 hover:text-blue-900">
                              <Edit className="h-4 w-4" />
                            </button>
                            <button className="text-red-600 hover:text-red-900">
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                        
                        {index < currentSequence.sequenceSteps.length - 1 && (
                          <div className="flex justify-center mt-4">
                            <div className="flex items-center space-x-2 text-gray-400">
                              <div className="w-px h-8 bg-gray-300"></div>
                              <Clock className="h-4 w-4" />
                              <span className="text-xs">
                                {currentSequence.sequenceSteps[index + 1].delay} day delay
                              </span>
                              <div className="w-px h-8 bg-gray-300"></div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <GitBranch className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <h4 className="text-lg font-medium text-gray-900 mb-2">No Steps Added Yet</h4>
                    <p className="text-gray-600 mb-6">Start building your sequence by adding the first step</p>
                    <button
                      onClick={addSequenceStep}
                      className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 mx-auto"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Add First Step
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Step Type Selector Modal */}
      {showStepTypeSelector && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full mx-4">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Choose Step Type</h2>
              <button
                onClick={() => setShowStepTypeSelector(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>

            <div className="p-6">
              <p className="text-gray-600 mb-6">
                What type of message do you want to send in this step?
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedSequenceType === 'multi-channel' ? (
                  // Show all types for multi-channel
                  sequenceTypes.slice(0, 4).map((type) => {
                    const IconComponent = type.icon;
                    return (
                      <button
                        key={type.type}
                        onClick={() => selectStepType(type.type)}
                        className="p-4 border-2 border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-all duration-200 text-left"
                      >
                        <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${type.color} mb-3`}>
                          <IconComponent className="h-5 w-5" />
                        </div>
                        <h3 className="text-md font-semibold text-gray-900 mb-1">{type.name.replace(' Sequence', '')}</h3>
                        <p className="text-sm text-gray-600">{type.description}</p>
                      </button>
                    );
                  })
                ) : (
                  // Show only the selected sequence type
                  (() => {
                    const type = sequenceTypes.find(t => t.type === selectedSequenceType);
                    if (!type) return null;
                    const IconComponent = type.icon;
                    return (
                      <div className="md:col-span-2">
                        <button
                          onClick={() => selectStepType(selectedSequenceType)}
                          className="w-full p-6 border-2 border-blue-300 bg-blue-50 rounded-xl text-left"
                        >
                          <div className={`h-12 w-12 rounded-lg flex items-center justify-center ${type.color} mb-4`}>
                            <IconComponent className="h-6 w-6" />
                          </div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">{type.name.replace(' Sequence', '')} Step</h3>
                          <p className="text-sm text-gray-600">{type.description}</p>
                        </button>
                      </div>
                    );
                  })()
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Template Selector Modal */}
      {showTemplateSelector && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl max-w-4xl w-full mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">
                Select {selectedStepType.charAt(0).toUpperCase() + selectedStepType.slice(1)} Template
              </h2>
              <button
                onClick={() => setShowTemplateSelector(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                {availableTemplates
                  .filter(template => template.type === selectedStepType)
                  .map((template) => (
                    <div
                      key={template.id}
                      className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 hover:bg-blue-50 cursor-pointer transition-all group"
                      onClick={() => selectTemplate(template)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-medium text-gray-900 group-hover:text-blue-900">{template.name}</h3>
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                          {template.usage} uses
                        </span>
                      </div>
                      <span className="text-xs text-blue-600">{template.category}</span>
                    </div>
                  ))}
              </div>

              <div className="border-t border-gray-200 pt-4">
                <button
                  onClick={createNewTemplate}
                  className="w-full flex items-center justify-center px-4 py-3 border-2 border-dashed border-gray-300 text-gray-600 rounded-lg hover:border-blue-300 hover:text-blue-600 transition-all"
                >
                  <Plus className="h-5 w-5 mr-2" />
                  Create New {selectedStepType.charAt(0).toUpperCase() + selectedStepType.slice(1)} Template
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delay Selector Modal */}
      {showDelaySelector && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full mx-4">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Set Step Delay</h2>
              <button
                onClick={() => setShowDelaySelector(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>

            <div className="p-6">
              <p className="text-gray-600 mb-6">
                How long should we wait before sending this step?
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {delayOptions.map((delay) => (
                  <button
                    key={`${delay.amount}-${delay.unit}`}
                    onClick={() => selectDelay(delay)}
                    className="p-4 border-2 border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-all duration-200 text-left"
                  >
                    <div className="flex items-center space-x-3">
                      <Clock className="h-6 w-6 text-blue-600" />
                      <div>
                        <h3 className="font-medium text-gray-900">{delay.label}</h3>
                        {delay.amount === 'custom' && (
                          <p className="text-sm text-gray-500">Set custom delay amount</p>
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
              
              <div className="mt-6 bg-blue-50 rounded-lg p-4">
                <h4 className="font-medium text-blue-900 mb-2">💡 Delay Best Practices</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• First step should be immediate for welcome sequences</li>
                  <li>• 1-3 days works well for nurture sequences</li>
                  <li>• 1-24 hours for cart abandonment recovery</li>
                  <li>• 7+ days for re-engagement campaigns</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Event Condition Selector Modal */}
      {showEventSelector && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl max-w-3xl w-full mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Add Event Condition (Optional)</h2>
              <button
                onClick={() => setShowEventSelector(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>

            <div className="p-6">
              <p className="text-gray-600 mb-6">
                Optionally wait for a specific event before sending this step. If no event is selected, the step will send after the delay period.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <button
                  onClick={() => selectEvent(null)}
                  className="p-4 border-2 border-blue-300 bg-blue-50 rounded-xl text-left"
                >
                  <div className="flex items-center space-x-3">
                    <Clock className="h-6 w-6 text-blue-600" />
                    <div>
                      <h3 className="font-medium text-gray-900">No Event Condition</h3>
                      <p className="text-sm text-gray-500">Send after delay period only</p>
                    </div>
                  </div>
                </button>
                
                {eventConditions.map((event) => {
                  const IconComponent = event.icon;
                  return (
                    <button
                      key={event.id}
                      onClick={() => selectEvent(event.id)}
                      className="p-4 border-2 border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-all duration-200 text-left"
                    >
                      <div className="flex items-center space-x-3">
                        <IconComponent className="h-6 w-6 text-purple-600" />
                        <div>
                          <h3 className="font-medium text-gray-900">{event.name}</h3>
                          <p className="text-sm text-gray-500">{event.description}</p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
              
              <div className="bg-purple-50 rounded-lg p-4">
                <h4 className="font-medium text-purple-900 mb-2">🎯 Event-Based Sequences</h4>
                <ul className="text-sm text-purple-800 space-y-1">
                  <li>• Event conditions make sequences more targeted and relevant</li>
                  <li>• If event doesn't occur, step sends after maximum delay period</li>
                  <li>• Combine delays with events for optimal timing</li>
                  <li>• Events help increase engagement and conversion rates</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
                

export default UserSequences;