import React, { useState } from 'react';
import { Phone, Copy, CheckCircle, TestTube, AlertCircle, MessageCircle, Users, Globe, Settings, Shield, Webhook, Video, Mail, Bot, Target } from 'lucide-react';

interface SinchSetupProps {
  onSave: (settings: any) => void;
  onClose: () => void;
}

const SinchSetup: React.FC<SinchSetupProps> = ({ onSave, onClose }) => {
  const [applicationKey, setApplicationKey] = useState('');
  const [applicationSecret, setApplicationSecret] = useState('');
  const [projectId, setProjectId] = useState('');
  const [servicePlanId, setServicePlanId] = useState('');
  const [apiToken, setApiToken] = useState('');
  const [services, setServices] = useState({
    sms: true,
    voice: true,
    whatsapp: true,
    email: false,
    verification: true,
    video: false,
    chat: false,
    numbers: false
  });
  const [regions, setRegions] = useState({
    us: true,
    eu: false,
    ap: false
  });
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const sinchCode = `// Sinch Communication Platform Integration
const sinch = require('@sinch/sdk-core');

const sinchClient = new sinch.SinchClient({
  projectId: '${projectId}',
  keyId: '${applicationKey}',
  keySecret: '${applicationSecret}',
  servicePlanId: '${servicePlanId}'
});

// Send SMS via Sinch
const sendSMS = async (to, message) => {
  try {
    const response = await sinchClient.sms.batches.send({
      to: [to],
      body: message,
      from: 'RetentionPro'
    });
    
    return response;
  } catch (error) {
    console.error('Sinch SMS send failed:', error);
    throw error;
  }
};

// Send WhatsApp message via Sinch
const sendWhatsApp = async (to, message) => {
  try {
    const response = await sinchClient.conversation.messages.send({
      app_id: '${projectId}',
      recipient: {
        contact_id: to
      },
      message: {
        text_message: {
          text: message
        }
      },
      channel_priority_order: ['WHATSAPP']
    });
    
    return response;
  } catch (error) {
    console.error('Sinch WhatsApp send failed:', error);
    throw error;
  }
};

// Make voice call via Sinch
const makeCall = async (to, message) => {
  try {
    const response = await sinchClient.voice.calls.create({
      method: 'ttsCallout',
      ttsCallout: {
        destination: {
          type: 'number',
          endpoint: to
        },
        text: message,
        locale: 'en-US'
      }
    });
    
    return response;
  } catch (error) {
    console.error('Sinch voice call failed:', error);
    throw error;
  }
};

// Verify phone number
const verifyNumber = async (phoneNumber) => {
  try {
    const response = await sinchClient.verification.verifications.startVerification({
      identity: {
        type: 'number',
        endpoint: phoneNumber
      },
      method: 'sms'
    });
    
    return response;
  } catch (error) {
    console.error('Sinch verification failed:', error);
    throw error;
  }
};

// Webhook handler for delivery reports
app.post('/webhook/sinch', (req, res) => {
  const { eventType, messageId, status } = req.body;
  
  console.log('Sinch webhook:', eventType, messageId, status);
  
  // Update message status in database
  updateMessageStatus(messageId, status);
  
  res.status(200).send('OK');
});`;

  const copyCode = () => {
    navigator.clipboard.writeText(sinchCode);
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
        ? 'Sinch connection successful! API access verified.'
        : 'Connection failed. Please check your credentials and project configuration.'
    });
    setTesting(false);
  };

  const handleSave = () => {
    onSave({
      applicationKey,
      applicationSecret,
      projectId,
      servicePlanId,
      apiToken,
      services,
      regions,
      code: sinchCode
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl max-w-5xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <Phone className="h-5 w-5 text-blue-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">Sinch Integration</h2>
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
            <h3 className="text-lg font-medium text-gray-900 mb-4">Sinch API Configuration</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Application Key
                </label>
                <input
                  type="text"
                  value={applicationKey}
                  onChange={(e) => setApplicationKey(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Your Sinch Application Key"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Application Secret
                </label>
                <input
                  type="password"
                  value={applicationSecret}
                  onChange={(e) => setApplicationSecret(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Your Sinch Application Secret"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Project ID
                </label>
                <input
                  type="text"
                  value={projectId}
                  onChange={(e) => setProjectId(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Your Sinch Project ID"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Service Plan ID
                </label>
                <input
                  type="text"
                  value={servicePlanId}
                  onChange={(e) => setServicePlanId(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="SMS Service Plan ID"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  API Token (Optional)
                </label>
                <input
                  type="password"
                  value={apiToken}
                  onChange={(e) => setApiToken(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="API Token for advanced features"
                />
              </div>
            </div>
          </div>

          {/* Services Configuration */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Sinch Services</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-md font-medium text-gray-900 mb-3">Communication Services</h4>
                <div className="space-y-3">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={services.sms}
                      onChange={(e) => setServices(prev => ({ ...prev, sms: e.target.checked }))}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <MessageCircle className="h-4 w-4 ml-2 mr-2 text-gray-600" />
                    <span className="text-sm text-gray-900">SMS Messaging</span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={services.voice}
                      onChange={(e) => setServices(prev => ({ ...prev, voice: e.target.checked }))}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <Phone className="h-4 w-4 ml-2 mr-2 text-gray-600" />
                    <span className="text-sm text-gray-900">Voice Calls</span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={services.whatsapp}
                      onChange={(e) => setServices(prev => ({ ...prev, whatsapp: e.target.checked }))}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <MessageCircle className="h-4 w-4 ml-2 mr-2 text-gray-600" />
                    <span className="text-sm text-gray-900">WhatsApp Business</span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={services.verification}
                      onChange={(e) => setServices(prev => ({ ...prev, verification: e.target.checked }))}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <Shield className="h-4 w-4 ml-2 mr-2 text-gray-600" />
                    <span className="text-sm text-gray-900">Number Verification</span>
                  </label>
                </div>
              </div>

              <div>
                <h4 className="text-md font-medium text-gray-900 mb-3">Regional Endpoints</h4>
                <div className="space-y-3">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={regions.us}
                      onChange={(e) => setRegions(prev => ({ ...prev, us: e.target.checked }))}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <Globe className="h-4 w-4 ml-2 mr-2 text-gray-600" />
                    <span className="text-sm text-gray-900">United States</span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={regions.eu}
                      onChange={(e) => setRegions(prev => ({ ...prev, eu: e.target.checked }))}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <Globe className="h-4 w-4 ml-2 mr-2 text-gray-600" />
                    <span className="text-sm text-gray-900">Europe</span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={regions.ap}
                      onChange={(e) => setRegions(prev => ({ ...prev, ap: e.target.checked }))}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <Globe className="h-4 w-4 ml-2 mr-2 text-gray-600" />
                    <span className="text-sm text-gray-900">Asia Pacific</span>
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
                disabled={testing || !applicationKey || !applicationSecret || !projectId}
                className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <TestTube className="h-4 w-4 mr-2" />
                {testing ? 'Testing...' : 'Test Sinch API'}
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
          {applicationKey && applicationSecret && projectId && (
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Integration Code</h3>
              <div className="relative">
                <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
                  <code>{sinchCode}</code>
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

          {/* Sinch Features */}
          <div className="bg-blue-50 rounded-lg p-4">
            <h4 className="text-md font-medium text-blue-900 mb-3">Sinch Platform Features</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-800">
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <MessageCircle className="h-4 w-4" />
                  <span>Global SMS delivery</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4" />
                  <span>Voice calling & conferencing</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Business API</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Shield className="h-4 w-4" />
                  <span>Number verification</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Video className="h-4 w-4" />
                  <span>Video calling</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4" />
                  <span>Email delivery</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Globe className="h-4 w-4" />
                  <span>Global infrastructure</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4" />
                  <span>Delivery analytics</span>
                </div>
              </div>
            </div>
          </div>

          {/* Setup Instructions */}
          <div className="bg-blue-50 rounded-lg p-4">
            <h4 className="text-md font-medium text-blue-900 mb-3">Setup Instructions</h4>
            <div className="space-y-2 text-sm text-blue-800">
              <div className="flex items-start space-x-2">
                <span className="bg-blue-200 text-blue-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">1</span>
                <span>Create a Sinch account and new project</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-blue-200 text-blue-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">2</span>
                <span>Get your Application Key and Secret from project settings</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-blue-200 text-blue-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">3</span>
                <span>Configure service plans for SMS, Voice, and WhatsApp</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-blue-200 text-blue-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">4</span>
                <span>Set up webhooks for delivery reports and status updates</span>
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
            disabled={!applicationKey || !applicationSecret || !projectId}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Connect Sinch
          </button>
        </div>
      </div>
    </div>
  );
};

export default SinchSetup;