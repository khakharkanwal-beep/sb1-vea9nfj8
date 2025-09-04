import React, { useState } from 'react';
import { ArrowLeft, Save, Send, Eye, Calendar, Users, Target, Settings, Bot, Wand2, TestTube, CheckCircle } from 'lucide-react';
import EmailBuilder from './EmailBuilder';
import SMSBuilder from './SMSBuilder';
import PushBuilder from './PushBuilder';
import WhatsAppBuilder from './WhatsAppBuilder';

interface CampaignBuilderProps {
  campaignType: 'email' | 'sms' | 'push' | 'whatsapp';
  onBack: () => void;
  onSave: (campaign: any) => void;
  existingCampaign?: any;
}

const CampaignBuilder: React.FC<CampaignBuilderProps> = ({ 
  campaignType, 
  onBack, 
  onSave, 
  existingCampaign 
}) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [campaignData, setCampaignData] = useState({
    name: existingCampaign?.name || '',
    subject: existingCampaign?.subject || '',
    content: existingCampaign?.content || '',
    audience: existingCampaign?.audience || 'all',
    schedule: existingCampaign?.schedule || 'now',
    scheduledDate: existingCampaign?.scheduledDate || '',
    scheduledTime: existingCampaign?.scheduledTime || '',
    selectedList: existingCampaign?.selectedList || '',
    fromName: existingCampaign?.fromName || 'RetentionPro',
    fromEmail: existingCampaign?.fromEmail || 'noreply@retentionpro.com',
    replyTo: existingCampaign?.replyTo || '',
    preheader: existingCampaign?.preheader || '',
    testMode: false,
    abTest: false,
    trackingEnabled: true
  });

  const [availableLists] = useState([
    { id: '1', name: 'All Subscribers', contactCount: 12847, type: 'dynamic' },
    { id: '2', name: 'VIP Customers', contactCount: 234, type: 'dynamic' },
    { id: '3', name: 'New Users', contactCount: 892, type: 'dynamic' },
    { id: '4', name: 'Inactive Users', contactCount: 456, type: 'dynamic' },
    { id: '5', name: 'SMS Subscribers', contactCount: 5623, type: 'dynamic' },
    { id: '6', name: 'Push Enabled', contactCount: 8934, type: 'dynamic' },
    { id: '7', name: 'WhatsApp Contacts', contactCount: 4567, type: 'dynamic' }
  ]);

  const steps = [
    { id: 1, name: 'Setup', description: 'Campaign details and audience' },
    { id: 2, name: 'Design', description: 'Create your message content' },
    { id: 3, name: 'Schedule', description: 'Set delivery timing' },
    { id: 4, name: 'Review', description: 'Review and send' }
  ];

  const createNewTemplate = () => {
    setShowTemplateSelector(false);
    // Scroll to top when opening builder
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
    
    // Navigate to appropriate builder based on action type
    const builderRoutes = {
    };
  };

  const handleSave = (isDraft = true) => {
    const campaign = {
      ...campaignData,
      type: campaignType,
      status: isDraft ? 'draft' : 'active',
      created: new Date().toISOString(),
      id: existingCampaign?.id || `campaign-${Date.now()}`
    };
    onSave(campaign);
  };

  const handleSend = () => {
    const recipientCount = availableLists.find(l => l.id === campaignData.selectedList)?.contactCount || 0;
    
    // Validate required fields
    if (!campaignData.name || !campaignData.selectedList) {
      alert('Please fill in all required fields.');
      setCurrentStep(1);
      return;
    }
    
    if (campaignType === 'email' && !campaignData.subject) {
      alert('Please enter an email subject line.');
      setCurrentStep(1);
      return;
    }
    
    if (!campaignData.content && !campaignData.html) {
      alert('Please create your message content.');
      setCurrentStep(2);
      return;
    }

    // Handle test mode
    if (campaignData.testMode) {
      if (window.confirm(`Send test ${campaignType} campaign to test contacts?`)) {
        // Simulate sending test campaign
        setTimeout(() => {
          alert(`✅ Test ${campaignType} campaign sent successfully to test contacts!`);
          onSave({
            ...campaignData,
            type: campaignType,
            status: 'test_sent',
            created: new Date().toISOString(),
            sentAt: new Date().toISOString(),
            testRecipients: 5,
            id: existingCampaign?.id || `campaign-${Date.now()}`
          });
        }, 1500);
      }
      return;
    }
    
    // Handle immediate send
    if (campaignData.schedule === 'now') {
      if (window.confirm(`Send ${campaignType} campaign to ${recipientCount.toLocaleString()} recipients now?`)) {
        // Show sending progress
        const sendingAlert = setTimeout(() => {
          alert(`✅ ${campaignType.charAt(0).toUpperCase() + campaignType.slice(1)} campaign sent successfully to ${recipientCount.toLocaleString()} recipients!`);
        }, 2000);
        
        // Save campaign as sending
        onSave({
          ...campaignData,
          type: campaignType,
          status: 'sending',
          created: new Date().toISOString(),
          sentAt: new Date().toISOString(),
          recipients: recipientCount,
          id: existingCampaign?.id || `campaign-${Date.now()}`
        });
        
        // Update to sent after delay
        setTimeout(() => {
          onSave({
            ...campaignData,
            type: campaignType,
            status: 'sent',
            created: new Date().toISOString(),
            sentAt: new Date().toISOString(),
            recipients: recipientCount,
            delivered: Math.floor(recipientCount * 0.98),
            opened: Math.floor(recipientCount * 0.25),
            clicked: Math.floor(recipientCount * 0.08),
            id: existingCampaign?.id || `campaign-${Date.now()}`
          });
        }, 3000);
      }
      return;
    }
    
    // Handle scheduled send
    if (campaignData.schedule === 'scheduled') {
      if (!campaignData.scheduledDate || !campaignData.scheduledTime) {
        alert('Please select a date and time for scheduling.');
        setCurrentStep(3);
        return;
      }
      
      const scheduleDateTime = new Date(`${campaignData.scheduledDate}T${campaignData.scheduledTime}`);
      const now = new Date();
      
      if (scheduleDateTime <= now) {
        alert('Scheduled time must be in the future.');
        setCurrentStep(3);
        return;
      }
      
      if (window.confirm(`Schedule ${campaignType} campaign for ${scheduleDateTime.toLocaleString()}?`)) {
        alert(`✅ ${campaignType.charAt(0).toUpperCase() + campaignType.slice(1)} campaign scheduled successfully for ${scheduleDateTime.toLocaleString()}`);
        
        onSave({
          ...campaignData,
          type: campaignType,
          status: 'scheduled',
          created: new Date().toISOString(),
          scheduledFor: scheduleDateTime.toISOString(),
          recipients: recipientCount,
          id: existingCampaign?.id || `campaign-${Date.now()}`
        });
      }
      return;
    }
    
    // Handle AI optimized send
    if (campaignData.schedule === 'optimized') {
      if (window.confirm(`Set up AI optimized delivery for ${recipientCount.toLocaleString()} recipients?`)) {
        alert(`✅ AI optimization enabled! Campaign will be sent at optimal times for each contact over the next 24 hours.`);
        
        onSave({
          ...campaignData,
          type: campaignType,
          status: 'ai_optimizing',
          created: new Date().toISOString(),
          recipients: recipientCount,
          optimizationStarted: new Date().toISOString(),
          id: existingCampaign?.id || `campaign-${Date.now()}`
        });
      }
      return;
    }
  };

  const handleSendOld = () => {
    const campaign = {
      ...campaignData,
      type: campaignType,
      status: campaignData.schedule === 'now' ? 'sending' : 'scheduled',
      created: new Date().toISOString(),
      id: existingCampaign?.id || `campaign-${Date.now()}`,
      scheduledFor: campaignData.schedule === 'scheduled' ? 
        `${campaignData.scheduledDate}T${campaignData.scheduledTime}:00Z` : null
    };
    
    // Show confirmation for immediate send
    if (campaignData.schedule === 'now') {
      const recipientCount = availableLists.find(l => l.id === campaignData.selectedList)?.contactCount || 0;
      if (window.confirm(`Send campaign to ${recipientCount.toLocaleString()} recipients now?`)) {
        onSave(campaign);
      }
    } else {
      onSave(campaign);
    }
  };

  const getTitle = () => {
    const titles = {
      email: 'Email Campaign Builder',
      sms: 'SMS Campaign Builder', 
      push: 'Push Notification Builder',
      whatsapp: 'WhatsApp Message Builder'
    };
    return titles[campaignType];
  };

  const getIcon = () => {
    const icons = {
      email: '✉️',
      sms: '💬',
      push: '🔔',
      whatsapp: '📱'
    };
    return icons[campaignType];
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">{getIcon()}</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{getTitle()}</h2>
              <p className="text-gray-600">Set up your campaign details and select your audience</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Campaign Details</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Campaign Name *
                  </label>
                  <input
                    type="text"
                    value={campaignData.name}
                    onChange={(e) => setCampaignData({ ...campaignData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder={`Enter your ${campaignType} campaign name`}
                  />
                </div>

                {campaignType === 'email' && (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          From Name
                        </label>
                        <input
                          type="text"
                          value={campaignData.fromName}
                          onChange={(e) => setCampaignData({ ...campaignData, fromName: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="Your Company Name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          From Email
                        </label>
                        <input
                          type="email"
                          value={campaignData.fromEmail}
                          onChange={(e) => setCampaignData({ ...campaignData, fromEmail: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="noreply@yourcompany.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Subject Line *
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          value={campaignData.subject}
                          onChange={(e) => setCampaignData({ ...campaignData, subject: e.target.value })}
                          className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="Enter your email subject line"
                        />
                        <button
                          className="absolute right-3 top-3 text-purple-600 hover:text-purple-800"
                          title="Generate with AI"
                        >
                          <Bot className="h-5 w-5" />
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Preheader Text
                      </label>
                      <input
                        type="text"
                        value={campaignData.preheader}
                        onChange={(e) => setCampaignData({ ...campaignData, preheader: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Preview text that appears after subject line"
                      />
                    </div>
                  </>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Audience *
                  </label>
                  <select
                    value={campaignData.selectedList}
                    onChange={(e) => setCampaignData({ ...campaignData, selectedList: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Choose your audience...</option>
                    {availableLists
                      .filter(list => {
                        if (campaignType === 'sms') return list.name.toLowerCase().includes('sms') || list.name === 'All Subscribers';
                        if (campaignType === 'push') return list.name.toLowerCase().includes('push') || list.name === 'All Subscribers';
                        if (campaignType === 'whatsapp') return list.name.toLowerCase().includes('whatsapp') || list.name === 'All Subscribers';
                        return true; // Email can use all lists
                      })
                      .map(list => (
                        <option key={list.id} value={list.id}>
                          {list.name} ({list.contactCount.toLocaleString()} contacts)
                        </option>
                      ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="flex justify-between">
              <button
                onClick={onBack}
                className="flex items-center px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Campaigns
              </button>
              <button
                onClick={() => setCurrentStep(2)}
                disabled={!campaignData.name || !campaignData.selectedList || (campaignType === 'email' && !campaignData.subject)}
                className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next: Design Content
                <ArrowLeft className="h-4 w-4 ml-2 rotate-180" />
              </button>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="h-full">
            {campaignType === 'email' && (
              <EmailBuilder 
                data={campaignData} 
                onChange={setCampaignData}
                isFullScreen={true}
              />
            )}
            {campaignType === 'sms' && (
              <SMSBuilder 
                data={campaignData} 
                onChange={setCampaignData}
                isFullScreen={true}
              />
            )}
            {campaignType === 'push' && (
              <PushBuilder 
                data={campaignData} 
                onChange={setCampaignData}
                isFullScreen={true}
              />
            )}
            {campaignType === 'whatsapp' && (
              <WhatsAppBuilder 
                data={campaignData} 
                onChange={setCampaignData}
                isFullScreen={true}
              />
            )}
          </div>
        );

      case 3:
        return (
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="text-center mb-8">
              <Calendar className="h-16 w-16 text-blue-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Schedule Your Campaign</h2>
              <p className="text-gray-600">Choose when to send your {campaignType} campaign</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-4">
                    When would you like to send this campaign?
                  </label>
                  <div className="space-y-3">
                    <label className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-blue-300 cursor-pointer">
                      <input
                        type="radio"
                        name="schedule"
                        value="now"
                        checked={campaignData.schedule === 'now'}
                        onChange={(e) => setCampaignData({ ...campaignData, schedule: e.target.value })}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                      />
                      <div className="ml-3">
                        <div className="font-medium text-gray-900">Send Now</div>
                        <div className="text-sm text-gray-500">Campaign will be sent immediately</div>
                      </div>
                    </label>

                    <label className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-blue-300 cursor-pointer">
                      <input
                        type="radio"
                        name="schedule"
                        value="scheduled"
                        checked={campaignData.schedule === 'scheduled'}
                        onChange={(e) => setCampaignData({ ...campaignData, schedule: e.target.value })}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                      />
                      <div className="ml-3">
                        <div className="font-medium text-gray-900">Schedule for Later</div>
                        <div className="text-sm text-gray-500">Choose a specific date and time</div>
                      </div>
                    </label>

                    <label className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-blue-300 cursor-pointer">
                      <input
                        type="radio"
                        name="schedule"
                        value="optimized"
                        checked={campaignData.schedule === 'optimized'}
                        onChange={(e) => setCampaignData({ ...campaignData, schedule: e.target.value })}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                      />
                      <div className="ml-3 flex-1">
                        <div className="flex items-center">
                          <div className="font-medium text-gray-900">AI Optimized Timing</div>
                          <Bot className="h-4 w-4 text-purple-600 ml-2" />
                        </div>
                        <div className="text-sm text-gray-500">Send at the best time for each contact</div>
                      </div>
                    </label>
                  </div>
                </div>

                {campaignData.schedule === 'scheduled' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Date
                      </label>
                      <input
                        type="date"
                        value={campaignData.scheduledDate}
                        onChange={(e) => setCampaignData({ ...campaignData, scheduledDate: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Time
                      </label>
                      <input
                        type="time"
                        value={campaignData.scheduledTime}
                        onChange={(e) => setCampaignData({ ...campaignData, scheduledTime: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  </div>
                )}

                {campaignData.schedule === 'optimized' && (
                  <div className="bg-purple-50 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Bot className="h-5 w-5 text-purple-600" />
                      <h4 className="font-medium text-purple-900">AI Optimization Settings</h4>
                    </div>
                    <div className="space-y-3">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={campaignData.optimizeByTimezone || false}
                          onChange={(e) => setCampaignData({ ...campaignData, optimizeByTimezone: e.target.checked })}
                          className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-sm text-purple-800">Optimize by timezone</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={campaignData.optimizeByEngagement || true}
                          onChange={(e) => setCampaignData({ ...campaignData, optimizeByEngagement: e.target.checked })}
                          className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-sm text-purple-800">Optimize by past engagement</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={campaignData.optimizeByDevice || false}
                          onChange={(e) => setCampaignData({ ...campaignData, optimizeByDevice: e.target.checked })}
                          className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-sm text-purple-800">Optimize by device usage</span>
                      </label>
                    </div>
                  </div>
                )}

                <div className="space-y-3">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={campaignData.testMode}
                      onChange={(e) => setCampaignData({ ...campaignData, testMode: e.target.checked })}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <span className="ml-2 text-sm text-gray-900">Test Mode (send to test contacts only)</span>
                  </label>

                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={campaignData.abTest}
                      onChange={(e) => setCampaignData({ ...campaignData, abTest: e.target.checked })}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <span className="ml-2 text-sm text-gray-900">Enable A/B Testing</span>
                  </label>

                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={campaignData.trackingEnabled}
                      onChange={(e) => setCampaignData({ ...campaignData, trackingEnabled: e.target.checked })}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <span className="ml-2 text-sm text-gray-900">Enable click and open tracking</span>
                  </label>
                </div>
              </div>
            </div>

            <div className="flex justify-between">
              <button
                onClick={() => setCurrentStep(1)}
                className="flex items-center px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Previous
              </button>
              <button
                onClick={() => setCurrentStep(4)}
                className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Next: Review & Send
                <ArrowLeft className="h-4 w-4 ml-2 rotate-180" />
              </button>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="text-center mb-8">
              <Eye className="h-16 w-16 text-green-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Review Your Campaign</h2>
              <p className="text-gray-600">Review all details before sending your {campaignType} campaign</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Campaign Summary */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Campaign Summary</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Campaign Priority
                    </label>
                    <select
                      value={campaignData.priority || 'normal'}
                      onChange={(e) => setCampaignData({ ...campaignData, priority: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="low">Low Priority</option>
                      <option value="normal">Normal Priority</option>
                      <option value="high">High Priority</option>
                    </select>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-600">Campaign Name:</span>
                    <span className="font-medium text-gray-900">{campaignData.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Type:</span>
                    <span className="font-medium text-gray-900 capitalize">{campaignType}</span>
                  </div>
                  {campaignType === 'email' && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Subject:</span>
                      <span className="font-medium text-gray-900">{campaignData.subject}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-gray-600">Audience:</span>
                    <span className="font-medium text-gray-900">
                      {availableLists.find(l => l.id === campaignData.selectedList)?.name || 'Not selected'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Recipients:</span>
                    <span className="font-medium text-gray-900">
                      {availableLists.find(l => l.id === campaignData.selectedList)?.contactCount.toLocaleString() || '0'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Schedule:</span>
                    <span className="font-medium text-gray-900 capitalize">
                      {campaignData.schedule === 'now' ? 'Send Immediately' :
                       campaignData.schedule === 'scheduled' ? `${campaignData.scheduledDate} at ${campaignData.scheduledTime}` :
                       'AI Optimized Timing'}
                    </span>
                  </div>
                </div>

                {/* Campaign Delivery Estimate */}
                <div className="bg-blue-50 rounded-lg p-4">
                  <h4 className="font-medium text-blue-900 mb-2">📊 Delivery Estimate</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-blue-700">Recipients:</span>
                      <div className="font-semibold text-blue-900">
                        {availableLists.find(l => l.id === campaignData.selectedList)?.contactCount.toLocaleString() || '0'}
                      </div>
                    </div>
                    <div>
                      <span className="text-blue-700">Est. Cost:</span>
                      <div className="font-semibold text-blue-900">
                        ${((availableLists.find(l => l.id === campaignData.selectedList)?.contactCount || 0) * 
                          (campaignType === 'email' ? 0.001 : 
                           campaignType === 'sms' ? 0.0075 : 
                           campaignType === 'push' ? 0.002 : 0.005)).toFixed(2)}
                      </div>
                    </div>
                    <div>
                      <span className="text-blue-700">Delivery Time:</span>
                      <div className="font-semibold text-blue-900">
                        {campaignData.schedule === 'now' ? '~5 minutes' :
                         campaignData.schedule === 'scheduled' ? 'As scheduled' :
                         '~30 minutes (optimized)'}
                      </div>
                    </div>
                    <div>
                      <span className="text-blue-700">Expected Open Rate:</span>
                      <div className="font-semibold text-blue-900">
                        {campaignType === 'email' ? '24%' :
                         campaignType === 'sms' ? '98%' :
                         campaignType === 'push' ? '45%' : '95%'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Preview */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Content Preview</h3>
                <div className="bg-gray-50 rounded-lg p-4 min-h-48">
                  {campaignType === 'email' && (
                    <div className="space-y-2">
                      <div className="text-sm text-gray-600">From: {campaignData.fromName} &lt;{campaignData.fromEmail}&gt;</div>
                      <div className="text-sm font-medium">Subject: {campaignData.subject}</div>
                      {campaignData.preheader && (
                        <div className="text-xs text-gray-500">Preheader: {campaignData.preheader}</div>
                      )}
                      <div className="mt-4 p-4 bg-white rounded border">
                        <div dangerouslySetInnerHTML={{ __html: campaignData.content || 'Email content will appear here...' }} />
                      </div>
                    </div>
                  )}
                  {campaignType === 'sms' && (
                    <div className="bg-white rounded-lg p-4 border max-w-sm">
                      <div className="text-sm text-gray-600 mb-2">SMS Preview:</div>
                      <div className="text-gray-900">{campaignData.content || 'SMS content will appear here...'}</div>
                      <div className="text-xs text-gray-500 mt-2">{(campaignData.content || '').length}/160 characters</div>
                    </div>
                  )}
                  {campaignType === 'push' && (
                    <div className="bg-white rounded-lg p-4 border max-w-sm">
                      <div className="text-sm text-gray-600 mb-2">Push Notification Preview:</div>
                      <div className="font-medium text-gray-900">{campaignData.title || 'Push title'}</div>
                      <div className="text-gray-700 text-sm">{campaignData.content || 'Push content will appear here...'}</div>
                    </div>
                  )}
                  {campaignType === 'whatsapp' && (
                    <div className="bg-green-500 text-white rounded-lg p-4 max-w-sm">
                      <div className="text-sm opacity-80 mb-2">WhatsApp Message:</div>
                      <div className="text-white">{campaignData.content || 'WhatsApp content will appear here...'}</div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="flex justify-between">
              <button
                onClick={() => setCurrentStep(1)}
                className="flex items-center px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Design
              </button>
              <div className="flex space-x-3">
                <button
                  onClick={() => handleSave(true)}
                  className="flex items-center px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save Draft
                </button>
                <button
                  onClick={() => {
                    handleSend();
                  }}
                  disabled={!campaignData.name || !campaignData.selectedList || 
                           (campaignType === 'email' && !campaignData.subject) ||
                           (campaignData.schedule === 'scheduled' && (!campaignData.scheduledDate || !campaignData.scheduledTime))}
                  className="flex items-center px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="h-4 w-4 mr-2" />
                  {(() => {
                    if (campaignData.testMode) return 'Send Test';
                    if (campaignData.schedule === 'now') return 'Send Now';
                    if (campaignData.schedule === 'scheduled') return 'Schedule Campaign';
                    return 'Start AI Optimization';
                  })()}
                </button>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-40">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={onBack}
              className="flex items-center text-gray-600 hover:text-gray-900 px-3 py-2 rounded-lg hover:bg-gray-100"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Campaigns
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{getTitle()}</h1>
              <p className="text-sm text-gray-500">Create and customize your {campaignType} campaign</p>
            </div>
          </div>
          
          {currentStep === 2 && (
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setCurrentStep(1)}
                className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </button>
              <button
                onClick={() => setCurrentStep(3)}
                className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Next: Schedule
                <ArrowLeft className="h-4 w-4 ml-2 rotate-180" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Progress Steps */}
      {currentStep !== 2 && (
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-center">
            <div className="flex items-center space-x-4">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                    currentStep >= step.id 
                      ? 'bg-blue-600 border-blue-600 text-white' 
                      : 'bg-white border-gray-300 text-gray-500'
                  }`}>
                    {currentStep > step.id ? (
                      <CheckCircle className="h-5 w-5" />
                    ) : (
                      step.id
                    )}
                  </div>
                  <div className="ml-3 text-left">
                    <div className={`text-sm font-medium ${
                      currentStep >= step.id ? 'text-blue-600' : 'text-gray-500'
                    }`}>
                      {step.name}
                    </div>
                    <div className="text-xs text-gray-500">{step.description}</div>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`w-16 h-1 mx-4 ${
                      currentStep > step.id ? 'bg-blue-600' : 'bg-gray-200'
                    }`} />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Content */}
      <div className={`${currentStep === 2 ? 'h-screen' : 'py-8'}`}>
        {renderStepContent()}
      </div>
    </div>
  );
};

export default CampaignBuilder;