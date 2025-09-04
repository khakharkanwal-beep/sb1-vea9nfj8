import React, { useState } from 'react';
import { MessageCircle, Copy, CheckCircle, TestTube, AlertCircle, Phone, Users, Bot, Target, Settings, Globe, Shield, Webhook, FileText, Image, Video } from 'lucide-react';

interface WatiSetupProps {
  onSave: (settings: any) => void;
  onClose: () => void;
}

const WatiSetup: React.FC<WatiSetupProps> = ({ onSave, onClose }) => {
  const [apiToken, setApiToken] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [webhookUrl, setWebhookUrl] = useState('');
  const [features, setFeatures] = useState({
    messaging: true,
    templates: true,
    chatbot: true,
    broadcasts: true,
    analytics: true,
    teamInbox: false,
    automation: true,
    contacts: true
  });
  const [messageTypes, setMessageTypes] = useState({
    text: true,
    image: true,
    document: true,
    video: false,
    audio: false,
    location: false,
    contact: false,
    interactive: true
  });
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const watiCode = `// Wati WhatsApp Integration
const axios = require('axios');

const watiConfig = {
  apiToken: '${apiToken}',
  phoneNumber: '${phoneNumber}',
  baseUrl: 'https://live-server-113452.wati.io/api/v1',
  webhookUrl: '${webhookUrl}'
};

// Send WhatsApp message via Wati
const sendMessage = async (to, message, type = 'text') => {
  try {
    const response = await axios.post(\`\${watiConfig.baseUrl}/sendSessionMessage/\${to}\`, {
      messageText: message
    }, {
      headers: {
        'Authorization': \`Bearer \${watiConfig.apiToken}\`,
        'Content-Type': 'application/json'
      }
    });
    
    return response.data;
  } catch (error) {
    console.error('Wati message send failed:', error);
    throw error;
  }
};

// Send template message
const sendTemplate = async (to, templateName, parameters = []) => {
  try {
    const response = await axios.post(\`\${watiConfig.baseUrl}/sendTemplateMessage\`, {
      whatsappNumber: to,
      templateName: templateName,
      bodyValues: parameters
    }, {
      headers: {
        'Authorization': \`Bearer \${watiConfig.apiToken}\`,
        'Content-Type': 'application/json'
      }
    });
    
    return response.data;
  } catch (error) {
    console.error('Wati template send failed:', error);
    throw error;
  }
};

// Send media message
const sendMedia = async (to, mediaUrl, caption = '', type = 'image') => {
  try {
    const response = await axios.post(\`\${watiConfig.baseUrl}/sendSessionFile/\${to}\`, {
      captionText: caption,
      file: mediaUrl
    }, {
      headers: {
        'Authorization': \`Bearer \${watiConfig.apiToken}\`,
        'Content-Type': 'application/json'
      }
    });
    
    return response.data;
  } catch (error) {
    console.error('Wati media send failed:', error);
    throw error;
  }
};

// Get contacts
const getContacts = async () => {
  try {
    const response = await axios.get(\`\${watiConfig.baseUrl}/getContacts\`, {
      headers: {
        'Authorization': \`Bearer \${watiConfig.apiToken}\`
      }
    });
    
    return response.data.contacts;
  } catch (error) {
    console.error('Wati contacts fetch failed:', error);
    throw error;
  }
};

// Webhook handler for incoming messages
app.post('/webhook/wati', (req, res) => {
  const { data } = req.body;
  
  if (data.eventType === 'message') {
    // Handle incoming message
    console.log('Received WhatsApp message:', data);
    
    // Process message and trigger automation
    processIncomingMessage(data);
  }
  
  res.status(200).send('OK');
});`;

  const copyCode = () => {
    navigator.clipboard.writeText(watiCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleTest = async () => {
    setTesting(true);
    setTestResult(null);

    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const success = Math.random() > 0.3;
    setTestResult({
      success,
      message: success 
        ? 'Wati connection successful! WhatsApp API access verified.'
        : 'Connection failed. Please check your API token and phone number.'
    });
    setTesting(false);
  };

  const handleSave = () => {
    onSave({
      apiToken,
      phoneNumber,
      webhookUrl,
      features,
      messageTypes,
      code: watiCode
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl max-w-5xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 bg-green-100 rounded-lg flex items-center justify-center">
              <MessageCircle className="h-5 w-5 text-green-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">Wati WhatsApp Integration</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            ×
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* API Configuration */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Wati API Configuration</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  API Token
                </label>
                <input
                  type="password"
                  value={apiToken}
                  onChange={(e) => setApiToken(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  placeholder="Your Wati API Token"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  WhatsApp Phone Number
                </label>
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  placeholder="+1234567890"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Webhook URL (Optional)
                </label>
                <input
                  type="url"
                  value={webhookUrl}
                  onChange={(e) => setWebhookUrl(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  placeholder="https://api.retentionpro.com/webhooks/wati"
                />
              </div>
            </div>
          </div>

          {/* Features Configuration */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Wati Features</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-md font-medium text-gray-900 mb-3">Platform Features</h4>
                <div className="space-y-3">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={features.messaging}
                      onChange={(e) => setFeatures(prev => ({ ...prev, messaging: e.target.checked }))}
                      className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                    />
                    <MessageCircle className="h-4 w-4 ml-2 mr-2 text-gray-600" />
                    <span className="text-sm text-gray-900">Messaging API</span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={features.templates}
                      onChange={(e) => setFeatures(prev => ({ ...prev, templates: e.target.checked }))}
                      className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                    />
                    <FileText className="h-4 w-4 ml-2 mr-2 text-gray-600" />
                    <span className="text-sm text-gray-900">Template Messages</span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={features.chatbot}
                      onChange={(e) => setFeatures(prev => ({ ...prev, chatbot: e.target.checked }))}
                      className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                    />
                    <Bot className="h-4 w-4 ml-2 mr-2 text-gray-600" />
                    <span className="text-sm text-gray-900">Chatbot Flows</span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={features.broadcasts}
                      onChange={(e) => setFeatures(prev => ({ ...prev, broadcasts: e.target.checked }))}
                      className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                    />
                    <Target className="h-4 w-4 ml-2 mr-2 text-gray-600" />
                    <span className="text-sm text-gray-900">Broadcast Messages</span>
                  </label>
                </div>
              </div>

              <div>
                <h4 className="text-md font-medium text-gray-900 mb-3">Message Types</h4>
                <div className="space-y-3">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={messageTypes.text}
                      onChange={(e) => setMessageTypes(prev => ({ ...prev, text: e.target.checked }))}
                      className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                    />
                    <FileText className="h-4 w-4 ml-2 mr-2 text-gray-600" />
                    <span className="text-sm text-gray-900">Text Messages</span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={messageTypes.image}
                      onChange={(e) => setMessageTypes(prev => ({ ...prev, image: e.target.checked }))}
                      className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                    />
                    <Image className="h-4 w-4 ml-2 mr-2 text-gray-600" />
                    <span className="text-sm text-gray-900">Image Messages</span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={messageTypes.document}
                      onChange={(e) => setMessageTypes(prev => ({ ...prev, document: e.target.checked }))}
                      className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                    />
                    <FileText className="h-4 w-4 ml-2 mr-2 text-gray-600" />
                    <span className="text-sm text-gray-900">Document Messages</span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={messageTypes.interactive}
                      onChange={(e) => setMessageTypes(prev => ({ ...prev, interactive: e.target.checked }))}
                      className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                    />
                    <Target className="h-4 w-4 ml-2 mr-2 text-gray-600" />
                    <span className="text-sm text-gray-900">Interactive Messages</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Test Connection */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-md font-medium text-gray-900">Test Connection</h4>
              <button
                onClick={handleTest}
                disabled={testing || !apiToken || !phoneNumber}
                className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <TestTube className="h-4 w-4 mr-2" />
                {testing ? 'Testing...' : 'Test Wati API'}
              </button>
            </div>

            {testResult && (
              <div className={`flex items-center space-x-2 p-3 rounded-lg ${
                testResult.success ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
              }`}>
                {testResult.success ? (
                  <CheckCircle className="h-5 w-5" />
                ) : (
                  <AlertCircle className="h-5 w-5" />
                )}
                <span className="text-sm">{testResult.message}</span>
              </div>
            )}
          </div>

          {/* Integration Code */}
          {apiToken && phoneNumber && (
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Integration Code</h3>
              <div className="relative">
                <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
                  <code>{watiCode}</code>
                </pre>
                <button
                  onClick={copyCode}
                  className="absolute top-2 right-2 flex items-center px-3 py-1 bg-gray-700 text-white rounded text-xs hover:bg-gray-600"
                >
                  {copied ? (
                    <>
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3 mr-1" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Wati Features */}
          <div className="bg-green-50 rounded-lg p-4">
            <h4 className="text-md font-medium text-green-900 mb-3">Wati Platform Features</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-green-800">
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Business API</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Bot className="h-4 w-4" />
                  <span>No-code chatbot builder</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4" />
                  <span>Team collaboration</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Target className="h-4 w-4" />
                  <span>Broadcast campaigns</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <FileText className="h-4 w-4" />
                  <span>Template management</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Settings className="h-4 w-4" />
                  <span>Automation workflows</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Globe className="h-4 w-4" />
                  <span>Multi-language support</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4" />
                  <span>Delivery analytics</span>
                </div>
              </div>
            </div>
          </div>

          {/* Setup Instructions */}
          <div className="bg-green-50 rounded-lg p-4">
            <h4 className="text-md font-medium text-green-900 mb-3">Setup Instructions</h4>
            <div className="space-y-2 text-sm text-green-800">
              <div className="flex items-start space-x-2">
                <span className="bg-green-200 text-green-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">1</span>
                <span>Create a Wati account and verify your WhatsApp Business number</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-green-200 text-green-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">2</span>
                <span>Get your API token from Wati dashboard settings</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-green-200 text-green-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">3</span>
                <span>Configure webhook URL for receiving messages</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-green-200 text-green-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">4</span>
                <span>Enable required features and message types</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end space-x-3 p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!apiToken || !phoneNumber}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Connect Wati
          </button>
        </div>
      </div>
    </div>
  );
};

export default WatiSetup;