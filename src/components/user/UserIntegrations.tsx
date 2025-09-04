import React, { useState } from 'react';
import { Plug, Check, X, Settings, ExternalLink, Plus, Mail, Code, Bot, Users } from 'lucide-react';
import { useIntegrations } from '../../context/IntegrationContext';
import { useAuth } from '../../context/AuthContext';
import SMTPSettings from './integrations/SMTPSettings';
import PixelIntegration from './integrations/PixelIntegration';
import AIIntegrations from './integrations/AIIntegrations';
import WhatsAppBusiness from './integrations/WhatsAppBusiness';
import MetaPixelSetup from './integrations/MetaPixelSetup';
import AppsFlyerSetup from './integrations/AppsFlyerSetup';
import FirebaseSetup from './integrations/FirebaseSetup';
import TwilioSetup from './integrations/TwilioSetup';
import SendGridSetup from './integrations/SendGridSetup';
import HubSpotSetup from './integrations/HubSpotSetup';
import CleverTapSetup from './integrations/CleverTapSetup';
import ShopifySetup from './integrations/ShopifySetup';
import MagentoSetup from './integrations/MagentoSetup';
import WooCommerceSetup from './integrations/WooCommerceSetup';
import WebsiteAPISetup from './integrations/WebsiteAPISetup';
import ContactSegmentation from './ContactSegmentation';
import ZapierSetup from './integrations/ZapierSetup';
import SalesforceSetup from './integrations/SalesforceSetup';
import ZohoSetup from './integrations/ZohoSetup';
import WatiSetup from './integrations/WatiSetup';
import SinchSetup from './integrations/SinchSetup';

