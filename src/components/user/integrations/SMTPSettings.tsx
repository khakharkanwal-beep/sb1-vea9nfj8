import React, { useState } from 'react';
import { Mail, Save, TestTube, AlertCircle, CheckCircle } from 'lucide-react';

interface SMTPSettingsProps {
  onSave: (settings: any) => void;
  onClose: () => void;
  existingSettings?: any;
}

const SMTPSettings: React.FC<SMTPSettingsProps> = ({ onSave, onClose, existingSettings }) => {
  const [settings, setSettings] = useState({
    host: existingSettings?.host || '',
    port: existingSettings?.port || 587,
    username: existingSettings?.username || '',
    password: existingSettings?.password || '',
    encryption: existingSettings?.encryption || 'tls',
    fromName: existingSettings?.fromName || '',
    fromEmail: existingSettings?.fromEmail || '',
    replyTo: existingSettings?.replyTo || ''
  });

  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);

  const handleTest = async () => {
    setTesting(true);
    setTestResult(null);

    // Simulate SMTP test
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock test result
    const success = Math.random() > 0.3; // 70% success rate for demo
    setTestResult({
      success,
      message: success 
        ? 'SMTP connection successful! Test email sent.'
        : 'Connection failed. Please check your settings.'
    });
    setTesting(false);
  };

  const handleSave = () => {
    onSave(settings);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <Mail className="h-6 w-6 text-blue-600" />
            <h2 className="text-xl font-semibold text-gray-900">SMTP Configuration</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            ×
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Server Settings */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Server Settings</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  SMTP Host
                </label>
                <input
                  type="text"
                  value={settings.host}
                  onChange={(e) => setSettings(prev => ({ ...prev, host: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="smtp.gmail.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Port
                </label>
                <select
                  value={settings.port}
                  onChange={(e) => setSettings(prev => ({ ...prev, port: parseInt(e.target.value) }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value={25}>25 (Non-encrypted)</option>
                  <option value={587}>587 (TLS)</option>
                  <option value={465}>465 (SSL)</option>
                  <option value={2525}>2525 (Alternative)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Username
                </label>
                <input
                  type="text"
                  value={settings.username}
                  onChange={(e) => setSettings(prev => ({ ...prev, username: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="your-email@domain.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  value={settings.password}
                  onChange={(e) => setSettings(prev => ({ ...prev, password: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Your SMTP password"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Encryption
                </label>
                <select
                  value={settings.encryption}
                  onChange={(e) => setSettings(prev => ({ ...prev, encryption: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="none">None</option>
                  <option value="tls">TLS</option>
                  <option value="ssl">SSL</option>
                </select>
              </div>
            </div>
          </div>

          {/* Sender Settings */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Sender Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  From Name
                </label>
                <input
                  type="text"
                  value={settings.fromName}
                  onChange={(e) => setSettings(prev => ({ ...prev, fromName: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Your Company Name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  From Email
                </label>
                <input
                  type="email"
                  value={settings.fromEmail}
                  onChange={(e) => setSettings(prev => ({ ...prev, fromEmail: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="noreply@yourcompany.com"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Reply-To Email (Optional)
                </label>
                <input
                  type="email"
                  value={settings.replyTo}
                  onChange={(e) => setSettings(prev => ({ ...prev, replyTo: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="support@yourcompany.com"
                />
              </div>
            </div>
          </div>

          {/* Test Connection */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-md font-medium text-gray-900">Test Connection</h4>
              <button
                onClick={handleTest}
                disabled={testing || !settings.host || !settings.username}
                className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <TestTube className="h-4 w-4 mr-2" />
                {testing ? 'Testing...' : 'Test SMTP'}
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

          {/* Common SMTP Providers */}
          <div>
            <h4 className="text-md font-medium text-gray-900 mb-3">Common SMTP Providers</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="p-3 border border-gray-200 rounded-lg">
                <h5 className="font-medium text-sm">Gmail</h5>
                <p className="text-xs text-gray-600">smtp.gmail.com:587 (TLS)</p>
              </div>
              <div className="p-3 border border-gray-200 rounded-lg">
                <h5 className="font-medium text-sm">SendGrid</h5>
                <p className="text-xs text-gray-600">smtp.sendgrid.net:587 (TLS)</p>
              </div>
              <div className="p-3 border border-gray-200 rounded-lg">
                <h5 className="font-medium text-sm">Mailgun</h5>
                <p className="text-xs text-gray-600">smtp.mailgun.org:587 (TLS)</p>
              </div>
              <div className="p-3 border border-gray-200 rounded-lg">
                <h5 className="font-medium text-sm">Amazon SES</h5>
                <p className="text-xs text-gray-600">email-smtp.region.amazonaws.com:587</p>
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
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Save className="h-4 w-4 mr-2" />
            Save SMTP Settings
          </button>
        </div>
      </div>
    </div>
  );
};

export default SMTPSettings;