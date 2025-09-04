import React, { useState } from 'react';
import { 
  ArrowLeft, Save, Send, Eye, Image, FileText, Phone, Globe,
  MessageCircle, Target, Bot, CheckCircle, AlertCircle, X,
  Plus, Trash2, Upload, Link, Star, Heart, ThumbsUp, Calendar,
  Package, ShoppingCart, CreditCard, Gift, Crown, Zap, Users
} from 'lucide-react';

interface WhatsAppTemplateBuilderProps {
  message: any;
  onBack: () => void;
  onSave: (messageData: any) => void;
}

const WhatsAppTemplateBuilder: React.FC<WhatsAppTemplateBuilderProps> = ({ message, onBack, onSave }) => {
  const [messageData, setMessageData] = useState({
    name: message?.name || '',
    type: message?.type || 'template',
    templateType: message?.templateType || 'marketing',
    category: message?.category || 'Custom',
    language: message?.language || 'en',
    content: {
      text: message?.content?.text || '',
      header: message?.content?.header || { type: 'none' },
      footer: message?.content?.footer || '',
      buttons: message?.content?.buttons || []
    },
    audience: message?.audience || '',
    variables: message?.variables || []
  });

  const [previewMode, setPreviewMode] = useState('mobile');

  const templateCategories = [
    'Welcome', 'Promotional', 'Transactional', 'Reminder', 'Support', 'Custom'
  ];

  const buttonTypes = [
    { type: 'quick_reply', name: 'Quick Reply', icon: MessageCircle, description: 'User can tap to reply' },
    { type: 'url', name: 'Website URL', icon: Globe, description: 'Opens a website' },
    { type: 'phone_number', name: 'Call Button', icon: Phone, description: 'Initiates a phone call' }
  ];

  const headerTypes = [
    { type: 'none', name: 'No Header', icon: X },
    { type: 'text', name: 'Text Header', icon: FileText },
    { type: 'image', name: 'Image Header', icon: Image },
    { type: 'video', name: 'Video Header', icon: Package },
    { type: 'document', name: 'Document Header', icon: FileText }
  ];

  const sampleVariables = [
    '{{1}} - First Name',
    '{{2}} - Company Name', 
    '{{3}} - Product Name',
    '{{4}} - Order Number',
    '{{5}} - Amount',
    '{{6}} - Date',
    '{{7}} - Custom Field'
  ];

  const addButton = () => {
    if (messageData.content.buttons.length < 3) {
      setMessageData({
        ...messageData,
        content: {
          ...messageData.content,
          buttons: [
            ...messageData.content.buttons,
            { type: 'quick_reply', text: '', payload: '' }
          ]
        }
      });
    }
  };

  const updateButton = (index: number, updates: any) => {
    const newButtons = [...messageData.content.buttons];
    newButtons[index] = { ...newButtons[index], ...updates };
    setMessageData({
      ...messageData,
      content: {
        ...messageData.content,
        buttons: newButtons
      }
    });
  };

  const removeButton = (index: number) => {
    setMessageData({
      ...messageData,
      content: {
        ...messageData.content,
        buttons: messageData.content.buttons.filter((_, i) => i !== index)
      }
    });
  };

  const insertVariable = (variable: string) => {
    const textarea = document.getElementById('message-text') as HTMLTextAreaElement;
    if (textarea) {
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const text = messageData.content.text;
      const newText = text.substring(0, start) + variable + text.substring(end);
      
      setMessageData({
        ...messageData,
        content: {
          ...messageData.content,
          text: newText
        }
      });
      
      // Reset cursor position
      setTimeout(() => {
        textarea.focus();
        textarea.setSelectionRange(start + variable.length, start + variable.length);
      }, 0);
    }
  };

  const handleSave = () => {
    onSave({
      ...messageData,
      id: message?.id || `msg-${Date.now()}`,
      status: messageData.templateType === 'marketing' ? 'pending_approval' : 'approved',
      created: message?.created || new Date().toISOString().split('T')[0],
      sent: message?.sent || 0,
      delivered: message?.delivered || 0,
      read: message?.read || 0,
      replied: message?.replied || 0,
      cost: message?.cost || 0
    });
  };

  return (
    <div className="h-screen flex bg-gray-50">
      {/* Left Sidebar - Settings */}
      <div className="w-80 bg-white border-r border-gray-200 overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Message Settings</h2>
            <button
              onClick={onBack}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="space-y-6">
            {/* Basic Settings */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Message Name</label>
              <input
                type="text"
                value={messageData.name}
                onChange={(e) => setMessageData({ ...messageData, name: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                placeholder="Enter message name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Message Type</label>
              <select
                value={messageData.type}
                onChange={(e) => setMessageData({ ...messageData, type: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              >
                <option value="template">Template Message</option>
                <option value="text">Text Message</option>
                <option value="media">Media Message</option>
                <option value="interactive">Interactive Message</option>
              </select>
            </div>

            {messageData.type === 'template' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Template Type</label>
                <select
                  value={messageData.templateType}
                  onChange={(e) => setMessageData({ ...messageData, templateType: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                >
                  <option value="marketing">Marketing</option>
                  <option value="utility">Utility</option>
                  <option value="authentication">Authentication</option>
                </select>
                <p className="text-xs text-gray-500 mt-1">
                  {messageData.templateType === 'marketing' && 'Requires WhatsApp approval. Used for promotions and marketing.'}
                  {messageData.templateType === 'utility' && 'For transactional messages like order updates.'}
                  {messageData.templateType === 'authentication' && 'For OTP and verification messages.'}
                </p>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <select
                value={messageData.category}
                onChange={(e) => setMessageData({ ...messageData, category: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              >
                {templateCategories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Language</label>
              <select
                value={messageData.language}
                onChange={(e) => setMessageData({ ...messageData, language: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              >
                <option value="en">English</option>
                <option value="es">Spanish</option>
                <option value="fr">French</option>
                <option value="de">German</option>
                <option value="pt">Portuguese</option>
                <option value="hi">Hindi</option>
                <option value="ar">Arabic</option>
              </select>
            </div>

            {/* Header Settings */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Header</label>
              <select
                value={messageData.content.header.type}
                onChange={(e) => setMessageData({
                  ...messageData,
                  content: {
                    ...messageData.content,
                    header: { type: e.target.value }
                  }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              >
                {headerTypes.map(type => (
                  <option key={type.type} value={type.type}>{type.name}</option>
                ))}
              </select>

              {messageData.content.header.type === 'text' && (
                <input
                  type="text"
                  value={messageData.content.header.text || ''}
                  onChange={(e) => setMessageData({
                    ...messageData,
                    content: {
                      ...messageData.content,
                      header: { ...messageData.content.header, text: e.target.value }
                    }
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 mt-2"
                  placeholder="Header text"
                />
              )}

              {['image', 'video', 'document'].includes(messageData.content.header.type) && (
                <input
                  type="url"
                  value={messageData.content.header.mediaUrl || ''}
                  onChange={(e) => setMessageData({
                    ...messageData,
                    content: {
                      ...messageData.content,
                      header: { ...messageData.content.header, mediaUrl: e.target.value }
                    }
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 mt-2"
                  placeholder="Media URL"
                />
              )}
            </div>

            {/* Variables */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Variables</label>
              <div className="grid grid-cols-2 gap-1">
                {sampleVariables.map((variable, index) => (
                  <button
                    key={index}
                    onClick={() => insertVariable(variable.split(' - ')[0])}
                    className="text-xs px-2 py-1 border border-gray-300 rounded hover:bg-gray-50 text-left"
                    title={variable}
                  >
                    {variable.split(' - ')[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Footer (Optional)</label>
              <input
                type="text"
                value={messageData.content.footer}
                onChange={(e) => setMessageData({
                  ...messageData,
                  content: { ...messageData.content, footer: e.target.value }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                placeholder="Footer text"
                maxLength={60}
              />
              <p className="text-xs text-gray-500 mt-1">{messageData.content.footer.length}/60 characters</p>
            </div>

            {/* Buttons */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-gray-700">Buttons</label>
                <button
                  onClick={addButton}
                  disabled={messageData.content.buttons.length >= 3}
                  className="text-green-600 hover:text-green-800 text-sm disabled:text-gray-400"
                >
                  + Add Button
                </button>
              </div>
              
              <div className="space-y-3">
                {messageData.content.buttons.map((button: any, index: number) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-3">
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
              </div>
              
              <p className="text-xs text-gray-500 mt-2">
                Maximum 3 buttons. Quick reply buttons are free, URL/phone buttons may have additional costs.
              </p>
            </div>

            {/* Approval Requirements */}
            {messageData.templateType === 'marketing' && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-start space-x-2">
                  <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-yellow-900">Approval Required</h4>
                    <p className="text-sm text-yellow-800 mt-1">
                      Marketing templates require WhatsApp approval before use. This process typically takes 24-48 hours.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content - Message Builder */}
      <div className="flex-1 flex flex-col">
        {/* Toolbar */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={onBack}
                className="flex items-center text-gray-600 hover:text-gray-900"
              >
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back
              </button>
              <div>
                <h1 className="text-xl font-bold text-gray-900">WhatsApp Message Builder</h1>
                <p className="text-sm text-gray-500">Create and customize your WhatsApp message</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setPreviewMode('mobile')}
                  className={`px-3 py-1 rounded text-sm ${
                    previewMode === 'mobile' ? 'bg-white shadow-sm' : 'text-gray-600'
                  }`}
                >
                  Mobile
                </button>
                <button
                  onClick={() => setPreviewMode('desktop')}
                  className={`px-3 py-1 rounded text-sm ${
                    previewMode === 'desktop' ? 'bg-white shadow-sm' : 'text-gray-600'
                  }`}
                >
                  Desktop
                </button>
              </div>
              <button
                onClick={handleSave}
                className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                <Save className="h-4 w-4 mr-2" />
                Save Message
              </button>
            </div>
          </div>
        </div>

        {/* Message Content Editor */}
        <div className="flex-1 p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
            {/* Editor */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message Text</label>
                <textarea
                  id="message-text"
                  value={messageData.content.text}
                  onChange={(e) => setMessageData({
                    ...messageData,
                    content: { ...messageData.content, text: e.target.value }
                  })}
                  className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 font-mono"
                  rows={8}
                  placeholder="Enter your WhatsApp message text here..."
                  maxLength={1600}
                />
                <div className="flex justify-between items-center mt-2">
                  <span className="text-xs text-gray-500">
                    {messageData.content.text.length}/1600 characters
                  </span>
                  <span className="text-xs text-gray-500">
                    Use {'{{1}}'}, {'{{2}}'}, etc. for variables
                  </span>
                </div>
              </div>

              {/* Quick Variables */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Quick Variables</label>
                <div className="grid grid-cols-2 gap-2">
                  {sampleVariables.slice(0, 6).map((variable, index) => (
                    <button
                      key={index}
                      onClick={() => insertVariable(variable.split(' - ')[0])}
                      className="text-xs px-3 py-2 border border-gray-300 rounded hover:bg-gray-50 text-left"
                      title={variable}
                    >
                      {variable}
                    </button>
                  ))}
                </div>
              </div>

              {/* Emojis */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Quick Emojis</label>
                <div className="grid grid-cols-8 gap-2">
                  {['🎉', '🚀', '💰', '⚡', '🔥', '💎', '🎯', '📱', '🛒', '💳', '🎁', '👑', '⭐', '❤️', '👍', '📅'].map((emoji) => (
                    <button
                      key={emoji}
                      onClick={() => insertVariable(emoji)}
                      className="text-lg p-2 border border-gray-300 rounded hover:bg-gray-50"
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Preview */}
            <div className="bg-gray-100 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">WhatsApp Preview</h3>
                <MessageCircle className="h-5 w-5 text-green-600" />
              </div>

              {/* WhatsApp Mockup */}
              <div className="max-w-sm mx-auto">
                <div className="bg-black rounded-3xl p-2">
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
                      <Phone className="h-5 w-5 text-white" />
                    </div>

                    {/* Chat Background */}
                    <div className="min-h-96 p-4 bg-gray-50">
                      <div className="flex justify-end mb-4">
                        <div className="bg-green-500 rounded-2xl rounded-br-sm px-4 py-3 max-w-xs">
                          {/* Header */}
                          {messageData.content.header.type !== 'none' && (
                            <div className="mb-2">
                              {messageData.content.header.type === 'text' && (
                                <div className="font-semibold text-white text-sm mb-2">
                                  {messageData.content.header.text || 'Header Text'}
                                </div>
                              )}
                              {messageData.content.header.type === 'image' && (
                                <div className="mb-2">
                                  {messageData.content.header.mediaUrl ? (
                                    <img
                                      src={messageData.content.header.mediaUrl}
                                      alt="Header"
                                      className="w-full h-32 object-cover rounded-lg"
                                    />
                                  ) : (
                                    <div className="w-full h-32 bg-white/20 rounded-lg flex items-center justify-center">
                                      <Image className="h-8 w-8 text-white/60" />
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          )}

                          {/* Message Text */}
                          <p className="text-sm text-white whitespace-pre-wrap">
                            {messageData.content.text || 'Your WhatsApp message will appear here...'}
                          </p>

                          {/* Buttons */}
                          {messageData.content.buttons.length > 0 && (
                            <div className="mt-3 space-y-1">
                              {messageData.content.buttons.map((button: any, index: number) => (
                                <button
                                  key={index}
                                  className="w-full bg-white/20 text-white text-xs py-2 px-3 rounded border border-white/30 text-left"
                                >
                                  {button.type === 'url' && '🌐 '}
                                  {button.type === 'phone_number' && '📞 '}
                                  {button.text || `Button ${index + 1}`}
                                </button>
                              ))}
                            </div>
                          )}

                          {/* Footer */}
                          {messageData.content.footer && (
                            <div className="mt-2 pt-2 border-t border-white/20">
                              <p className="text-xs text-white/80">{messageData.content.footer}</p>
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

              {/* Message Info */}
              <div className="mt-6 bg-white rounded-lg p-4">
                <h4 className="text-sm font-medium text-gray-900 mb-2">Message Details</h4>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>Type:</span>
                    <span className="capitalize">{messageData.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Character count:</span>
                    <span>{messageData.content.text.length}/1600</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Buttons:</span>
                    <span>{messageData.content.buttons.length}/3</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Estimated cost:</span>
                    <span>
                      {messageData.type === 'template' ? '$0.04' :
                       messageData.type === 'media' ? '$0.08' :
                       messageData.type === 'interactive' ? '$0.06' : '$0.05'} per message
                    </span>
                  </div>
                  {messageData.templateType === 'marketing' && (
                    <div className="flex justify-between">
                      <span>Approval:</span>
                      <span className="text-yellow-600">Required</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatsAppTemplateBuilder;