import React, { useState } from 'react';
import { 
  MessageCircle, Image, FileText, Phone, Bot, Type, Wand2, Save, Users, Target, Globe, Send, Eye, Plus, Trash2, 
  Upload, Link, Star, Heart, ThumbsUp, Calendar, Package, ShoppingCart, CreditCard, Gift, Crown, Zap, 
  Settings, Clock, CheckCircle, AlertCircle, X, Copy, Monitor, Smartphone, Shield
} from 'lucide-react';

interface WhatsAppBuilderProps {
  data: any;
  onChange: (data: any) => void;
  onSaveTemplate?: (templateData: any) => void;
  isFullScreen?: boolean;
}

function WhatsAppBuilder({ data, onChange, onSaveTemplate, isFullScreen = false }: WhatsAppBuilderProps) {
  const [aiGenerating, setAiGenerating] = useState(false);
  const [previewMode, setPreviewMode] = useState('mobile');
  const [showTemplates, setShowTemplates] = useState(false);
  
  const [message, setMessage] = useState({
    text: data.content || '',
    category: data.category || 'marketing',
    messageType: data.messageType || 'text',
    mediaUrl: data.mediaUrl || '',
    mediaType: data.mediaType || 'image',
    buttons: data.buttons || [],
    header: data.header || { type: 'none' },
    footer: data.footer || '',
    templateName: data.templateName || '',
    language: data.language || 'en',
    variables: data.variables || []
  });

  const [availableTemplates] = useState([
    {
      id: '1',
      name: 'Welcome Message',
      content: 'Hi {{1}}! 👋 Welcome to {{2}}. We\'re excited to help you grow your business!',
      type: 'text',
      category: 'marketing',
      usage: 23
    },
    {
      id: '2',
      name: 'Order Confirmation',
      content: 'Thanks for your order! 📦 Order #{{1}} is confirmed and will be processed shortly.',
      type: 'text',
      category: 'utility',
      usage: 45
    },
    {
      id: '3',
      name: 'Promotional Offer',
      content: '🎉 Special offer just for you! Get 25% off your next purchase. Use code: SAVE25',
      type: 'text',
      category: 'marketing',
      usage: 34
    },
    {
      id: '4',
      name: 'Appointment Reminder',
      content: 'Reminder: You have an appointment tomorrow at {{1}}. Please reply YES to confirm or NO to reschedule.',
      type: 'text',
      category: 'utility',
      usage: 56
    }
  ]);

  // WhatsApp Business message categories based on official pricing
  const messageCategories = [
    {
      category: 'marketing',
      name: 'Marketing',
      description: 'Promotional messages, offers, and announcements',
      cost: '$0.0327 - $0.1648',
      approval: 'Required',
      icon: Target,
      color: 'blue',
      features: ['Promotional content', 'Product announcements', 'Special offers', 'Brand awareness'],
      restrictions: ['24-hour window required', 'Pre-approved templates only', 'Opt-in required']
    },
    {
      category: 'utility',
      name: 'Utility',
      description: 'Account updates, order confirmations, and notifications',
      cost: '$0.0055 - $0.0275',
      approval: 'Not Required',
      icon: Settings,
      color: 'green',
      features: ['Order updates', 'Account notifications', 'Appointment reminders', 'Service updates'],
      restrictions: ['Must be transactional', 'No promotional content', 'User-initiated']
    },
    {
      category: 'authentication',
      name: 'Authentication',
      description: 'OTP codes and verification messages',
      cost: '$0.0055 - $0.0092',
      approval: 'Not Required',
      icon: Shield,
      color: 'purple',
      features: ['OTP codes', 'Password resets', 'Account verification', 'Security alerts'],
      restrictions: ['Authentication only', 'No marketing content', 'Time-sensitive']
    },
    {
      category: 'service',
      name: 'Service',
      description: 'Customer service and support messages',
      cost: '$0.0055 - $0.0275',
      approval: 'Not Required',
      icon: Users,
      color: 'orange',
      features: ['Customer support', 'Issue resolution', 'FAQ responses', 'Help desk'],
      restrictions: ['Support context only', 'User-initiated conversation', 'No promotional content']
    }
  ];

  const messageTypes = [
    { 
      type: 'text', 
      name: 'Text Message', 
      icon: Type, 
      description: 'Simple text with emojis and formatting',
      baseCost: '$0.0055'
    },
    { 
      type: 'media', 
      name: 'Media Message', 
      icon: Image, 
      description: 'Images, videos, documents with text',
      baseCost: '$0.0055'
    },
    { 
      type: 'interactive', 
      name: 'Interactive Message', 
      icon: Target, 
      description: 'Buttons, lists, and quick replies',
      baseCost: '$0.0055'
    },
    { 
      type: 'template', 
      name: 'Template Message', 
      icon: FileText, 
      description: 'Pre-approved business templates',
      baseCost: 'Varies by category'
    }
  ];

  const buttonTypes = [
    { type: 'quick_reply', name: 'Quick Reply', icon: MessageCircle, description: 'User can tap to reply', cost: 'Free' },
    { type: 'url', name: 'Website URL', icon: Globe, description: 'Opens a website', cost: 'Free' },
    { type: 'phone_number', name: 'Call Button', icon: Phone, description: 'Initiates a phone call', cost: 'Free' }
  ];

  const personalizationFields = [
    { field: '{{1}}', description: 'First variable (usually name)' },
    { field: '{{2}}', description: 'Second variable (usually company)' },
    { field: '{{3}}', description: 'Third variable (custom field)' },
    { field: '{{4}}', description: 'Fourth variable (custom field)' },
    { field: '{{5}}', description: 'Fifth variable (custom field)' }
  ];

  const handleMessageChange = (field: string, value: any) => {
    const updated = { ...message, [field]: value };
    setMessage(updated);
    onChange({ ...data, ...updated });
  };

  const useTemplate = (template: any) => {
    handleMessageChange('text', template.content);
    handleMessageChange('category', template.category);
  };

  const addButton = () => {
    if (message.buttons.length < 3) {
      const newButtons = [...message.buttons, { type: 'quick_reply', text: '', payload: '' }];
      handleMessageChange('buttons', newButtons);
    }
  };

  const updateButton = (index: number, updates: any) => {
    const newButtons = [...message.buttons];
    newButtons[index] = { ...newButtons[index], ...updates };
    handleMessageChange('buttons', newButtons);
  };

  const removeButton = (index: number) => {
    const newButtons = message.buttons.filter((_, i) => i !== index);
    handleMessageChange('buttons', newButtons);
  };

  const insertPersonalization = (field: string) => {
    const textarea = document.getElementById('whatsapp-message-text') as HTMLTextAreaElement;
    if (textarea) {
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const text = message.text;
      const newText = text.substring(0, start) + field + text.substring(end);
      
      handleMessageChange('text', newText);
      
      // Reset cursor position
      setTimeout(() => {
        textarea.focus();
        textarea.setSelectionRange(start + field.length, start + field.length);
      }, 0);
    } else {
      handleMessageChange('text', message.text + field);
    }
  };

  const generateWithAI = async (type: string) => {
    setAiGenerating(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      switch(type) {
        case 'message':
          if (message.category === 'marketing') {
            handleMessageChange('text', '🎉 Hi {{1}}! Exclusive WhatsApp offer: Get 30% off your next order with code WHATSAPP30. Valid for 48 hours only! Shop now and save big! 🛍️');
          } else if (message.category === 'utility') {
            handleMessageChange('text', 'Hi {{1}}, your order #{{2}} has been confirmed! 📦 Total: ${{3}}. Estimated delivery: {{4}}. Track your order: {{5}}');
          } else if (message.category === 'authentication') {
            handleMessageChange('text', 'Your verification code is: {{1}}. This code will expire in 10 minutes. Do not share this code with anyone.');
          } else {
            handleMessageChange('text', 'Hi {{1}}, thank you for contacting us. How can we help you today? Our support team is here to assist you.');
          }
          break;
        case 'optimize':
          handleMessageChange('text', '⚡ FLASH SALE ALERT! {{1}}, don\'t miss out - 50% off everything ends in 6 hours! Use code FLASH50. Shop: {{2}}');
          break;
        case 'image':
          handleMessageChange('mediaUrl', 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600&h=300');
          handleMessageChange('messageType', 'media');
          break;
        case 'complete':
          handleMessageChange('text', '🚀 {{1}}, exciting news! Our new AI features are live. Boost your marketing by 40% with smart automation. Try free: {{2}}');
          handleMessageChange('messageType', 'interactive');
          handleMessageChange('mediaUrl', 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600&h=300');
          handleMessageChange('buttons', [
            { type: 'url', text: 'Try Now', url: 'https://app.retentionpro.com' },
            { type: 'quick_reply', text: 'Learn More', payload: 'learn_more' }
          ]);
          break;
      }
    } catch (error) {
      console.error('AI generation failed:', error);
    }
    setAiGenerating(false);
  };

  const handleTestWhatsApp = async () => {
    try {
      const testData = {
        message_type: 'whatsapp' as const,
        content: {
          text: message.text,
          category: message.category,
          message_type: message.messageType,
          media_url: message.mediaUrl,
          buttons: message.buttons,
          header: message.header,
          footer: message.footer
        },
        recipients: ['+1234567890'], // Default test number
        test_type: 'manual'
      };

      // In a real implementation, this would call the API
      console.log('Sending test WhatsApp:', testData);
      alert('✅ Test WhatsApp message sent successfully!');
    } catch (error) {
      console.error('Test WhatsApp failed:', error);
      alert('❌ Test WhatsApp failed. Please try again.');
    }
  };

  const getCurrentCategoryData = () => {
    return messageCategories.find(cat => cat.category === message.category) || messageCategories[0];
  };

  return (
    <div className={`${isFullScreen ? 'h-screen' : 'h-full'} flex bg-gray-50`}>
      {/* Left Sidebar */}
      <div className="w-80 bg-white border-r border-gray-200 overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">WhatsApp Builder</h2>
            <MessageCircle className="h-6 w-6 text-green-600" />
          </div>

          {/* Message Category Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">Message Category</label>
            <div className="space-y-2">
              {messageCategories.map((category) => {
                const IconComponent = category.icon;
                return (
                  <div
                    key={category.category}
                    className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      message.category === category.category
                        ? `border-${category.color}-500 bg-${category.color}-50`
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => handleMessageChange('category', category.category)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <IconComponent className={`h-5 w-5 text-${category.color}-600`} />
                        <span className="font-medium text-gray-900">{category.name}</span>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        category.approval === 'Required' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
                      }`}>
                        {category.approval === 'Required' ? 'Approval Required' : 'No Approval'}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{category.description}</p>
                    <div className="text-sm font-medium text-green-600">{category.cost}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Message Type */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Message Type</label>
            <div className="grid grid-cols-2 gap-2">
              {messageTypes.map((type) => (
                <button
                  key={type.type}
                  onClick={() => handleMessageChange('messageType', type.type)}
                  className={`p-3 border rounded-lg text-center transition-all ${
                    message.messageType === type.type
                      ? 'border-green-500 bg-green-50 text-green-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <type.icon className="h-5 w-5 mx-auto mb-1" />
                  <div className="text-xs font-medium">{type.name}</div>
                  <div className="text-xs text-gray-500">{type.baseCost}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Header Configuration */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Header (Optional)</label>
            <select
              value={message.header.type}
              onChange={(e) => handleMessageChange('header', { ...message.header, type: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 mb-2"
            >
              <option value="none">No Header</option>
              <option value="text">Text Header</option>
              <option value="image">Image Header</option>
              <option value="video">Video Header</option>
              <option value="document">Document Header</option>
            </select>

            {message.header.type === 'text' && (
              <input
                type="text"
                value={message.header.text || ''}
                onChange={(e) => handleMessageChange('header', { ...message.header, text: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                placeholder="Header text"
                maxLength={60}
              />
            )}

            {['image', 'video', 'document'].includes(message.header.type) && (
              <div className="space-y-2">
                <input
                  type="url"
                  value={message.header.mediaUrl || ''}
                  onChange={(e) => handleMessageChange('header', { ...message.header, mediaUrl: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  placeholder="Media URL"
                />
                <button
                  onClick={() => generateWithAI('image')}
                  disabled={aiGenerating}
                  className="w-full flex items-center justify-center px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 text-sm"
                >
                  <Bot className="h-4 w-4 mr-2" />
                  Generate AI Image
                </button>
              </div>
            )}
          </div>

          {/* Message Text */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700">
                Message Text
              </label>
              <div className="flex space-x-1">
                <button
                  onClick={() => generateWithAI('message')}
                  disabled={aiGenerating}
                  className="p-1 text-purple-600 hover:bg-purple-100 rounded"
                  title="Generate AI Message"
                >
                  <Bot className="h-4 w-4" />
                </button>
                <button
                  onClick={() => generateWithAI('optimize')}
                  disabled={aiGenerating}
                  className="p-1 text-blue-600 hover:bg-blue-100 rounded"
                  title="Optimize with AI"
                >
                  <Wand2 className="h-4 w-4" />
                </button>
              </div>
            </div>
            <textarea
              id="whatsapp-message-text"
              value={message.text}
              onChange={(e) => handleMessageChange('text', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 resize-none"
              rows={6}
              placeholder="Type your WhatsApp message here..."
              maxLength={1600}
            />
            <div className="flex justify-between items-center mt-2">
              <span className="text-xs text-gray-500">
                {message.text.length}/1600 characters
              </span>
              <span className="text-xs text-gray-500">
                Use {'{{1}}'}, {'{{2}}'}, etc. for variables
              </span>
            </div>
          </div>

          {/* Personalization Variables */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Quick Variables</label>
            <div className="grid grid-cols-2 gap-2">
              {personalizationFields.map((field, index) => (
                <button
                  key={index}
                  onClick={() => insertPersonalization(field.field)}
                  className="px-3 py-2 text-xs border border-gray-300 rounded hover:bg-gray-50 font-mono text-left"
                  title={field.description}
                >
                  {field.field}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Buttons */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <label className="block text-sm font-medium text-gray-700">
                Interactive Buttons
              </label>
              <button
                onClick={addButton}
                disabled={message.buttons.length >= 3}
                className="text-green-600 hover:text-green-800 text-sm disabled:text-gray-400"
              >
                <Plus className="h-4 w-4 inline mr-1" />
                Add Button
              </button>
            </div>
            
            {message.buttons.map((button: any, index: number) => (
              <div key={index} className="mb-3 p-3 border border-gray-200 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Button {index + 1}</span>
                  <button
                    onClick={() => removeButton(index)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                
                <div className="space-y-2">
                  <select
                    value={button.type}
                    onChange={(e) => updateButton(index, { type: e.target.value })}
                    className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                  >
                    {buttonTypes.map(type => (
                      <option key={type.type} value={type.type}>{type.name}</option>
                    ))}
                  </select>
                  
                  <input
                    type="text"
                    value={button.text}
                    onChange={(e) => updateButton(index, { text: e.target.value })}
                    className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                    placeholder="Button text"
                    maxLength={20}
                  />
                  
                  {button.type === 'url' && (
                    <input
                      type="url"
                      value={button.url || ''}
                      onChange={(e) => updateButton(index, { url: e.target.value })}
                      className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                      placeholder="https://example.com"
                    />
                  )}
                  
                  {button.type === 'phone_number' && (
                    <input
                      type="tel"
                      value={button.phone_number || ''}
                      onChange={(e) => updateButton(index, { phone_number: e.target.value })}
                      className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                      placeholder="+1234567890"
                    />
                  )}
                  
                  {button.type === 'quick_reply' && (
                    <input
                      type="text"
                      value={button.payload || ''}
                      onChange={(e) => updateButton(index, { payload: e.target.value })}
                      className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                      placeholder="Payload/response"
                    />
                  )}
                </div>
              </div>
            ))}
            
            <p className="text-xs text-gray-500">
              Maximum 3 buttons. All button types are free to use.
            </p>
          </div>

          {/* Footer */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Footer (Optional)</label>
            <input
              type="text"
              value={message.footer}
              onChange={(e) => handleMessageChange('footer', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              placeholder="Footer text"
              maxLength={60}
            />
            <p className="text-xs text-gray-500 mt-1">{message.footer.length}/60 characters</p>
          </div>

          {/* AI Generation Section */}
          <div className="mb-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-4">
            <h3 className="text-sm font-medium text-gray-900 mb-3 flex items-center">
              <Bot className="h-4 w-4 mr-2 text-green-600" />
              AI Assistant
            </h3>
            <div className="space-y-2">
              <button
                onClick={() => generateWithAI('complete')}
                disabled={aiGenerating}
                className="w-full flex items-center justify-center px-3 py-2 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg hover:shadow-lg disabled:opacity-50 text-sm"
              >
                <Wand2 className="h-4 w-4 mr-2" />
                {aiGenerating ? 'Generating...' : 'Generate Complete Message'}
              </button>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => generateWithAI('message')}
                  disabled={aiGenerating}
                  className="flex items-center justify-center px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 text-sm"
                >
                  <Bot className="h-4 w-4 mr-1" />
                  Text
                </button>
                <button
                  onClick={() => generateWithAI('image')}
                  disabled={aiGenerating}
                  className="flex items-center justify-center px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 text-sm"
                >
                  <Image className="h-4 w-4 mr-1" />
                  Image
                </button>
              </div>
            </div>
          </div>

          {/* Category Guidelines */}
          <div className={`bg-${getCurrentCategoryData().color}-50 rounded-lg p-4`}>
            <h4 className={`text-sm font-medium text-${getCurrentCategoryData().color}-900 mb-2`}>
              📋 {getCurrentCategoryData().name} Guidelines
            </h4>
            <div className={`space-y-1 text-xs text-${getCurrentCategoryData().color}-800`}>
              {getCurrentCategoryData().restrictions.map((restriction, index) => (
                <div key={index} className="flex items-start space-x-2">
                  <div className={`w-1 h-1 bg-${getCurrentCategoryData().color}-600 rounded-full mt-1.5 flex-shrink-0`}></div>
                  <span>{restriction}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - WhatsApp Preview */}
      <div className="flex-1 bg-gray-100">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">WhatsApp Preview</h2>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setPreviewMode('mobile')}
                  className={`px-3 py-1 rounded text-sm ${
                    previewMode === 'mobile' ? 'bg-white shadow-sm' : 'text-gray-600'
                  }`}
                >
                  <Smartphone className="h-4 w-4 mr-1 inline" />
                  Mobile
                </button>
                <button
                  onClick={() => setPreviewMode('desktop')}
                  className={`px-3 py-1 rounded text-sm ${
                    previewMode === 'desktop' ? 'bg-white shadow-sm' : 'text-gray-600'
                  }`}
                >
                  <Monitor className="h-4 w-4 mr-1 inline" />
                  Desktop
                </button>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Users className="h-4 w-4" />
                <span>Preview as: John Doe</span>
              </div>
            </div>
          </div>

          {/* WhatsApp Mockup */}
          <div className="max-w-sm mx-auto">
            <div className="bg-black rounded-3xl p-2 shadow-2xl">
              <div className="bg-white rounded-2xl overflow-hidden">
                {/* WhatsApp Header */}
                <div className="bg-green-600 px-4 py-3 flex items-center space-x-3">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <span className="text-green-600 text-xs font-bold">RP</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-medium text-sm">RetentionPro</p>
                    <p className="text-green-100 text-xs">Online</p>
                  </div>
                  <div className="flex space-x-2">
                    <Phone className="h-5 w-5 text-white" />
                    <span className="text-white">⋮</span>
                  </div>
                </div>

                {/* Chat Background */}
                <div 
                  className="min-h-96 p-4 space-y-4"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f0f0f0' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
                  }}
                >
                  {/* Business Message */}
                  <div className="flex justify-end">
                    <div className="bg-green-500 rounded-2xl rounded-br-sm px-4 py-3 max-w-xs">
                      {/* Header */}
                      {message.header.type === 'text' && message.header.text && (
                        <div className="font-semibold text-white text-sm mb-2 border-b border-white/20 pb-2">
                          {message.header.text}
                        </div>
                      )}
                      
                      {message.header.type === 'image' && message.header.mediaUrl && (
                        <img
                          src={message.header.mediaUrl}
                          alt="Header"
                          className="w-full h-32 object-cover rounded-lg mb-2"
                        />
                      )}
                      
                      {/* Message Text */}
                      <p className="text-sm text-white whitespace-pre-wrap">
                        {message.text || 'Your WhatsApp message will appear here...'}
                      </p>
                      
                      {/* Interactive Buttons */}
                      {message.buttons.length > 0 && (
                        <div className="mt-3 space-y-1">
                          {message.buttons.map((button: any, index: number) => (
                            <button
                              key={index}
                              className="w-full bg-white/20 text-white text-xs py-2 px-3 rounded border border-white/30 text-left hover:bg-white/30 transition-colors"
                            >
                              {button.type === 'url' && '🌐 '}
                              {button.type === 'phone_number' && '📞 '}
                              {button.text || `Button ${index + 1}`}
                            </button>
                          ))}
                        </div>
                      )}

                      {/* Footer */}
                      {message.footer && (
                        <div className="mt-2 pt-2 border-t border-white/20">
                          <p className="text-xs text-white/80">{message.footer}</p>
                        </div>
                      )}

                      {/* Message Status */}
                      <div className="flex items-center justify-end space-x-1 mt-2">
                        <span className="text-xs text-green-100">12:34</span>
                        <span className="text-green-100">✓✓</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Input Area */}
                <div className="border-t border-gray-200 p-3 bg-gray-50">
                  <div className="flex items-center space-x-2">
                    <button className="text-gray-500">😊</button>
                    <div className="flex-1 bg-white rounded-full px-4 py-2 border">
                      <span className="text-sm text-gray-500">Type a message</span>
                    </div>
                    <button className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs">🎤</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Message Details */}
          <div className="max-w-sm mx-auto mt-6 bg-white rounded-lg shadow-sm border border-gray-100 p-4">
            <h3 className="text-sm font-medium text-gray-900 mb-3 flex items-center">
              <Target className="h-4 w-4 mr-2" />
              Message Details
            </h3>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Category:</span>
                <span className="text-gray-900 capitalize">{getCurrentCategoryData().name}</span>
              </div>
              <div className="flex justify-between">
                <span>Type:</span>
                <span className="text-gray-900 capitalize">{message.messageType}</span>
              </div>
              <div className="flex justify-between">
                <span>Character count:</span>
                <span className="text-gray-900">{message.text.length}/1600</span>
              </div>
              <div className="flex justify-between">
                <span>Interactive buttons:</span>
                <span className="text-gray-900">{message.buttons.length}/3</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated cost:</span>
                <span className="text-gray-900">{getCurrentCategoryData().cost} per message</span>
              </div>
              <div className="flex justify-between">
                <span>Approval required:</span>
                <span className={`font-medium ${
                  getCurrentCategoryData().approval === 'Required'
                    ? 'text-yellow-600' : 'text-green-600'
                }`}>
                  {getCurrentCategoryData().approval}
                </span>
              </div>
            </div>
          </div>

          {/* Templates Quick Access */}
          <div className="max-w-sm mx-auto mt-4">
            <button
              onClick={() => setShowTemplates(true)}
              className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
            >
              <FileText className="h-4 w-4 mr-2" />
              Browse Templates
            </button>
          </div>
        </div>
      </div>

      {/* Templates Modal */}
      {showTemplates && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl max-w-4xl w-full mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">WhatsApp Templates</h2>
              <button
                onClick={() => setShowTemplates(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {availableTemplates.map((template) => (
                  <div
                    key={template.id}
                    className="border border-gray-200 rounded-lg p-4 hover:border-green-300 hover:bg-green-50 cursor-pointer transition-all group"
                    onClick={() => {
                      useTemplate(template);
                      setShowTemplates(false);
                    }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-medium text-gray-900 group-hover:text-green-900">{template.name}</h3>
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                        {template.usage} uses
                      </span>
                    </div>
                    
                    {/* WhatsApp Preview */}
                    <div className="bg-green-500 text-white rounded-lg p-3 mb-2">
                      <p className="text-sm">{template.content}</p>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        template.category === 'marketing' ? 'bg-blue-100 text-blue-600' :
                        template.category === 'utility' ? 'bg-green-100 text-green-600' :
                        template.category === 'authentication' ? 'bg-purple-100 text-purple-600' :
                        'bg-orange-100 text-orange-600'
                      }`}>
                        {template.category}
                      </span>
                      <span className="text-xs text-gray-500">{template.content.length} chars</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Test WhatsApp */}
          <div className="mt-6">
            <button
              onClick={handleTestWhatsApp}
              className="w-full flex items-center justify-center px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm"
            >
              <TestTube className="h-4 w-4 mr-2" />
              Send Test WhatsApp
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default WhatsAppBuilder;