const UserIntegrations = () => {
  const { integrations, connectIntegration, disconnectIntegration, syncIntegration } = useIntegrations();
  const { user, hasPermission } = useAuth();

  const [showSMTPSettings, setShowSMTPSettings] = useState(false);
  const [showPixelIntegration, setShowPixelIntegration] = useState(false);
  const [showAIIntegrations, setShowAIIntegrations] = useState(false);
  const [showWhatsAppBusiness, setShowWhatsAppBusiness] = useState(false);
  const [showMetaPixel, setShowMetaPixel] = useState(false);
  const [showAppsFlyer, setShowAppsFlyer] = useState(false);
  const [showFirebase, setShowFirebase] = useState(false);
  const [showTwilio, setShowTwilio] = useState(false);
  const [showSendGrid, setShowSendGrid] = useState(false);
  const [showHubSpot, setShowHubSpot] = useState(false);
  const [showCleverTap, setShowCleverTap] = useState(false);
  const [showShopify, setShowShopify] = useState(false);
  const [showMagento, setShowMagento] = useState(false);
  const [showWooCommerce, setShowWooCommerce] = useState(false);
  const [showWebsiteAPI, setShowWebsiteAPI] = useState(false);
  const [showContactSegmentation, setShowContactSegmentation] = useState(false);
  const [showFirebaseMessaging, setShowFirebaseMessaging] = useState(false);
  const [showOneSignal, setShowOneSignal] = useState(false);
  const [showPusherBeams, setShowPusherBeams] = useState(false);
  const [showAirship, setShowAirship] = useState(false);
  const [showExpoNotifications, setShowExpoNotifications] = useState(false);
  const [showWebPush, setShowWebPush] = useState(false);
  const [showZapier, setShowZapier] = useState(false);
  const [showSalesforce, setShowSalesforce] = useState(false);
  const [showZoho, setShowZoho] = useState(false);
  const [showWati, setShowWati] = useState(false);
  const [showSinch, setShowSinch] = useState(false);

  const categories = ['All', 'Analytics', 'Communication', 'Email', 'CRM', 'E-commerce', 'Push Notifications'];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const integrationData = [
    {
      id: 'meta-pixel',
      name: 'Meta Pixel',
      description: 'Track website visitors and create custom audiences',
      category: 'Analytics',
      icon: '📘',
      documentation: 'https://developers.facebook.com/docs/facebook-pixel'
    },
    {
      id: 'appsflyer',
      name: 'AppsFlyer',
      description: 'Mobile attribution and marketing analytics',
      category: 'Analytics',
      icon: '🚀',
      documentation: 'https://support.appsflyer.com/hc/en-us'
    },
    {
      id: 'firebase',
      name: 'Firebase',
      description: 'Google Firebase analytics and messaging',
      category: 'Analytics',
      icon: '🔥',
      documentation: 'https://firebase.google.com/docs'
    },
    {
      id: 'clevertap',
      name: 'CleverTap',
      description: 'Customer engagement and retention platform',
      category: 'Analytics',
      icon: '🎯',
      documentation: 'https://docs.clevertap.com/'
    },
    {
      id: 'shopify',
      name: 'Shopify',
      description: 'E-commerce platform integration for customer and order data',
      category: 'E-commerce',
      icon: '🛍️',
      documentation: 'https://shopify.dev/api'
    },
    {
      id: 'magento',
      name: 'Magento',
      description: 'Magento e-commerce platform integration',
      category: 'E-commerce',
      icon: '📦',
      documentation: 'https://devdocs.magento.com/guides/v2.4/rest/bk-rest.html'
    },
    {
      id: 'woocommerce',
      name: 'WooCommerce',
      description: 'WordPress e-commerce plugin integration',
      category: 'E-commerce',
      icon: '🛒',
      documentation: 'https://woocommerce.github.io/woocommerce-rest-api-docs/'
    },
    {
      id: 'website-api',
      name: 'Custom Website API',
      description: 'Connect any website with REST API for contact and event data',
      category: 'E-commerce',
      icon: '🌐',
      documentation: 'https://docs.retentionpro.com/custom-api'
    },
    {
      id: 'whatsapp-business',
      name: 'WhatsApp Business',
      description: 'WhatsApp Business API platform',
      category: 'Communication',
      icon: '💚',
      documentation: 'https://developers.facebook.com/docs/whatsapp'
    },
    {
      id: 'sendgrid',
      name: 'SendGrid',
      description: 'Email delivery and marketing platform',
      category: 'Email',
      icon: '📧',
      documentation: 'https://docs.sendgrid.com/'
    },
    {
      id: 'twilio',
      name: 'Twilio',
      description: 'SMS and voice communication API',
      category: 'Communication',
      icon: '💬',
      documentation: 'https://www.twilio.com/docs'
    },
    {
      id: 'hubspot',
      name: 'HubSpot',
      description: 'CRM and marketing automation platform',
      category: 'CRM',
      icon: '🧡',
      documentation: 'https://developers.hubspot.com/'
    },
    {
      id: 'firebase-messaging',
      name: 'Firebase Cloud Messaging',
      description: 'Google\'s push notification service for mobile and web',
      category: 'Push Notifications',
      icon: '🔔',
      documentation: 'https://firebase.google.com/docs/cloud-messaging'
    },
    {
      id: 'onesignal',
      name: 'OneSignal',
      description: 'Multi-platform push notification service',
      category: 'Push Notifications',
      icon: '📱',
      documentation: 'https://documentation.onesignal.com/'
    },
    {
      id: 'pusher-beams',
      name: 'Pusher Beams',
      description: 'Cross-platform push notifications',
      category: 'Push Notifications',
      icon: '🚀',
      documentation: 'https://pusher.com/docs/beams'
    },
    {
      id: 'airship',
      name: 'Airship',
      description: 'Enterprise push notification and in-app messaging',
      category: 'Push Notifications',
      icon: '✈️',
      documentation: 'https://docs.airship.com/'
    },
    {
      id: 'expo-notifications',
      name: 'Expo Notifications',
      description: 'Push notifications for React Native apps',
      category: 'Push Notifications',
      icon: '⚡',
      documentation: 'https://docs.expo.dev/push-notifications/overview/'
    },
    {
      id: 'web-push',
      name: 'Web Push Protocol',
      description: 'Native web push notifications',
      category: 'Push Notifications',
      icon: '🌐',
      documentation: 'https://web.dev/push-notifications/'
    }
  ];

  const filteredIntegrations = integrationData.filter(integration => 
    selectedCategory === 'All' || integration.category === selectedCategory
  );

  const handleIntegrationClick = (id: string) => {
    const integration = integrations.find(i => i.id === id);
    
    // Handle special integrations
    if (id === 'custom-smtp') {
      setShowSMTPSettings(true);
      return;
    }
    
    if (id === 'custom-pixel') {
      setShowPixelIntegration(true);
      return;
    }
    
    if (id === 'whatsapp-business') {
      setShowWhatsAppBusiness(true);
      return;
    }

    // Handle other integrations
    switch (id) {
      case 'meta-pixel':
        setShowMetaPixel(true);
        break;
      case 'appsflyer':
        setShowAppsFlyer(true);
        break;
      case 'firebase':
        setShowFirebase(true);
        break;
      case 'twilio':
        setShowTwilio(true);
        break;
      case 'sendgrid':
        setShowSendGrid(true);
        break;
      case 'hubspot':
        setShowHubSpot(true);
        break;
      case 'clevertap':
        setShowCleverTap(true);
        break;
      case 'shopify':
        setShowShopify(true);
        break;
      case 'magento':
        setShowMagento(true);
        break;
      case 'woocommerce':
        setShowWooCommerce(true);
        break;
      case 'website-api':
        setShowWebsiteAPI(true);
        break;
      case 'firebase-messaging':
        setShowFirebaseMessaging(true);
        break;
      case 'onesignal':
        setShowOneSignal(true);
        break;
      case 'pusher-beams':
        setShowPusherBeams(true);
        break;
      case 'airship':
        setShowAirship(true);
        break;
      case 'expo-notifications':
        setShowExpoNotifications(true);
        break;
      case 'web-push':
        setShowWebPush(true);
        break;
      default:
        if (integration?.status === 'connected') {
          disconnectIntegration(id);
        }
    }
  };

  const handleSMTPSave = (settings: any) => {
    console.log('SMTP Settings saved:', settings);
    connectIntegration('custom-smtp', settings);
    setShowSMTPSettings(false);
  };

  const handlePixelSave = (settings: any) => {
    console.log('Pixel settings saved:', settings);
    connectIntegration('custom-pixel', settings);
    setShowPixelIntegration(false);
  };

  const handleAISave = (settings: any) => {
    console.log('AI settings saved:', settings);
    setShowAIIntegrations(false);
  };
  
  const handleWhatsAppSave = (settings: any) => {
    console.log('WhatsApp Business settings saved:', settings);
    connectIntegration('whatsapp-business', settings);
    setShowWhatsAppBusiness(false);
  };

  const handleIntegrationSave = (id: string, settings: any) => {
    connectIntegration(id, settings);
    // Close all modals
    setShowMetaPixel(false);
    setShowAppsFlyer(false);
    setShowFirebase(false);
    setShowTwilio(false);
    setShowSendGrid(false);
    setShowHubSpot(false);
    setShowCleverTap(false);
    setShowShopify(false);
    setShowMagento(false);
    setShowWooCommerce(false);
    setShowWebsiteAPI(false);
    setShowFirebaseMessaging(false);
    setShowOneSignal(false);
    setShowPusherBeams(false);
    setShowAirship(false);
    setShowExpoNotifications(false);
    setShowWebPush(false);
  };

  return (
    <div>
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Integrations</h1>
            <p className="mt-2 text-gray-600">Connect your favorite tools and platforms</p>
          </div>
          <div className="flex space-x-2">
            {hasPermission('integrations.create') && (
              <>
                <button 
                  onClick={() => setShowSMTPSettings(true)}
                  className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  <Mail className="h-4 w-4 mr-2" />
                  Setup SMTP
                </button>
                <button 
                  onClick={() => setShowPixelIntegration(true)}
                  className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  <Code className="h-4 w-4 mr-2" />
                  Custom Pixel
                </button>
                <button 
                  onClick={() => setShowAIIntegrations(true)}
                  className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  <Bot className="h-4 w-4 mr-2" />
                  AI Platforms
                </button>
              </>
            )}
            {hasPermission('contacts.edit') && (
              <button 
                onClick={() => setShowContactSegmentation(true)}
                className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                <Users className="h-4 w-4 mr-2" />
                Manage Segments
              </button>
            )}
            {hasPermission('integrations.view') && (
              <button className="flex items-center px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all duration-200">
                <Plus className="h-4 w-4 mr-2" />
                Request Integration
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Integration Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Available Integrations</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{integrationData.length}</p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-blue-100">
              <Plug className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Connected</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {integrations.filter(i => i.status === 'connected').length}
              </p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-green-100">
              <Check className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Categories</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{categories.length - 1}</p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-purple-100">
              <Settings className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Data Synced</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">98.5%</p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-orange-100">
              <Plug className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-6">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedCategory === category
                  ? 'bg-blue-100 text-blue-700 border border-blue-200'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Integrations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredIntegrations.map((integrationData) => {
          const integration = integrations.find(i => i.id === integrationData.id);
          return (
            <div key={integrationData.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="text-2xl">{integrationData.icon}</div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{integrationData.name}</h3>
                    <span className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-600">
                      {integrationData.category}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleIntegrationClick(integrationData.id)}
                    className={`p-2 rounded-lg ${
                      integration?.status === 'connected'
                        ? 'bg-green-100 text-green-600 hover:bg-green-200'
                        : 'bg-blue-100 text-blue-600 hover:bg-blue-200'
                    } transition-colors`}
                  >
                    {integration?.status === 'connected' ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </button>
                  {integration?.status === 'connected' && (
                    <button className="text-gray-600 hover:text-gray-900 p-2">
                      <Settings className="h-4 w-4" />
                    </button>
                  )}
                  <button className="text-blue-600 hover:text-blue-900 p-2">
                    <a href={integrationData.documentation} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </button>
                </div>
              </div>

              <p className="text-sm text-gray-600 mb-4">{integrationData.description}</p>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="flex items-center space-x-2">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    integration?.status === 'connected'
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {integration?.status === 'connected' ? 'Connected' : 'Disconnected'}
                  </span>
                </div>
                
                <div className="text-sm text-gray-500">
                  Last sync: {integration?.lastSync ? new Date(integration.lastSync).toLocaleString() : 'Never'}
                </div>
              </div>

              {integration?.status !== 'connected' && (
                <button
                  onClick={() => handleIntegrationClick(integrationData.id)}
                  className="w-full mt-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 px-4 rounded-lg hover:shadow-lg transition-all duration-200"
                >
                  Connect Now
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Custom Integration CTA */}
      <div className="mt-8 bg-gradient-to-r from-gray-900 to-gray-700 rounded-xl p-8 text-white">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-2">Need a Custom Integration?</h3>
          <p className="text-gray-300 mb-6">
            Don't see the integration you need? Our team can build custom connections to any platform with an API.
          </p>
          <button className="bg-white text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Contact Our Team
          </button>
        </div>
      </div>

      {/* SMTP Settings Modal */}
      {showSMTPSettings && (
        <SMTPSettings
          onSave={handleSMTPSave}
          onClose={() => setShowSMTPSettings(false)}
        />
      )}

      {/* Pixel Integration Modal */}
      {showPixelIntegration && (
        <PixelIntegration
          onSave={handlePixelSave}
          onClose={() => setShowPixelIntegration(false)}
        />
      )}

      {/* AI Integrations Modal */}
      {showAIIntegrations && (
        <AIIntegrations
          onSave={handleAISave}
          onClose={() => setShowAIIntegrations(false)}
        />
      )}

      {/* WhatsApp Business Modal */}
      {showWhatsAppBusiness && (
        <WhatsAppBusiness
          onSave={handleWhatsAppSave}
          onClose={() => setShowWhatsAppBusiness(false)}
        />
      )}

      {/* Integration Setup Modals */}
      {showMetaPixel && (
        <MetaPixelSetup
          onSave={(settings) => handleIntegrationSave('meta-pixel', settings)}
          onClose={() => setShowMetaPixel(false)}
        />
      )}

      {showAppsFlyer && (
        <AppsFlyerSetup
          onSave={(settings) => handleIntegrationSave('appsflyer', settings)}
          onClose={() => setShowAppsFlyer(false)}
        />
      )}

      {showFirebase && (
        <FirebaseSetup
          onSave={(settings) => handleIntegrationSave('firebase', settings)}
          onClose={() => setShowFirebase(false)}
        />
      )}

      {showTwilio && (
        <TwilioSetup
          onSave={(settings) => handleIntegrationSave('twilio', settings)}
          onClose={() => setShowTwilio(false)}
        />
      )}

      {showSendGrid && (
        <SendGridSetup
          onSave={(settings) => handleIntegrationSave('sendgrid', settings)}
          onClose={() => setShowSendGrid(false)}
        />
      )}

      {showHubSpot && (
        <HubSpotSetup
          onSave={(settings) => handleIntegrationSave('hubspot', settings)}
          onClose={() => setShowHubSpot(false)}
        />
      )}

      {showCleverTap && (
        <CleverTapSetup
          onSave={(settings) => handleIntegrationSave('clevertap', settings)}
          onClose={() => setShowCleverTap(false)}
        />
      )}

      {showShopify && (
        <ShopifySetup
          onSave={(settings) => handleIntegrationSave('shopify', settings)}
          onClose={() => setShowShopify(false)}
        />
      )}

      {showMagento && (
        <MagentoSetup
          onSave={(settings) => handleIntegrationSave('magento', settings)}
          onClose={() => setShowMagento(false)}
        />
      )}

      {showWooCommerce && (
        <WooCommerceSetup
          onSave={(settings) => handleIntegrationSave('woocommerce', settings)}
          onClose={() => setShowWooCommerce(false)}
        />
      )}

      {showWebsiteAPI && (
        <WebsiteAPISetup
          onSave={(settings) => handleIntegrationSave('website-api', settings)}
          onClose={() => setShowWebsiteAPI(false)}
        />
      )}

      {/* Push Notification Integration Modals */}
      {showFirebaseMessaging && (
        <FirebaseMessagingSetup
          onSave={(settings) => handleIntegrationSave('firebase-messaging', settings)}
          onClose={() => setShowFirebaseMessaging(false)}
        />
      )}

      {showOneSignal && (
        <OneSignalSetup
          onSave={(settings) => handleIntegrationSave('onesignal', settings)}
          onClose={() => setShowOneSignal(false)}
        />
      )}

      {showPusherBeams && (
        <PusherBeamsSetup
          onSave={(settings) => handleIntegrationSave('pusher-beams', settings)}
          onClose={() => setShowPusherBeams(false)}
        />
      )}

      {showAirship && (
        <AirshipSetup
          onSave={(settings) => handleIntegrationSave('airship', settings)}
          onClose={() => setShowAirship(false)}
        />
      )}

      {showExpoNotifications && (
        <ExpoNotificationsSetup
          onSave={(settings) => handleIntegrationSave('expo-notifications', settings)}
          onClose={() => setShowExpoNotifications(false)}
        />
      )}

      {showWebPush && (
        <WebPushSetup
          onSave={(settings) => handleIntegrationSave('web-push', settings)}
          onClose={() => setShowWebPush(false)}
        />
      )}

      {/* New Integration Setup Modals */}
      {showZapier && (
        <ZapierSetup
          onSave={(settings) => handleIntegrationSave('zapier', settings)}
          onClose={() => setShowZapier(false)}
        />
      )}

      {showSalesforce && (
        <SalesforceSetup
          onSave={(settings) => handleIntegrationSave('salesforce', settings)}
          onClose={() => setShowSalesforce(false)}
        />
      )}

      {showZoho && (
        <ZohoSetup
          onSave={(settings) => handleIntegrationSave('zoho', settings)}
          onClose={() => setShowZoho(false)}
        />
      )}

      {showWati && (
        <WatiSetup
          onSave={(settings) => handleIntegrationSave('wati', settings)}
          onClose={() => setShowWati(false)}
        />
      )}

      {showSinch && (
        <SinchSetup
          onSave={(settings) => handleIntegrationSave('sinch', settings)}
          onClose={() => setShowSinch(false)}
        />
      )}

      {showContactSegmentation && (
        <ContactSegmentation
          onSave={(segments) => {
            console.log('Segments saved:', segments);
            setShowContactSegmentation(false);
          }}
          onClose={() => setShowContactSegmentation(false)}
        />
      )}
    </div>
  );
};

export default UserIntegrations;