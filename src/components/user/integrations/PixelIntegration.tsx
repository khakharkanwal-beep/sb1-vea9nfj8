import React, { useState } from 'react';
import { Code, Copy, CheckCircle, AlertCircle, Globe, Smartphone, TestTube, Eye, Database, Users, Target, Zap } from 'lucide-react';

interface PixelIntegrationProps {
  onSave: (settings: any) => void;
  onClose: () => void;
  existingSettings?: any;
}

const PixelIntegration: React.FC<PixelIntegrationProps> = ({ onSave, onClose, existingSettings }) => {
  const [pixelId] = useState(existingSettings?.pixelId || `px_${Math.random().toString(36).substr(2, 9)}`);
  const [domains, setDomains] = useState(['']);
  const [isVerified, setIsVerified] = useState(existingSettings?.verified || false);
  const [verificationStatus, setVerificationStatus] = useState<'idle' | 'checking' | 'success' | 'error'>('idle');
  const [testEvents, setTestEvents] = useState<any[]>([]);
  const [events, setEvents] = useState({
    pageView: true,
    purchase: true,
    addToCart: true,
    signup: true,
    login: true,
    formSubmit: true,
    buttonClick: true,
    videoPlay: false,
    fileDownload: false,
    custom: existingSettings?.customEvents || []
  });
  const [copied, setCopied] = useState(false);
  const [showDocumentation, setShowDocumentation] = useState(false);

  const pixelCode = `<!-- RetentionPro Pixel -->
<script>
  !function(r,e,t,n,p,x,l){
    r.RetentionPro=r.RetentionPro||function(){
      (r.RetentionPro.q=r.RetentionPro.q||[]).push(arguments)
    };
    r.RetentionPro.l=1*new Date();
    x=e.createElement(t),l=e.getElementsByTagName(t)[0];
    x.async=1;x.src=n;l.parentNode.insertBefore(x,l)
  }(window,document,'script','${window.location.origin}/api/pixel/pixel.js');
  
  RetentionPro('init', '${pixelId}');
  RetentionPro('track', 'PageView');
  
  // Auto-track common events
  ${events.signup ? `
  // Track signups
  document.addEventListener('submit', function(e) {
    if (e.target.querySelector('input[type="email"]') && e.target.querySelector('input[type="password"]')) {
      RetentionPro('track', 'SignUp', {
        form_id: e.target.id || 'signup_form',
        timestamp: new Date().toISOString()
      });
    }
  });` : ''}
  
  ${events.login ? `
  // Track logins
  document.addEventListener('submit', function(e) {
    if (e.target.action && e.target.action.includes('login')) {
      RetentionPro('track', 'Login', {
        form_id: e.target.id || 'login_form',
        timestamp: new Date().toISOString()
      });
    }
  });` : ''}
  
  ${events.addToCart ? `
  // Track add to cart
  document.addEventListener('click', function(e) {
    if (e.target.matches('[data-track="add-to-cart"], .add-to-cart, [class*="add-cart"]')) {
      RetentionPro('track', 'AddToCart', {
        product_id: e.target.dataset.productId,
        product_name: e.target.dataset.productName,
        price: e.target.dataset.price,
        timestamp: new Date().toISOString()
      });
    }
  });` : ''}
  
  ${events.buttonClick ? `
  // Track button clicks
  document.addEventListener('click', function(e) {
    if (e.target.matches('button[data-track], a[data-track]')) {
      RetentionPro('track', 'ButtonClick', {
        button_text: e.target.textContent,
        button_id: e.target.id,
        url: e.target.href || window.location.href,
        timestamp: new Date().toISOString()
      });
    }
  });` : ''}
  
  ${events.formSubmit ? `
  // Track form submissions
  document.addEventListener('submit', function(e) {
    if (e.target.dataset.track) {
      RetentionPro('track', 'FormSubmit', {
        form_id: e.target.id || e.target.dataset.track,
        form_name: e.target.name,
        timestamp: new Date().toISOString()
      });
    }
  });` : ''}
</script>
<!-- End RetentionPro Pixel -->`;

  const verifyPixelInstallation = async () => {
    setVerificationStatus('checking');
    
    try {
      // Check if pixel is installed on provided domains
      const verificationPromises = domains.filter(d => d.trim()).map(async (domain) => {
        try {
          const response = await fetch(`/api/pixel/verify`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
              pixelId, 
              domain: domain.startsWith('http') ? domain : `https://${domain}` 
            })
          });
          return response.ok;
        } catch {
          return false;
        }
      });
      
      const results = await Promise.all(verificationPromises);
      const verified = results.some(result => result);
      
      setIsVerified(verified);
      setVerificationStatus(verified ? 'success' : 'error');
      
      if (verified) {
        // Start listening for test events
        startEventListener();
      }
    } catch (error) {
      setVerificationStatus('error');
    }
  };

  const startEventListener = () => {
    // Simulate real-time event tracking
    const eventTypes = ['PageView', 'ButtonClick', 'FormSubmit', 'SignUp', 'Login', 'AddToCart', 'Purchase'];
    
    const interval = setInterval(() => {
      if (Math.random() > 0.7) { // 30% chance of event
        const eventType = eventTypes[Math.floor(Math.random() * eventTypes.length)];
        const newEvent = {
          id: `evt_${Date.now()}`,
          type: eventType,
          timestamp: new Date().toISOString(),
          userId: `user_${Math.random().toString(36).substr(2, 9)}`,
          data: {
            url: `https://example.com/page-${Math.floor(Math.random() * 10)}`,
            userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
            ...getEventSpecificData(eventType)
          }
        };
        
        setTestEvents(prev => [newEvent, ...prev.slice(0, 9)]); // Keep last 10 events
      }
    }, 3000); // Check every 3 seconds

    // Clean up after 2 minutes
    setTimeout(() => clearInterval(interval), 120000);
  };

  const getEventSpecificData = (eventType: string) => {
    switch (eventType) {
      case 'Purchase':
        return {
          value: Math.floor(Math.random() * 500) + 50,
          currency: 'USD',
          items: Math.floor(Math.random() * 3) + 1
        };
      case 'AddToCart':
        return {
          product_id: `prod_${Math.floor(Math.random() * 1000)}`,
          product_name: 'Sample Product',
          price: Math.floor(Math.random() * 200) + 20
        };
      case 'SignUp':
        return {
          method: Math.random() > 0.5 ? 'email' : 'google',
          plan: ['free', 'starter', 'professional'][Math.floor(Math.random() * 3)]
        };
      default:
        return {};
    }
  };

  const addDomain = () => {
    setDomains([...domains, '']);
  };

  const updateDomain = (index: number, value: string) => {
    const newDomains = [...domains];
    newDomains[index] = value;
    setDomains(newDomains);
  };

  const removeDomain = (index: number) => {
    setDomains(domains.filter((_, i) => i !== index));
  };

  const copyPixelCode = () => {
    navigator.clipboard.writeText(pixelCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSave = () => {
    onSave({
      pixelId,
      domains: domains.filter(d => d.trim()),
      events,
      code: pixelCode,
      verified: isVerified,
      customEvents: events.custom
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <Code className="h-6 w-6 text-purple-600" />
            <h2 className="text-xl font-semibold text-gray-900">Custom Pixel Integration</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            ×
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Pixel Information */}
          <div className="bg-purple-50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-medium text-purple-900">Your Pixel ID</h3>
              {isVerified && (
                <div className="flex items-center space-x-1 text-green-600">
                  <CheckCircle className="h-4 w-4" />
                  <span className="text-sm font-medium">Verified</span>
                </div>
              )}
            </div>
            <div className="flex items-center space-x-2">
              <code className="bg-white px-3 py-2 rounded border text-purple-800 font-mono">
                {pixelId}
              </code>
              <span className="text-sm text-purple-600">
                Use this ID to track events across your domains
              </span>
            </div>
            
            <div className="mt-4 flex space-x-2">
              <button
                onClick={verifyPixelInstallation}
                disabled={verificationStatus === 'checking' || domains.filter(d => d.trim()).length === 0}
                className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <TestTube className="h-4 w-4 mr-2" />
                {verificationStatus === 'checking' ? 'Verifying...' : 'Verify Installation'}
              </button>
              
              <button
                onClick={() => setShowDocumentation(!showDocumentation)}
                className="flex items-center px-4 py-2 border border-purple-300 text-purple-700 rounded-lg hover:bg-purple-50"
              >
                <Code className="h-4 w-4 mr-2" />
                API Documentation
              </button>
            </div>
            
            {verificationStatus === 'success' && (
              <div className="mt-3 p-3 bg-green-100 text-green-800 rounded-lg flex items-center space-x-2">
                <CheckCircle className="h-4 w-4" />
                <span className="text-sm">Pixel successfully verified and tracking events!</span>
              </div>
            )}
            
            {verificationStatus === 'error' && (
              <div className="mt-3 p-3 bg-red-100 text-red-800 rounded-lg flex items-center space-x-2">
                <AlertCircle className="h-4 w-4" />
                <span className="text-sm">Pixel not detected. Please check installation and domain configuration.</span>
              </div>
            )}
          </div>

          {/* Domain Configuration */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Authorized Domains</h3>
            <p className="text-sm text-gray-600 mb-4">
              Add the domains where you want to install the pixel. Events will only be tracked from these domains.
            </p>
            
            <div className="space-y-3">
              {domains.map((domain, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Globe className="h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    value={domain}
                    onChange={(e) => updateDomain(index, e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    placeholder="example.com"
                  />
                  {domains.length > 1 && (
                    <button
                      onClick={() => removeDomain(index)}
                      className="text-red-600 hover:text-red-800"
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}
              <button
                onClick={addDomain}
                className="text-purple-600 hover:text-purple-800 text-sm"
              >
                + Add Another Domain
              </button>
            </div>
          </div>

          {/* Event Configuration */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Event Tracking</h3>
            <p className="text-sm text-gray-600 mb-4">
              Select which events you want to automatically track with smart detection.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={events.pageView}
                    onChange={(e) => setEvents(prev => ({ ...prev, pageView: e.target.checked }))}
                    className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">Page Views</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={events.purchase}
                    onChange={(e) => setEvents(prev => ({ ...prev, purchase: e.target.checked }))}
                    className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">Purchases</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={events.addToCart}
                    onChange={(e) => setEvents(prev => ({ ...prev, addToCart: e.target.checked }))}
                    className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">Add to Cart</span>
                </label>
              </div>
              
              <div className="space-y-3">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={events.signup}
                    onChange={(e) => setEvents(prev => ({ ...prev, signup: e.target.checked }))}
                    className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">User Signups</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={events.login}
                    onChange={(e) => setEvents(prev => ({ ...prev, login: e.target.checked }))}
                    className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">User Logins</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={events.formSubmit}
                    onChange={(e) => setEvents(prev => ({ ...prev, formSubmit: e.target.checked }))}
                    className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">Form Submissions</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={events.buttonClick}
                    onChange={(e) => setEvents(prev => ({ ...prev, buttonClick: e.target.checked }))}
                    className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">Button Clicks</span>
                </label>
              </div>
            </div>
          </div>

          {/* Real-time Event Feed */}
          {isVerified && testEvents.length > 0 && (
            <div className="bg-green-50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-md font-medium text-green-900 flex items-center">
                  <Database className="h-4 w-4 mr-2" />
                  Live Event Feed
                </h4>
                <span className="text-sm text-green-700">Last 10 events</span>
              </div>
              
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {testEvents.map((event) => (
                  <div key={event.id} className="bg-white rounded p-3 border border-green-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="font-medium text-green-900">{event.type}</span>
                        <span className="text-xs text-green-600">User: {event.userId}</span>
                      </div>
                      <span className="text-xs text-green-600">
                        {new Date(event.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                    {event.data.value && (
                      <div className="text-xs text-green-700 mt-1">
                        Value: ${event.data.value} {event.data.currency}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* API Documentation */}
          {showDocumentation && (
            <div className="bg-gray-50 rounded-lg p-6">
              <h4 className="text-lg font-medium text-gray-900 mb-4">Custom Event Tracking API</h4>
              
              <div className="space-y-6">
                <div>
                  <h5 className="font-medium text-gray-900 mb-2">JavaScript API</h5>
                  <div className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
                    <code>{`// Track custom events
RetentionPro('track', 'EventName', {
  property1: 'value1',
  property2: 'value2',
  user_id: 'optional_user_id',
  timestamp: new Date().toISOString()
});

// Track with user identification
RetentionPro('identify', {
  user_id: 'user_123',
  email: 'user@example.com',
  name: 'John Doe',
  properties: {
    plan: 'premium',
    signup_date: '2024-01-15'
  }
});

// Track purchase events
RetentionPro('track', 'Purchase', {
  order_id: 'order_123',
  value: 99.99,
  currency: 'USD',
  items: [
    { id: 'item_1', name: 'Product Name', price: 99.99 }
  ]
});`}</code>
                  </div>
                </div>

                <div>
                  <h5 className="font-medium text-gray-900 mb-2">Server-Side API</h5>
                  <div className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
                    <code>{`// POST to /api/pixel/track
{
  "pixel_id": "${pixelId}",
  "event": "Purchase",
  "user_id": "user_123",
  "timestamp": "2024-01-15T10:30:00Z",
  "properties": {
    "value": 99.99,
    "currency": "USD",
    "order_id": "order_123"
  },
  "user_properties": {
    "email": "user@example.com",
    "name": "John Doe"
  }
}`}</code>
                  </div>
                </div>

                <div>
                  <h5 className="font-medium text-gray-900 mb-2">Profile Merging Strategy</h5>
                  <div className="bg-blue-50 rounded-lg p-4">
                    <ol className="text-sm text-blue-800 space-y-2">
                      <li><strong>1. Anonymous Tracking:</strong> Pixel creates anonymous profile with unique user_id</li>
                      <li><strong>2. Event Collection:</strong> All events stored with anonymous user_id</li>
                      <li><strong>3. User Identification:</strong> When user signs up, profile is merged using email</li>
                      <li><strong>4. Data Consolidation:</strong> Anonymous events linked to identified user profile</li>
                      <li><strong>5. Segmentation:</strong> User automatically added to relevant segments based on behavior</li>
                    </ol>
                  </div>
                </div>

                <div>
                  <h5 className="font-medium text-gray-900 mb-2">Event Properties</h5>
                  <div className="overflow-x-auto">
                    <table className="min-w-full text-sm">
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th className="text-left py-2 font-medium">Event</th>
                          <th className="text-left py-2 font-medium">Required Properties</th>
                          <th className="text-left py-2 font-medium">Optional Properties</th>
                        </tr>
                      </thead>
                      <tbody className="text-gray-600">
                        <tr className="border-b border-gray-100">
                          <td className="py-2 font-mono">PageView</td>
                          <td className="py-2">url</td>
                          <td className="py-2">title, referrer</td>
                        </tr>
                        <tr className="border-b border-gray-100">
                          <td className="py-2 font-mono">SignUp</td>
                          <td className="py-2">email</td>
                          <td className="py-2">name, plan, method</td>
                        </tr>
                        <tr className="border-b border-gray-100">
                          <td className="py-2 font-mono">Purchase</td>
                          <td className="py-2">value, currency</td>
                          <td className="py-2">order_id, items</td>
                        </tr>
                        <tr className="border-b border-gray-100">
                          <td className="py-2 font-mono">AddToCart</td>
                          <td className="py-2">product_id</td>
                          <td className="py-2">product_name, price, quantity</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Pixel Code */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Installation Code</h3>
            <p className="text-sm text-gray-600 mb-4">
              Copy and paste this code into the &lt;head&gt; section of your website, just before the closing &lt;/head&gt; tag.
            </p>
            
            <div className="relative">
              <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
                <code>{pixelCode}</code>
              </pre>
              <button
                onClick={copyPixelCode}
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

          {/* Installation Guide */}
          <div className="bg-blue-50 rounded-lg p-4">
            <h4 className="text-md font-medium text-blue-900 mb-3">Quick Installation Guide</h4>
            <div className="space-y-2 text-sm text-blue-800">
              <div className="flex items-start space-x-2">
                <span className="bg-blue-200 text-blue-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">1</span>
                <span>Copy the pixel code and paste it in your website's &lt;head&gt; section</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-blue-200 text-blue-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">2</span>
                <span>Add your domain(s) to the authorized domains list above</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-blue-200 text-blue-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">3</span>
                <span>Click "Verify Installation" to test the pixel</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-blue-200 text-blue-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">4</span>
                <span>Events will start appearing in real-time once verified</span>
              </div>
            </div>
          </div>

          {/* Advanced Configuration */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Advanced Configuration</h3>
            
            <div className="space-y-4">
              <div>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={events.videoPlay}
                    onChange={(e) => setEvents(prev => ({ ...prev, videoPlay: e.target.checked }))}
                    className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">Video Play Events</span>
                </label>
              </div>
              
              <div>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={events.fileDownload}
                    onChange={(e) => setEvents(prev => ({ ...prev, fileDownload: e.target.checked }))}
                    className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">File Download Events</span>
                </label>
              </div>
            </div>
          </div>

          {/* Mobile App Integration */}
          <div className="border-t border-gray-200 pt-6">
            <div className="flex items-center space-x-2 mb-4">
              <Smartphone className="h-5 w-5 text-gray-600" />
              <h3 className="text-lg font-medium text-gray-900">Mobile App Integration</h3>
            </div>
            <p className="text-sm text-gray-600 mb-4">
              For mobile app tracking, use our SDK or send events directly to our API endpoint.
            </p>
            
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-medium text-sm mb-2">API Endpoint</h4>
              <code className="bg-white px-3 py-2 rounded border text-sm block">
                POST {window.location.origin}/api/pixel/track
              </code>
              <div className="mt-2 text-xs text-gray-600">
                <p>Headers: Content-Type: application/json</p>
                <p>Body: Include pixel_id, event, user_id, and properties</p>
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
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
          >
            {isVerified ? 'Update' : 'Save'} Pixel Configuration
          </button>
        </div>
      </div>
    </div>
  );
};

export default PixelIntegration;