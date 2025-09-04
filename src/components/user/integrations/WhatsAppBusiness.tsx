import React, { useState } from 'react';
import { Phone, CheckCircle, AlertCircle, Copy, ExternalLink, MessageCircle } from 'lucide-react';

interface WhatsAppBusinessProps {
  onSave: (settings: any) => void;
  onClose: () => void;
  existingSettings?: any;
}

const WhatsAppBusiness: React.FC<WhatsAppBusinessProps> = ({ onSave, onClose, existingSettings }) => {
  const [step, setStep] = useState(1);
  const [settings, setSettings] = useState({
    businessName: existingSettings?.businessName || '',
    phoneNumber: existingSettings?.phoneNumber || '',
    accessToken: existingSettings?.accessToken || '',
    webhookUrl: existingSettings?.webhookUrl || '',
    verifyToken: existingSettings?.verifyToken || '',
    businessId: existingSettings?.businessId || '',
    verified: existingSettings?.verified || false
  });

  const [verificationCode, setVerificationCode] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  const handleVerifyNumber = async () => {
    setIsVerifying(true);
    // Simulate verification process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock verification success
    setSettings(prev => ({ ...prev, verified: true }));
    setIsVerifying(false);
    setStep(3);
  };

  const handleSave = () => {
    onSave(settings);
  };

  const webhookUrl = `https://api.retentionpro.com/webhooks/whatsapp/${settings.businessId}`;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <Phone className="h-6 w-6 text-green-600" />
            <h2 className="text-xl font-semibold text-gray-900">WhatsApp Business Integration</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            ×
          </button>
        </div>

        <div className="p-6">
          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center space-x-4">
              <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                step >= 1 ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-600'
              }`}>
                1
              </div>
              <div className={`w-16 h-1 ${step >= 2 ? 'bg-green-600' : 'bg-gray-200'}`} />
              <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                step >= 2 ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-600'
              }`}>
                2
              </div>
              <div className={`w-16 h-1 ${step >= 3 ? 'bg-green-600' : 'bg-gray-200'}`} />
              <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                step >= 3 ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-600'
              }`}>
                3
              </div>
            </div>
          </div>

          {/* Step 1: Business Information */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Business Information</h3>
                <p className="text-gray-600">Enter your WhatsApp Business account details</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Business Name
                  </label>
                  <input
                    type="text"
                    value={settings.businessName}
                    onChange={(e) => setSettings(prev => ({ ...prev, businessName: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    placeholder="Your Business Name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Business Phone Number
                  </label>
                  <input
                    type="tel"
                    value={settings.phoneNumber}
                    onChange={(e) => setSettings(prev => ({ ...prev, phoneNumber: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    placeholder="+1234567890"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    WhatsApp Business API Access Token
                  </label>
                  <input
                    type="password"
                    value={settings.accessToken}
                    onChange={(e) => setSettings(prev => ({ ...prev, accessToken: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    placeholder="Your WhatsApp Business API Access Token"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Business Account ID
                  </label>
                  <input
                    type="text"
                    value={settings.businessId}
                    onChange={(e) => setSettings(prev => ({ ...prev, businessId: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    placeholder="Your WhatsApp Business Account ID"
                  />
                </div>
              </div>

              <div className="bg-blue-50 rounded-lg p-4">
                <h4 className="text-sm font-medium text-blue-900 mb-2">How to get your credentials:</h4>
                <ol className="text-sm text-blue-800 space-y-1">
                  <li>1. Go to <a href="https://developers.facebook.com" target="_blank" className="underline">Facebook Developers</a></li>
                  <li>2. Create a new app or select existing WhatsApp Business app</li>
                  <li>3. Navigate to WhatsApp → Getting Started</li>
                  <li>4. Copy your Access Token and Business Account ID</li>
                </ol>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => setStep(2)}
                  disabled={!settings.businessName || !settings.phoneNumber || !settings.accessToken}
                  className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next: Verify Number
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Phone Number Verification */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Verify Phone Number</h3>
                <p className="text-gray-600">We'll send a verification code to {settings.phoneNumber}</p>
              </div>

              <div className="max-w-md mx-auto">
                <div className="bg-gray-50 rounded-lg p-6 text-center mb-6">
                  <MessageCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
                  <p className="text-sm text-gray-600 mb-4">
                    A verification code will be sent to your WhatsApp Business number
                  </p>
                  <button
                    onClick={handleVerifyNumber}
                    disabled={isVerifying}
                    className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 disabled:opacity-50"
                  >
                    {isVerifying ? 'Sending Code...' : 'Send Verification Code'}
                  </button>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Verification Code
                  </label>
                  <input
                    type="text"
                    value={verificationCode}
                    onChange={(e) => setVerificationCode(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 text-center text-lg tracking-widest"
                    placeholder="000000"
                    maxLength={6}
                  />
                </div>
              </div>

              <div className="flex justify-between">
                <button
                  onClick={() => setStep(1)}
                  className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Back
                </button>
                <button
                  onClick={handleVerifyNumber}
                  disabled={!verificationCode || verificationCode.length !== 6}
                  className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Verify & Continue
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Webhook Configuration */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Phone Number Verified!</h3>
                <p className="text-gray-600">Configure webhook to receive messages</p>
              </div>

              <div className="bg-green-50 rounded-lg p-4 mb-6">
                <div className="flex items-center space-x-2 mb-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-sm font-medium text-green-900">Business Verified</span>
                </div>
                <p className="text-sm text-green-800">
                  {settings.businessName} ({settings.phoneNumber}) is now connected to RetentionPro
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Webhook URL
                  </label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="text"
                      value={webhookUrl}
                      readOnly
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                    />
                    <button
                      onClick={() => navigator.clipboard.writeText(webhookUrl)}
                      className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                      <Copy className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Verify Token
                  </label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="text"
                      value={`rp_${Math.random().toString(36).substr(2, 9)}`}
                      readOnly
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                    />
                    <button className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                      <Copy className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 rounded-lg p-4">
                <h4 className="text-sm font-medium text-blue-900 mb-2">Configure Webhook in Facebook:</h4>
                <ol className="text-sm text-blue-800 space-y-1">
                  <li>1. Go to your WhatsApp Business app in Facebook Developers</li>
                  <li>2. Navigate to WhatsApp → Configuration</li>
                  <li>3. Add the webhook URL and verify token above</li>
                  <li>4. Subscribe to messages, message_deliveries, and message_reads</li>
                </ol>
                <a
                  href="https://developers.facebook.com"
                  target="_blank"
                  className="inline-flex items-center mt-2 text-blue-600 hover:text-blue-800"
                >
                  Open Facebook Developers
                  <ExternalLink className="h-4 w-4 ml-1" />
                </a>
              </div>

              <div className="flex justify-between">
                <button
                  onClick={() => setStep(2)}
                  className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Back
                </button>
                <button
                  onClick={handleSave}
                  className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                >
                  Complete Setup
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WhatsAppBusiness;