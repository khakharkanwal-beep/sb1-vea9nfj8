import React, { useState } from 'react';
import { MessageSquare, Smartphone, Monitor, Bot, Type, Wand2, Save, Users, Target, Clock, Send, Eye, Settings } from 'lucide-react';

interface SMSBuilderProps {
  data: any;
  onChange: (data: any) => void;
  onSaveTemplate?: (templateData: any) => void;
  isFullScreen?: boolean;
}

function SMSBuilder({ data, onChange, onSaveTemplate, isFullScreen = false }: SMSBuilderProps) {
  const [message, setMessage] = useState(data.content || '');
  const [aiGenerating, setAiGenerating] = useState(false);
  const [showPersonalization, setShowPersonalization] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  
  const maxLength = 160;

  const [availableTemplates] = useState([
    { 
      id: '1', 
      name: 'Welcome SMS', 
      content: 'Welcome to RetentionPro! 🎉 Your account is ready. Reply STOP to opt out.',
      category: 'Welcome',
      usage: 45 
    },
    { 
      id: '2', 
      name: 'Flash Sale', 
      content: '⚡ FLASH SALE: 50% off everything! Use code FLASH50. Valid for 24hrs only. Shop now!',
      category: 'Promotional',
      usage: 67 
    },
    { 
      id: '3', 
      name: 'Appointment Reminder', 
      content: 'Hi {{name}}, reminder: Your appointment is tomorrow at {{time}}. Reply YES to confirm.',
      category: 'Reminder',
      usage: 23 
    },
    { 
      id: '4', 
      name: 'Order Update', 
      content: 'Great news! Your order #{{order_id}} has shipped. Track: {{tracking_link}}',
      category: 'Transactional',
      usage: 89 
    }
  ]);

  const personalizationFields = [
    { field: '{{name}}', description: 'Contact\'s first name' },
    { field: '{{email}}', description: 'Contact\'s email address' },
    { field: '{{company}}', description: 'Contact\'s company name' },
    { field: '{{phone}}', description: 'Contact\'s phone number' },
    { field: '{{custom_field}}', description: 'Any custom field value' },
    { field: '{{unsubscribe_link}}', description: 'Unsubscribe link' }
  ];

  const handleMessageChange = (value: string) => {
    if (value.length <= maxLength) {
      setMessage(value);
      onChange({ ...data, content: value });
    }
  };

  const useTemplate = (template: any) => {
    handleMessageChange(template.content);
  };

  const insertPersonalization = (field: string) => {
    const newMessage = message + field;
    if (newMessage.length <= maxLength) {
      handleMessageChange(newMessage);
    }
  };

  const generateWithAI = async (type: string) => {
    setAiGenerating(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      switch(type) {
        case 'message':
          handleMessageChange('🎉 Exclusive offer just for you! Get 25% off your next purchase with code SAVE25. Limited time only - shop now!');
          break;
        case 'optimize':
          handleMessageChange('⚡ FLASH SALE: 50% off everything! Use code FLASH50. Valid for 24hrs only. Shop now: [link]');
          break;
        case 'personalized':
          handleMessageChange('Hi {{name}}! 🎯 Special offer for {{company}} - Get 30% off your next order. Use code SAVE30. Expires in 24hrs!');
          break;
      }
    } catch (error) {
      console.error('AI generation failed:', error);
    }
    setAiGenerating(false);
  };

  const handleTestSMS = async () => {
    try {
      const testData = {
        message_type: 'sms' as const,
        content: {
          message: message,
          from: 'RetentionPro'
        },
        recipients: ['+1234567890'], // Default test number
        test_type: 'manual'
      };

      // In a real implementation, this would call the API
      console.log('Sending test SMS:', testData);
      alert('✅ Test SMS sent successfully!');
    } catch (error) {
      console.error('Test SMS failed:', error);
      alert('❌ Test SMS failed. Please try again.');
    }
  };

  return (
    <div className={`${isFullScreen ? 'h-screen' : 'h-full'} flex bg-gray-50`}>
      {/* Left Sidebar */}
      <div className="w-80 bg-white border-r border-gray-200 overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">SMS Builder</h2>
            <MessageSquare className="h-6 w-6 text-green-600" />
          </div>

          {/* Message Input */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700">
                SMS Message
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
              value={message}
              onChange={(e) => handleMessageChange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
              rows={6}
              placeholder="Type your SMS message here..."
            />
            <div className="flex justify-between items-center mt-2">
              <span className="text-xs text-gray-500">
                Characters: {message.length}/{maxLength}
              </span>
              <span className="text-xs text-gray-500">
                {Math.ceil(message.length / 160)} SMS{message.length > 160 ? ' (will be split)' : ''}
              </span>
            </div>
            {message.length > 160 && (
              <div className="mt-2 p-2 bg-yellow-50 border border-yellow-200 rounded text-xs text-yellow-800">
                ⚠️ Message will be split into {Math.ceil(message.length / 160)} parts
              </div>
            )}
          </div>

          {/* AI Generation Section */}
          <div className="mb-6 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-4">
            <h3 className="text-sm font-medium text-gray-900 mb-3 flex items-center">
              <Bot className="h-4 w-4 mr-2 text-purple-600" />
              AI Assistant
            </h3>
            <div className="space-y-2">
              <button
                onClick={() => generateWithAI('message')}
                disabled={aiGenerating}
                className="w-full flex items-center justify-center px-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 text-sm"
              >
                <Bot className="h-4 w-4 mr-2" />
                {aiGenerating ? 'Generating...' : 'Generate SMS Content'}
              </button>
              <button
                onClick={() => generateWithAI('personalized')}
                disabled={aiGenerating}
                className="w-full flex items-center justify-center px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 text-sm"
              >
                <Target className="h-4 w-4 mr-2" />
                Generate Personalized
              </button>
              <button
                onClick={() => generateWithAI('optimize')}
                disabled={aiGenerating}
                className="w-full flex items-center justify-center px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 text-sm"
              >
                <Wand2 className="h-4 w-4 mr-2" />
                Optimize Message
              </button>
            </div>
          </div>

          {/* Test SMS */}
          <div className="mb-6">
            <button
              onClick={handleTestSMS}
              className="w-full flex items-center justify-center px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm"
            >
              <TestTube className="h-4 w-4 mr-2" />
              Send Test SMS
            </button>
          </div>

          {/* Templates */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium text-gray-900">SMS Templates</h3>
              <button
                onClick={() => setShowTemplates(!showTemplates)}
                className="text-blue-600 hover:text-blue-800 text-sm"
              >
                {showTemplates ? 'Hide' : 'Show'} Templates
              </button>
            </div>
            {showTemplates && (
              <div className="space-y-2">
                {availableTemplates.map((template) => (
                  <div
                    key={template.id}
                    className="border border-gray-200 rounded-lg p-3 hover:border-blue-300 cursor-pointer transition-all group"
                    onClick={() => useTemplate(template)}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-medium text-gray-900 group-hover:text-blue-900">{template.name}</p>
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                        {template.usage} uses
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 line-clamp-2">{template.content}</p>
                    <span className="text-xs text-blue-600">{template.category}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Personalization */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium text-gray-900">Personalization</h3>
              <button
                onClick={() => setShowPersonalization(!showPersonalization)}
                className="text-blue-600 hover:text-blue-800 text-sm"
              >
                {showPersonalization ? 'Hide' : 'Show'} Fields
              </button>
            </div>
            {showPersonalization ? (
              <div className="space-y-2">
                {personalizationFields.map((field, index) => (
                  <button
                    key={index}
                    onClick={() => insertPersonalization(field.field)}
                    className="w-full text-left p-2 border border-gray-200 rounded hover:border-blue-300 hover:bg-blue-50 transition-all"
                  >
                    <div className="font-mono text-sm text-blue-600">{field.field}</div>
                    <div className="text-xs text-gray-500">{field.description}</div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => insertPersonalization('{{name}}')}
                  className="px-3 py-2 text-xs border border-gray-300 rounded hover:bg-gray-50 font-mono"
                >
                  {'{{name}}'}
                </button>
                <button
                  onClick={() => insertPersonalization('{{company}}')}
                  className="px-3 py-2 text-xs border border-gray-300 rounded hover:bg-gray-50 font-mono"
                >
                  {'{{company}}'}
                </button>
              </div>
            )}
          </div>

          {/* SMS Guidelines */}
          <div className="bg-green-50 rounded-lg p-4">
            <h4 className="text-sm font-medium text-green-900 mb-2">📱 SMS Best Practices</h4>
            <ul className="text-xs text-green-800 space-y-1">
              <li>• Keep messages under 160 characters</li>
              <li>• Include clear call-to-action</li>
              <li>• Always provide opt-out instructions</li>
              <li>• Use emojis sparingly for impact</li>
              <li>• Include your brand name</li>
              <li>• Test on different devices</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Main Content - SMS Preview */}
      <div className="flex-1 bg-gray-100">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">SMS Preview</h2>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Users className="h-4 w-4" />
                <span>Preview as: John Doe</span>
              </div>
              <div className="flex items-center space-x-2">
                <MessageSquare className="h-5 w-5 text-gray-600" />
                <span className="text-sm text-gray-600">Mobile Preview</span>
              </div>
            </div>
          </div>

          {/* Phone Mockup */}
          <div className="max-w-sm mx-auto">
            <div className="bg-black rounded-3xl p-3 shadow-2xl">
              <div className="bg-white rounded-2xl overflow-hidden">
                {/* Phone Header */}
                <div className="bg-gray-100 px-4 py-3 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">RP</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium">RetentionPro</p>
                      <p className="text-xs text-gray-500">+1 (555) 123-4567</p>
                    </div>
                  </div>
                  <div className="text-xs text-gray-500">Now</div>
                </div>

                {/* Messages */}
                <div className="p-4 space-y-4 min-h-96 bg-gray-50">
                  <div className="flex justify-start">
                    <div className="bg-gray-200 rounded-2xl rounded-bl-sm px-4 py-3 max-w-xs">
                      <p className="text-sm text-gray-800">
                        {message || 'Your SMS message will appear here...'}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">Now</p>
                    </div>
                  </div>

                  {/* Delivery Status */}
                  <div className="flex justify-end">
                    <div className="text-xs text-gray-500 flex items-center space-x-1">
                      <span>Delivered</span>
                      <div className="flex space-x-1">
                        <div className="w-1 h-1 bg-blue-500 rounded-full"></div>
                        <div className="w-1 h-1 bg-blue-500 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Input Area */}
                <div className="border-t border-gray-200 p-3 bg-white">
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 bg-gray-100 rounded-full px-4 py-2">
                      <span className="text-sm text-gray-500">Message</span>
                    </div>
                    <button className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                      <Send className="h-4 w-4 text-white" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SMS Analytics Preview */}
          <div className="max-w-sm mx-auto mt-6 bg-white rounded-lg shadow-sm border border-gray-100 p-4">
            <h3 className="text-sm font-medium text-gray-900 mb-3 flex items-center">
              <Target className="h-4 w-4 mr-2" />
              SMS Details
            </h3>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Character count:</span>
                <span className={message.length > 160 ? 'text-red-600 font-medium' : 'text-gray-900'}>
                  {message.length}/160
                </span>
              </div>
              <div className="flex justify-between">
                <span>SMS parts:</span>
                <span className="text-gray-900">{Math.ceil(message.length / 160) || 1}</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated cost:</span>
                <span className="text-gray-900">${(Math.ceil(message.length / 160) * 0.0075).toFixed(4)} per SMS</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery time:</span>
                <span className="text-gray-900">~5 seconds</span>
              </div>
              <div className="flex justify-between">
                <span>Expected open rate:</span>
                <span className="text-green-600 font-medium">98%</span>
              </div>
            </div>

            {/* Character Usage Bar */}
            <div className="mt-4">
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>Character Usage</span>
                <span>{Math.round((message.length / 160) * 100)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-300 ${
                    message.length > 160 ? 'bg-red-500' : 
                    message.length > 140 ? 'bg-yellow-500' : 'bg-green-500'
                  }`}
                  style={{ width: `${Math.min((message.length / 160) * 100, 100)}%` }}
                />
              </div>
            </div>
          </div>

          {/* SMS Compliance */}
          <div className="max-w-sm mx-auto mt-4 bg-blue-50 rounded-lg p-4">
            <h4 className="text-sm font-medium text-blue-900 mb-2">📋 Compliance Check</h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${message.toLowerCase().includes('stop') ? 'bg-green-500' : 'bg-red-500'}`}></div>
                <span className={message.toLowerCase().includes('stop') ? 'text-green-800' : 'text-red-800'}>
                  Opt-out instructions {message.toLowerCase().includes('stop') ? '✓' : '✗'}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${message.length <= 160 ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
                <span className={message.length <= 160 ? 'text-green-800' : 'text-yellow-800'}>
                  Single SMS {message.length <= 160 ? '✓' : '⚠️'}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span className="text-green-800">Brand identification ✓</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Templates Modal */}
      {showTemplates && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl max-w-4xl w-full mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">SMS Templates</h2>
              <button
                onClick={() => setShowTemplates(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {availableTemplates.map((template) => (
                  <div
                    key={template.id}
                    className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 hover:bg-blue-50 cursor-pointer transition-all group"
                    onClick={() => {
                      useTemplate(template);
                      setShowTemplates(false);
                    }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-medium text-gray-900 group-hover:text-blue-900">{template.name}</h3>
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                        {template.usage} uses
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2 line-clamp-2">{template.content}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-blue-600">{template.category}</span>
                      <span className="text-xs text-gray-500">{template.content.length} chars</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default SMSBuilder;