import React, { useState } from 'react';
import { Mail, Save, TestTube, CheckCircle, AlertCircle, Settings, Globe, Shield, Key } from 'lucide-react';

interface EmailSettingsProps {
  onSave: (settings: any) => void;
  onClose: () => void;
  existingSettings?: any;
}

const EmailSettings: React.FC<EmailSettingsProps> = ({ onSave, onClose, existingSettings }) => {
  const [emailProvider, setEmailProvider] = useState(existingSettings?.provider || 'smtp');
  const [smtpSettings, setSmtpSettings] = useState({
    host: existingSettings?.smtp?.host || '',
    port: existingSettings?.smtp?.port || 587,
    username: existingSettings?.smtp?.username || '',
    password: existingSettings?.smtp?.password || '',
    encryption: existingSettings?.smtp?.encryption || 'tls',
    fromName: existingSettings?.smtp?.fromName || 'RetentionPro',
    fromEmail: existingSettings?.smtp?.fromEmail || 'noreply@retentionpro.com'
  });

  const [googleSettings, setGoogleSettings] = useState({
    clientId: existingSettings?.google?.clientId || '',
    clientSecret: existingSettings?.google?.clientSecret || '',
    redirectUri: existingSettings?.google?.redirectUri || `${window.location.origin}/auth/google/callback`
  });

  const [emailTemplates, setEmailTemplates] = useState({
    verification: {
      subject: 'Verify Your Email Address - RetentionPro',
      template: `
        <h1>Welcome to RetentionPro!</h1>
        <p>Thank you for signing up. Please verify your email address by clicking the button below:</p>
        <a href="{{verification_link}}" style="background: #3B82F6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">Verify Email Address</a>
        <p>If you didn't create an account, you can safely ignore this email.</p>
      `
    },
    welcome: {
      subject: 'Welcome to RetentionPro - Let\'s Get Started!',
      template: `
        <h1>Welcome to RetentionPro, {{user_name}}!</h1>
        <p>Your account has been successfully verified. Here's what you can do next:</p>
        <ul>
          <li>Create your first campaign</li>
          <li>Import your contacts</li>
          <li>Set up integrations</li>
          <li>Build automation workflows</li>
        </ul>
        <a href="{{dashboard_link}}" style="background: #3B82F6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">Go to Dashboard</a>
      `
    },
    passwordReset: {
      subject: 'Reset Your Password - RetentionPro',
      template: `
        <h1>Password Reset Request</h1>
        <p>We received a request to reset your password. Click the button below to create a new password:</p>
        <a href="{{reset_link}}" style="background: #3B82F6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">Reset Password</a>
        <p>This link will expire in 24 hours. If you didn't request this, please ignore this email.</p>
      `
    }
  });

  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);

  const handleTest = async () => {
    setTesting(true);
    setTestResult(null);

    // Simulate email test
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const success = Math.random() > 0.3; // 70% success rate for demo
    setTestResult({
      success,
      message: success 
        ? `${emailProvider === 'smtp' ? 'SMTP' : 'Google OAuth'} connection successful! Test email sent.`
        : 'Connection failed. Please check your settings.'
    });
    setTesting(false);
  };

  const handleSave = () => {
    const settings = {
      provider: emailProvider,
      smtp: emailProvider === 'smtp' ? smtpSettings : undefined,
      google: emailProvider === 'google' ? googleSettings : undefined,
      templates: emailTemplates
    };
    onSave(settings);
  };

  const smtpProviders = [
    { name: 'Gmail', host: 'smtp.gmail.com', port: 587, encryption: 'tls' },
    { name: 'SendGrid', host: 'smtp.sendgrid.net', port: 587, encryption: 'tls' },
    { name: 'Mailgun', host: 'smtp.mailgun.org', port: 587, encryption: 'tls' },
    { name: 'Amazon SES', host: 'email-smtp.us-east-1.amazonaws.com', port: 587, encryption: 'tls' },
    { name: 'Outlook', host: 'smtp-mail.outlook.com', port: 587, encryption: 'tls' }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <Mail className="h-6 w-6 text-blue-600" />
            <h2 className="text-xl font-semibold text-gray-900">Email Configuration</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            ×
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Email Provider Selection */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Email Provider</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div
                className={`p-6 border-2 rounded-xl cursor-pointer transition-all ${
                  emailProvider === 'smtp'
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => setEmailProvider('smtp')}
              >
                <div className="flex items-center space-x-3 mb-3">
                  <Settings className="h-8 w-8 text-blue-600" />
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">SMTP Configuration</h4>
                    <p className="text-sm text-gray-600">Use your own SMTP server or email service</p>
                  </div>
                </div>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Full control over email delivery</li>
                  <li>• Support for all major email providers</li>
                  <li>• Custom authentication options</li>
                </ul>
              </div>

              <div
                className={`p-6 border-2 rounded-xl cursor-pointer transition-all ${
                  emailProvider === 'google'
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => setEmailProvider('google')}
              >
                <div className="flex items-center space-x-3 mb-3">
                  <Globe className="h-8 w-8 text-red-600" />
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">Google OAuth</h4>
                    <p className="text-sm text-gray-600">Use Google's email service with OAuth</p>
                  </div>
                </div>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• High deliverability rates</li>
                  <li>• Automatic authentication</li>
                  <li>• Google Workspace integration</li>
                </ul>
              </div>
            </div>
          </div>

          {/* SMTP Configuration */}
          {emailProvider === 'smtp' && (
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">SMTP Settings</h3>
              
              {/* Quick Setup */}
              <div className="mb-6">
                <h4 className="text-md font-medium text-gray-900 mb-3">Quick Setup</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {smtpProviders.map((provider) => (
                    <button
                      key={provider.name}
                      onClick={() => setSmtpSettings({
                        ...smtpSettings,
                        host: provider.host,
                        port: provider.port,
                        encryption: provider.encryption
                      })}
                      className="p-3 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-all text-left"
                    >
                      <div className="font-medium text-sm">{provider.name}</div>
                      <div className="text-xs text-gray-500">{provider.host}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">SMTP Host</label>
                  <input
                    type="text"
                    value={smtpSettings.host}
                    onChange={(e) => setSmtpSettings({...smtpSettings, host: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="smtp.gmail.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Port</label>
                  <select
                    value={smtpSettings.port}
                    onChange={(e) => setSmtpSettings({...smtpSettings, port: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value={25}>25 (Non-encrypted)</option>
                    <option value={587}>587 (TLS)</option>
                    <option value={465}>465 (SSL)</option>
                    <option value={2525}>2525 (Alternative)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
                  <input
                    type="text"
                    value={smtpSettings.username}
                    onChange={(e) => setSmtpSettings({...smtpSettings, username: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="your-email@domain.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                  <input
                    type="password"
                    value={smtpSettings.password}
                    onChange={(e) => setSmtpSettings({...smtpSettings, password: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Your SMTP password"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">From Name</label>
                  <input
                    type="text"
                    value={smtpSettings.fromName}
                    onChange={(e) => setSmtpSettings({...smtpSettings, fromName: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="RetentionPro"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">From Email</label>
                  <input
                    type="email"
                    value={smtpSettings.fromEmail}
                    onChange={(e) => setSmtpSettings({...smtpSettings, fromEmail: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="noreply@retentionpro.com"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Google OAuth Configuration */}
          {emailProvider === 'google' && (
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Google OAuth Settings</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Client ID</label>
                  <input
                    type="text"
                    value={googleSettings.clientId}
                    onChange={(e) => setGoogleSettings({...googleSettings, clientId: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Google OAuth Client ID"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Client Secret</label>
                  <input
                    type="password"
                    value={googleSettings.clientSecret}
                    onChange={(e) => setGoogleSettings({...googleSettings, clientSecret: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Google OAuth Client Secret"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Redirect URI</label>
                  <input
                    type="url"
                    value={googleSettings.redirectUri}
                    onChange={(e) => setGoogleSettings({...googleSettings, redirectUri: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="https://yourapp.com/auth/google/callback"
                  />
                </div>
              </div>

              <div className="bg-blue-50 rounded-lg p-4 mt-4">
                <h4 className="font-medium text-blue-900 mb-2">Setup Instructions:</h4>
                <ol className="text-sm text-blue-800 space-y-1">
                  <li>1. Go to Google Cloud Console</li>
                  <li>2. Create a new project or select existing one</li>
                  <li>3. Enable Gmail API and Google+ API</li>
                  <li>4. Create OAuth 2.0 credentials</li>
                  <li>5. Add your domain to authorized origins</li>
                </ol>
              </div>
            </div>
          )}

          {/* Email Templates */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Email Templates</h3>
            <div className="space-y-6">
              {Object.entries(emailTemplates).map(([key, template]) => (
                <div key={key} className="border border-gray-200 rounded-lg p-4">
                  <h4 className="font-medium text-gray-900 mb-3 capitalize">{key.replace(/([A-Z])/g, ' $1')} Email</h4>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Subject Line</label>
                      <input
                        type="text"
                        value={template.subject}
                        onChange={(e) => setEmailTemplates({
                          ...emailTemplates,
                          [key]: { ...template, subject: e.target.value }
                        })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email Template</label>
                      <textarea
                        value={template.template}
                        onChange={(e) => setEmailTemplates({
                          ...emailTemplates,
                          [key]: { ...template, template: e.target.value }
                        })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-mono text-sm"
                        rows={6}
                        placeholder="HTML email template with {{variables}}"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Test Email */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-md font-medium text-gray-900">Test Email Configuration</h4>
              <button
                onClick={handleTest}
                disabled={testing || (emailProvider === 'smtp' && (!smtpSettings.host || !smtpSettings.username))}
                className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <TestTube className="h-4 w-4 mr-2" />
                {testing ? 'Testing...' : 'Send Test Email'}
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

          {/* Security Notice */}
          <div className="bg-yellow-50 rounded-lg p-4">
            <div className="flex items-start space-x-2">
              <Shield className="h-5 w-5 text-yellow-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-yellow-900">Security Best Practices:</h4>
                <ul className="text-sm text-yellow-800 mt-1 space-y-1">
                  <li>• Use app-specific passwords for Gmail</li>
                  <li>• Store credentials securely with environment variables</li>
                  <li>• Enable 2FA on your email provider account</li>
                  <li>• Regularly rotate API keys and passwords</li>
                  <li>• Monitor email delivery rates and reputation</li>
                </ul>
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
            onClick={handleTest}
            disabled={testing}
            className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 disabled:opacity-50"
          >
            <TestTube className="h-4 w-4 mr-2" />
            Test Configuration
          </button>
          <button
            onClick={handleSave}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Save className="h-4 w-4 mr-2" />
            Save Email Settings
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmailSettings;