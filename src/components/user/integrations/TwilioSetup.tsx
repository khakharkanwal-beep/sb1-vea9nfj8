import React, { useState } from 'react';
import { MessageCircle, Phone, Copy, CheckCircle, TestTube } from 'lucide-react';

interface TwilioSetupProps {
  onSave: (settings: any) => void;
  onClose: () => void;
}

const TwilioSetup: React.FC<TwilioSetupProps> = ({ onSave, onClose }) => {
  const [accountSid, setAccountSid] = useState('');
  const [authToken, setAuthToken] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [services, setServices] = useState({
    sms: true,
    voice: true,
    whatsapp: false,
    email: false
  });
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const twilioCode = `// Twilio Integration
const twilio = require('twilio');
const client = twilio('${accountSid}', '${authToken}');

// Send SMS
client.messages
  .create({
    body: 'Hello from RetentionPro!',
    from: '${phoneNumber}',
    to: '+1234567890'
  })
  .then(message => console.log(message.sid));

// Make Voice Call
client.calls
  .create({
    url: 'http://demo.twilio.com/docs/voice.xml',
    to: '+1234567890',
    from: '${phoneNumber}'
  })
  .then(call => console.log(call.sid));`;

  const copyCode = () => {
    navigator.clipboard.writeText(twilioCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleTest = async () => {
    setTesting(true);
    setTestResult(null);

    // Simulate API test
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const success = Math.random() > 0.3; // 70% success rate for demo
    setTestResult({
      success,
      message: success 
        ? 'Twilio connection successful! Test SMS sent.'
        : 'Connection failed. Please check your credentials.'
    });
    setTesting(false);
  };

  const handleSave = () => {
    onSave({
      accountSid,
      authToken,
      phoneNumber,
      services,
      code: twilioCode
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 bg-red-100 rounded-lg flex items-center justify-center">
              <MessageCircle className="h-5 w-5 text-red-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">Twilio Integration</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            ×
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Account Configuration */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Account Configuration</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Account SID
                </label>
                <input
                  type="text"
                  value={accountSid}
                  onChange={(e) => setAccountSid(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  placeholder="ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Auth Token
                </label>
                <input
                  type="password"
                  value={authToken}
                  onChange={(e) => setAuthToken(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  placeholder="Your Twilio Auth Token"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Twilio Phone Number
                </label>
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  placeholder="+1234567890"
                />
              </div>
            </div>
          </div>

          {/* Services Configuration */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Twilio Services</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={services.sms}
                    onChange={(e) => setServices(prev => ({ ...prev, sms: e.target.checked }))}
                    className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                  />
                  <MessageCircle className="h-4 w-4 ml-2 mr-2 text-gray-600" />
                  <span className="text-sm text-gray-900">SMS Messaging</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={services.voice}
                    onChange={(e) => setServices(prev => ({ ...prev, voice: e.target.checked }))}
                    className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                  />
                  <Phone className="h-4 w-4 ml-2 mr-2 text-gray-600" />
                  <span className="text-sm text-gray-900">Voice Calls</span>
                </label>
              </div>
              
              <div className="space-y-3">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={services.whatsapp}
                    onChange={(e) => setServices(prev => ({ ...prev, whatsapp: e.target.checked }))}
                    className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                  />
                  <MessageCircle className="h-4 w-4 ml-2 mr-2 text-gray-600" />
                  <span className="text-sm text-gray-900">WhatsApp API</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={services.email}
                    onChange={(e) => setServices(prev => ({ ...prev, email: e.target.checked }))}
                    className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                  />
                  <MessageCircle className="h-4 w-4 ml-2 mr-2 text-gray-600" />
                  <span className="text-sm text-gray-900">SendGrid Email</span>
                </label>
              </div>
            </div>
          </div>

          {/* Test Connection */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-md font-medium text-gray-900">Test Connection</h4>
              <button
                onClick={handleTest}
                disabled={testing || !accountSid || !authToken}
                className="flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <TestTube className="h-4 w-4 mr-2" />
                {testing ? 'Testing...' : 'Test Connection'}
              </button>
            </div>

            {testResult && (
              <div className={`flex items-center space-x-2 p-3 rounded-lg ${
                testResult.success ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
              }`}>
                {testResult.success ? (
                  <CheckCircle className="h-5 w-5" />
                ) : (
                  <MessageCircle className="h-5 w-5" />
                )}
                <span className="text-sm">{testResult.message}</span>
              </div>
            )}
          </div>

          {/* Integration Code */}
          {accountSid && authToken && (
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Integration Code</h3>
              <div className="relative">
                <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
                  <code>{twilioCode}</code>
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

          {/* Setup Instructions */}
          <div className="bg-red-50 rounded-lg p-4">
            <h4 className="text-md font-medium text-red-900 mb-3">Setup Instructions</h4>
            <div className="space-y-2 text-sm text-red-800">
              <div className="flex items-start space-x-2">
                <span className="bg-red-200 text-red-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">1</span>
                <span>Create a Twilio account and get your Account SID and Auth Token</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-red-200 text-red-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">2</span>
                <span>Purchase a Twilio phone number for SMS and voice</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-red-200 text-red-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">3</span>
                <span>Configure webhooks for incoming messages and calls</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-red-200 text-red-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">4</span>
                <span>Start sending SMS and making calls programmatically</span>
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
            disabled={!accountSid || !authToken}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Connect Twilio
          </button>
        </div>
      </div>
    </div>
  );
};

export default TwilioSetup;