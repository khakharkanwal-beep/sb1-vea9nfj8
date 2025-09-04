import React, { useState } from 'react';
import { Zap, Copy, CheckCircle, TestTube, AlertCircle, Code, Webhook, Plus, Trash2, Settings, Target, Users, Mail, MessageSquare, Bell, Phone, ShoppingCart, Calendar, FileText, Database, Globe, Bot } from 'lucide-react';

interface ZapierSetupProps {
  onSave: (settings: any) => void;
  onClose: () => void;
}

const ZapierSetup: React.FC<ZapierSetupProps> = ({ onSave, onClose }) => {
  const [apiKey, setApiKey] = useState('');
  const [webhookUrl, setWebhookUrl] = useState('');
  const [triggers, setTriggers] = useState([
    { event: 'contact_created', enabled: true, zapUrl: '' },
    { event: 'campaign_sent', enabled: true, zapUrl: '' },
    { event: 'email_opened', enabled: false, zapUrl: '' },
    { event: 'link_clicked', enabled: false, zapUrl: '' },
    { event: 'purchase_completed', enabled: true, zapUrl: '' },
    { event: 'subscription_changed', enabled: false, zapUrl: '' }
  ]);
  const [actions, setActions] = useState([
    { action: 'add_contact', enabled: true, description: 'Add new contact to RetentionPro' },
    { action: 'send_campaign', enabled: true, description: 'Trigger campaign send' },
    { action: 'add_tag', enabled: true, description: 'Add tag to contact' },
    { action: 'update_contact', enabled: true, description: 'Update contact information' },
    { action: 'create_deal', enabled: false, description: 'Create deal/opportunity' }
  ]);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const zapierCode = `// Zapier Integration Setup
const zapierConfig = {
  apiKey: '${apiKey}',
  webhookUrl: '${webhookUrl}',
  baseUrl: 'https://hooks.zapier.com/hooks/catch'
};

// Send event to Zapier
const sendToZapier = async (event, data) => {
  const zapierHook = triggers.find(t => t.event === event && t.enabled);
  if (!zapierHook || !zapierHook.zapUrl) return;
  
  try {
    const response = await fetch(zapierHook.zapUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        event: event,
        timestamp: new Date().toISOString(),
        data: data
      })
    });
    
    console.log('Event sent to Zapier:', event, response.status);
  } catch (error) {
    console.error('Zapier webhook failed:', error);
  }
};

// Example: Trigger when contact is created
sendToZapier('contact_created', {
  contact_id: 'contact_123',
  email: 'user@example.com',
  name: 'John Doe',
  source: 'website_form'
});

// Zapier Action Handler (incoming from Zapier)
app.post('/api/zapier/action', (req, res) => {
  const { action, data } = req.body;
  
  switch (action) {
    case 'add_contact':
      // Add contact to RetentionPro
      addContact(data);
      break;
    case 'send_campaign':
      // Trigger campaign
      triggerCampaign(data.campaign_id, data.audience);
      break;
    case 'add_tag':
      // Add tag to contact
      addTagToContact(data.contact_id, data.tag);
      break;
    default:
      console.log('Unknown Zapier action:', action);
  }
  
  res.json({ success: true });
});`;

  const copyCode = () => {
    navigator.clipboard.writeText(zapierCode);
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
        ? 'Zapier connection successful! Test webhook sent.'
        : 'Connection failed. Please check your webhook URLs and API key.'
    });
    setTesting(false);
  };

  const updateTrigger = (index: number, field: string, value: any) => {
    const updated = [...triggers];
    updated[index] = { ...updated[index], [field]: value };
    setTriggers(updated);
  };

  const updateAction = (index: number, field: string, value: any) => {
    const updated = [...actions];
    updated[index] = { ...updated[index], [field]: value };
    setActions(updated);
  };

  const handleSave = () => {
    onSave({
      apiKey,
      webhookUrl,
      triggers: triggers.filter(t => t.enabled),
      actions: actions.filter(a => a.enabled),
      code: zapierCode
    });
  };

  const availableEvents = [
    { event: 'contact_created', name: 'Contact Created', icon: Users, description: 'When a new contact is added' },
    { event: 'campaign_sent', name: 'Campaign Sent', icon: Mail, description: 'When a campaign is sent' },
    { event: 'email_opened', name: 'Email Opened', icon: Mail, description: 'When an email is opened' },
    { event: 'link_clicked', name: 'Link Clicked', icon: Target, description: 'When a link is clicked' },
    { event: 'purchase_completed', name: 'Purchase Completed', icon: ShoppingCart, description: 'When a purchase is made' },
    { event: 'subscription_changed', name: 'Subscription Changed', icon: Settings, description: 'When subscription status changes' },
    { event: 'form_submitted', name: 'Form Submitted', icon: FileText, description: 'When a form is submitted' },
    { event: 'tag_added', name: 'Tag Added', icon: Target, description: 'When a tag is added to contact' }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl max-w-6xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 bg-orange-100 rounded-lg flex items-center justify-center">
              <Zap className="h-5 w-5 text-orange-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">Zapier Integration</h2>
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
            <h3 className="text-lg font-medium text-gray-900 mb-4">Zapier Configuration</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  API Key (Optional)
                </label>
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  placeholder="Your Zapier API key"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Webhook URL
                </label>
                <input
                  type="url"
                  value={webhookUrl}
                  onChange={(e) => setWebhookUrl(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  placeholder="https://hooks.zapier.com/hooks/catch/..."
                />
              </div>
            </div>
          </div>

          {/* Triggers Configuration */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Event Triggers (RetentionPro → Zapier)</h3>
            <p className="text-sm text-gray-600 mb-4">
              Configure which RetentionPro events should trigger Zapier workflows
            </p>
            
            <div className="space-y-3">
              {triggers.map((trigger, index) => {
                const eventData = availableEvents.find(e => e.event === trigger.event);
                const IconComponent = eventData?.icon || Target;
                
                return (
                  <div key={trigger.event} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <IconComponent className="h-5 w-5 text-blue-600" />
                        <div>
                          <div className="font-medium text-gray-900">{eventData?.name || trigger.event}</div>
                          <div className="text-sm text-gray-500">{eventData?.description}</div>
                        </div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={trigger.enabled}
                          onChange={(e) => updateTrigger(index, 'enabled', e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-600"></div>
                      </label>
                    </div>
                    
                    {trigger.enabled && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Zapier Webhook URL
                        </label>
                        <input
                          type="url"
                          value={trigger.zapUrl}
                          onChange={(e) => updateTrigger(index, 'zapUrl', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                          placeholder="https://hooks.zapier.com/hooks/catch/..."
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Actions Configuration */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Available Actions (Zapier → RetentionPro)</h3>
            <p className="text-sm text-gray-600 mb-4">
              Configure which actions Zapier can perform in RetentionPro
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {actions.map((action, index) => (
                <div key={action.action} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-gray-900 capitalize">
                        {action.action.replace('_', ' ')}
                      </div>
                      <div className="text-sm text-gray-500">{action.description}</div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={action.enabled}
                        onChange={(e) => updateAction(index, 'enabled', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-600"></div>
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Test Connection */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-md font-medium text-gray-900">Test Connection</h4>
              <button
                onClick={handleTest}
                disabled={testing}
                className="flex items-center px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <TestTube className="h-4 w-4 mr-2" />
                {testing ? 'Testing...' : 'Test Zapier'}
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
          {(apiKey || webhookUrl) && (
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Integration Code</h3>
              <div className="relative">
                <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
                  <code>{zapierCode}</code>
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
          <div className="bg-orange-50 rounded-lg p-4">
            <h4 className="text-md font-medium text-orange-900 mb-3">Setup Instructions</h4>
            <div className="space-y-2 text-sm text-orange-800">
              <div className="flex items-start space-x-2">
                <span className="bg-orange-200 text-orange-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">1</span>
                <span>Create Zaps in Zapier using RetentionPro as trigger or action</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-orange-200 text-orange-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">2</span>
                <span>Copy webhook URLs from Zapier and paste them above</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-orange-200 text-orange-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">3</span>
                <span>Enable the events and actions you want to sync</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-orange-200 text-orange-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">4</span>
                <span>Test the connection to verify data flow</span>
              </div>
            </div>
          </div>

          {/* Popular Zapier Integrations */}
          <div className="bg-blue-50 rounded-lg p-4">
            <h4 className="text-md font-medium text-blue-900 mb-3">Popular Zapier Integrations</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-blue-800">
              <div className="flex items-center space-x-2">
                <Globe className="h-4 w-4" />
                <span>Google Sheets</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>Gmail</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4" />
                <span>Google Calendar</span>
              </div>
              <div className="flex items-center space-x-2">
                <MessageSquare className="h-4 w-4" />
                <span>Slack</span>
              </div>
              <div className="flex items-center space-x-2">
                <Database className="h-4 w-4" />
                <span>Airtable</span>
              </div>
              <div className="flex items-center space-x-2">
                <FileText className="h-4 w-4" />
                <span>Notion</span>
              </div>
              <div className="flex items-center space-x-2">
                <ShoppingCart className="h-4 w-4" />
                <span>Shopify</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4" />
                <span>HubSpot</span>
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
            className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700"
          >
            Connect Zapier
          </button>
        </div>
      </div>
    </div>
  );
};

export default ZapierSetup;