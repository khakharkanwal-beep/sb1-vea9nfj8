import React, { useState } from 'react';
import { Bell, Smartphone, Image, Link, Bot, Type, Wand2, Save, Target, Users, Settings, Eye, Monitor, Globe } from 'lucide-react';

interface PushBuilderProps {
  data: any;
  onChange: (data: any) => void;
  onSaveTemplate?: (templateData: any) => void;
  isFullScreen?: boolean;
}

function PushBuilder({ data, onChange, onSaveTemplate, isFullScreen = false }: PushBuilderProps) {
  const [aiGenerating, setAiGenerating] = useState(false);
  const [previewMode, setPreviewMode] = useState('mobile');
  const [showTemplates, setShowTemplates] = useState(false);
  
  const [notification, setNotification] = useState({
    title: data.title || '',
    message: data.content || '',
    icon: data.icon || '',
    image: data.image || '',
    actionUrl: data.actionUrl || '',
    actionText: data.actionText || 'Open App',
    badge: data.badge || '',
    sound: data.sound || 'default',
    priority: data.priority || 'normal'
  });

  const [availableTemplates] = useState([
    {
      id: '1',
      name: 'Welcome Push',
      title: 'Welcome to RetentionPro! 🎉',
      message: 'Start building better customer relationships today.',
      category: 'Welcome',
      usage: 34
    },
    {
      id: '2',
      name: 'Flash Sale',
      title: 'Flash Sale - 50% Off! ⚡',
      message: 'Limited time offer. Don\'t miss out!',
      category: 'Promotional',
      usage: 56
    },
    {
      id: '3',
      name: 'New Feature',
      title: 'New Feature Available 🚀',
      message: 'Check out our latest automation tools.',
      category: 'Product',
      usage: 23
    },
    {
      id: '4',
      name: 'Reminder',
      title: 'Don\'t forget! ⏰',
      message: 'You have pending tasks in your dashboard.',
      category: 'Reminder',
      usage: 45
    }
  ]);

  const handleNotificationChange = (field: string, value: string) => {
    const updated = { ...notification, [field]: value };
    setNotification(updated);
    onChange({ ...data, ...updated });
  };

  const useTemplate = (template: any) => {
    const updated = {
      ...notification,
      title: template.title,
      message: template.message
    };
    setNotification(updated);
    onChange({ ...data, ...updated });
  };

  const generateWithAI = async (type: string) => {
    setAiGenerating(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      switch(type) {
        case 'title':
          handleNotificationChange('title', '🚀 New Feature Alert: AI-Powered Analytics!');
          break;
        case 'message':
          handleNotificationChange('message', 'Discover insights that drive 40% better engagement. Try our new AI analytics dashboard now!');
          break;
        case 'image':
          handleNotificationChange('image', 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600&h=400');
          break;
        case 'complete':
          handleNotificationChange('title', '🎯 Exclusive Offer: 50% Off Premium Features!');
          handleNotificationChange('message', 'Limited time offer for RetentionPro users. Upgrade now and save big on all premium features. Expires in 24 hours!');
          handleNotificationChange('image', 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600&h=400');
          break;
      }
    } catch (error) {
      console.error('AI generation failed:', error);
    }
    setAiGenerating(false);
  };

  const handleTestPush = async () => {
    try {
      const testData = {
        message_type: 'push' as const,
        content: {
          title: notification.title,
          message: notification.message,
          icon: notification.icon,
          image: notification.image,
          action_url: notification.actionUrl,
          action_text: notification.actionText
        },
        recipients: ['test-device-token'], // Default test device
        test_type: 'manual'
      };

      // In a real implementation, this would call the API
      console.log('Sending test push:', testData);
      alert('✅ Test push notification sent successfully!');
    } catch (error) {
      console.error('Test push failed:', error);
      alert('❌ Test push failed. Please try again.');
    }
  };

  return (
    <div className={`${isFullScreen ? 'h-screen' : 'h-full'} flex bg-gray-50`}>
      {/* Left Sidebar */}
      <div className="w-80 bg-white border-r border-gray-200 overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Push Builder</h2>
            <Bell className="h-6 w-6 text-purple-600" />
          </div>

          {/* Notification Settings */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-gray-700">
                  Notification Title
                </label>
                <button
                  onClick={() => generateWithAI('title')}
                  disabled={aiGenerating}
                  className="p-1 text-purple-600 hover:bg-purple-100 rounded"
                  title="Generate AI Title"
                >
                  <Bot className="h-4 w-4" />
                </button>
              </div>
              <input
                type="text"
                value={notification.title}
                onChange={(e) => handleNotificationChange('title', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter notification title"
                maxLength={50}
              />
              <p className="text-xs text-gray-500 mt-1">{notification.title.length}/50 characters</p>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-gray-700">
                  Message
                </label>
                <button
                  onClick={() => generateWithAI('message')}
                  disabled={aiGenerating}
                  className="p-1 text-blue-600 hover:bg-blue-100 rounded"
                  title="Generate AI Message"
                >
                  <Type className="h-4 w-4" />
                </button>
              </div>
              <textarea
                value={notification.message}
                onChange={(e) => handleNotificationChange('message', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                rows={3}
                placeholder="Enter notification message"
                maxLength={120}
              />
              <p className="text-xs text-gray-500 mt-1">{notification.message.length}/120 characters</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Action Button Text
              </label>
              <input
                type="text"
                value={notification.actionText}
                onChange={(e) => handleNotificationChange('actionText', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Open App"
                maxLength={20}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Action URL
              </label>
              <input
                type="url"
                value={notification.actionUrl}
                onChange={(e) => handleNotificationChange('actionUrl', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="https://app.retentionpro.com"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-gray-700">
                  Large Image URL (Optional)
                </label>
                <button
                  onClick={() => generateWithAI('image')}
                  disabled={aiGenerating}
                  className="p-1 text-green-600 hover:bg-green-100 rounded"
                  title="Generate AI Image"
                >
                  <Image className="h-4 w-4" />
                </button>
              </div>
              <input
                type="url"
                value={notification.image}
                onChange={(e) => handleNotificationChange('image', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="https://example.com/image.jpg"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Priority
                </label>
                <select
                  value={notification.priority}
                  onChange={(e) => handleNotificationChange('priority', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="low">Low</option>
                  <option value="normal">Normal</option>
                  <option value="high">High</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Sound
                </label>
                <select
                  value={notification.sound}
                  onChange={(e) => handleNotificationChange('sound', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="default">Default</option>
                  <option value="chime">Chime</option>
                  <option value="bell">Bell</option>
                  <option value="none">Silent</option>
                </select>
              </div>
            </div>
          </div>

          {/* AI Generation Section */}
          <div className="mt-6 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-4">
            <h3 className="text-sm font-medium text-gray-900 mb-3 flex items-center">
              <Bot className="h-4 w-4 mr-2 text-purple-600" />
              AI Assistant
            </h3>
            <div className="space-y-2">
              <button
                onClick={() => generateWithAI('complete')}
                disabled={aiGenerating}
                className="w-full flex items-center justify-center px-3 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:shadow-lg disabled:opacity-50 text-sm"
              >
                <Wand2 className="h-4 w-4 mr-2" />
                {aiGenerating ? 'Generating...' : 'Generate Complete Push'}
              </button>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => generateWithAI('title')}
                  disabled={aiGenerating}
                  className="flex items-center justify-center px-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 text-sm"
                >
                  <Type className="h-4 w-4 mr-1" />
                  Title
                </button>
                <button
                  onClick={() => generateWithAI('message')}
                  disabled={aiGenerating}
                  className="flex items-center justify-center px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 text-sm"
                >
                  <Bot className="h-4 w-4 mr-1" />
                  Message
                </button>
              </div>
            </div>
          </div>

          {/* Test Push */}
          <div className="mt-6">
            <button
              onClick={handleTestPush}
              className="w-full flex items-center justify-center px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm"
            >
              <TestTube className="h-4 w-4 mr-2" />
              Send Test Push
            </button>
          </div>

          {/* Templates */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium text-gray-900">Push Templates</h3>
              <button
                onClick={() => setShowTemplates(true)}
                className="text-blue-600 hover:text-blue-800 text-sm"
              >
                View All Templates
              </button>
            </div>
            <div className="space-y-2">
              {availableTemplates.slice(0, 2).map((template) => (
                <div
                  key={template.id}
                  className="border border-gray-200 rounded-lg p-3 hover:border-blue-300 cursor-pointer transition-all group"
                  onClick={() => useTemplate(template)}
                >
                  <p className="text-sm font-medium text-gray-900 mb-1 group-hover:text-blue-900">{template.name}</p>
                  <p className="text-xs text-gray-600">{template.title}</p>
                  <p className="text-xs text-gray-500">{template.message}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Push Guidelines */}
          <div className="mt-6 bg-purple-50 rounded-lg p-4">
            <h4 className="text-sm font-medium text-purple-900 mb-2">🔔 Push Best Practices</h4>
            <ul className="text-xs text-purple-800 space-y-1">
              <li>• Keep titles under 50 characters</li>
              <li>• Messages should be under 120 characters</li>
              <li>• Use action-oriented language</li>
              <li>• Include clear call-to-action</li>
              <li>• Test on different devices</li>
              <li>• Respect user notification preferences</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Main Content - Push Preview */}
      <div className="flex-1 bg-gray-100">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Push Notification Preview</h2>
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
                <button
                  onClick={() => setPreviewMode('web')}
                  className={`px-3 py-1 rounded text-sm ${
                    previewMode === 'web' ? 'bg-white shadow-sm' : 'text-gray-600'
                  }`}
                >
                  <Globe className="h-4 w-4 mr-1 inline" />
                  Web
                </button>
              </div>
              <Bell className="h-5 w-5 text-gray-600" />
            </div>
          </div>

          <div className="space-y-8">
            {/* Mobile Preview */}
            {previewMode === 'mobile' && (
              <div>
                <h3 className="text-md font-medium text-gray-900 mb-4">Mobile Preview</h3>
                <div className="max-w-sm mx-auto">
                  <div className="bg-black rounded-3xl p-2 shadow-2xl">
                    <div className="bg-gray-900 rounded-2xl overflow-hidden">
                      {/* Phone Status Bar */}
                      <div className="bg-black px-4 py-2 flex justify-between items-center text-white text-xs">
                        <span>9:41</span>
                        <div className="flex items-center space-x-1">
                          <div className="flex space-x-1">
                            <div className="w-1 h-3 bg-white rounded-full"></div>
                            <div className="w-1 h-3 bg-white rounded-full"></div>
                            <div className="w-1 h-3 bg-white rounded-full"></div>
                            <div className="w-1 h-3 bg-white/50 rounded-full"></div>
                          </div>
                          <div className="w-6 h-3 border border-white rounded-sm">
                            <div className="w-4 h-2 bg-white rounded-sm m-0.5"></div>
                          </div>
                        </div>
                      </div>

                      {/* Notification */}
                      <div className="bg-white mx-2 my-2 rounded-lg shadow-lg">
                        <div className="p-4">
                          <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                              <Bell className="h-4 w-4 text-white" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between">
                                <p className="text-sm font-medium text-gray-900">RetentionPro</p>
                                <p className="text-xs text-gray-500">now</p>
                              </div>
                              <p className="text-sm font-semibold text-gray-900 mt-1">
                                {notification.title || 'Your notification title'}
                              </p>
                              <p className="text-sm text-gray-600 mt-1">
                                {notification.message || 'Your notification message will appear here'}
                              </p>
                              {notification.image && (
                                <img
                                  src={notification.image}
                                  alt="Notification"
                                  className="w-full h-32 object-cover rounded mt-2"
                                />
                              )}
                              {notification.actionText && (
                                <div className="mt-3">
                                  <button className="bg-blue-500 text-white px-4 py-2 rounded text-sm font-medium">
                                    {notification.actionText}
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Desktop Preview */}
            {previewMode === 'desktop' && (
              <div>
                <h3 className="text-md font-medium text-gray-900 mb-4">Desktop Preview</h3>
                <div className="max-w-md mx-auto">
                  <div className="bg-white rounded-lg shadow-xl border border-gray-200">
                    <div className="p-4">
                      <div className="flex items-start space-x-3">
                        <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Bell className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <p className="text-sm font-medium text-gray-900">RetentionPro</p>
                            <button className="text-gray-400 hover:text-gray-600">
                              <span className="sr-only">Close</span>
                              ×
                            </button>
                          </div>
                          <p className="text-base font-semibold text-gray-900 mt-1">
                            {notification.title || 'Your notification title'}
                          </p>
                          <p className="text-sm text-gray-600 mt-1">
                            {notification.message || 'Your notification message will appear here'}
                          </p>
                          {notification.image && (
                            <img
                              src={notification.image}
                              alt="Notification"
                              className="w-full h-32 object-cover rounded mt-3"
                            />
                          )}
                          {notification.actionText && (
                            <div className="mt-3 flex space-x-2">
                              <button className="bg-blue-500 text-white px-4 py-2 rounded text-sm hover:bg-blue-600 font-medium">
                                {notification.actionText}
                              </button>
                              <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded text-sm hover:bg-gray-50">
                                Dismiss
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Web Push Preview */}
            {previewMode === 'web' && (
              <div>
                <h3 className="text-md font-medium text-gray-900 mb-4">Web Push Preview</h3>
                <div className="max-w-sm mx-auto">
                  <div className="bg-gray-800 text-white rounded-lg shadow-xl p-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center flex-shrink-0">
                        <Bell className="h-4 w-4 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium text-white">RetentionPro</p>
                          <p className="text-xs text-gray-300">now</p>
                        </div>
                        <p className="text-sm font-semibold text-white mt-1">
                          {notification.title || 'Your notification title'}
                        </p>
                        <p className="text-sm text-gray-200 mt-1">
                          {notification.message || 'Your notification message will appear here'}
                        </p>
                        {notification.image && (
                          <img
                            src={notification.image}
                            alt="Notification"
                            className="w-full h-24 object-cover rounded mt-2"
                          />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Push Analytics Preview */}
          <div className="mt-8 max-w-2xl mx-auto bg-white rounded-lg shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Target className="h-5 w-5 mr-2" />
              Push Notification Analytics
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">98.5%</div>
                <div className="text-sm text-gray-500">Delivery Rate</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">45.2%</div>
                <div className="text-sm text-gray-500">Open Rate</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">12.8%</div>
                <div className="text-sm text-gray-500">Click Rate</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">3.4%</div>
                <div className="text-sm text-gray-500">Conversion Rate</div>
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
              <h2 className="text-xl font-semibold text-gray-900">Push Notification Templates</h2>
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
                    <div className="bg-gray-800 text-white rounded p-3 mb-2">
                      <p className="text-sm font-medium">{template.title}</p>
                      <p className="text-xs text-gray-300">{template.message}</p>
                    </div>
                    <span className="text-xs text-blue-600">{template.category}</span>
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

export default PushBuilder;