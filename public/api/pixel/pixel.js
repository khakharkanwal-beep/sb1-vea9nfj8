// RetentionPro Pixel Tracking Script
(function(window, document) {
  'use strict';
  
  // Initialize RetentionPro object
  window.RetentionPro = window.RetentionPro || function() {
    (window.RetentionPro.q = window.RetentionPro.q || []).push(arguments);
  };
  
  let pixelId = null;
  let userId = null;
  let sessionId = null;
  let isInitialized = false;
  
  // Generate anonymous user ID
  function generateUserId() {
    return 'anon_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
  }
  
  // Get or create session ID
  function getSessionId() {
    let sessionId = sessionStorage.getItem('rp_session_id');
    if (!sessionId) {
      sessionId = 'sess_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
      sessionStorage.setItem('rp_session_id', sessionId);
    }
    return sessionId;
  }
  
  // Initialize pixel
  function init(id) {
    pixelId = id;
    
    // Get or create anonymous user ID
    userId = localStorage.getItem('retentionpro_anonymous_id');
    if (!userId) {
      userId = generateUserId();
      localStorage.setItem('retentionpro_anonymous_id', userId);
    }
    
    sessionId = getSessionId();
    isInitialized = true;
    
    console.log('RetentionPro Pixel initialized:', { pixelId, userId, sessionId });
  }
  
  // Track events
  function track(event, properties = {}) {
    if (!isInitialized || !pixelId) {
      console.warn('RetentionPro Pixel not initialized');
      return;
    }
    
    const eventData = {
      pixel_id: pixelId,
      event: event,
      user_id: userId,
      session_id: sessionId,
      timestamp: new Date().toISOString(),
      url: window.location.href,
      referrer: document.referrer,
      user_agent: navigator.userAgent,
      properties: properties
    };
    
    // Send event to server
    sendEvent(eventData);
    
    // Store in local storage for offline support
    storeEventLocally(eventData);
  }
  
  // Identify user (merge anonymous profile)
  function identify(userProperties) {
    if (!isInitialized || !pixelId) {
      console.warn('RetentionPro Pixel not initialized');
      return;
    }
    
    const identifyData = {
      pixel_id: pixelId,
      anonymous_user_id: userId,
      user_properties: userProperties,
      timestamp: new Date().toISOString()
    };
    
    // Send identify event
    fetch('/api/pixel/identify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(identifyData)
    }).catch(error => {
      console.error('RetentionPro identify failed:', error);
    });
    
    // Update local user ID if provided
    if (userProperties.user_id) {
      userId = userProperties.user_id;
      localStorage.setItem('retentionpro_user_id', userId);
    }
  }
  
  // Send event to server
  function sendEvent(eventData) {
    // Use sendBeacon if available for better reliability
    if (navigator.sendBeacon) {
      navigator.sendBeacon('/api/pixel/track', JSON.stringify(eventData));
    } else {
      fetch('/api/pixel/track', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(eventData),
        keepalive: true
      }).catch(error => {
        console.error('RetentionPro tracking failed:', error);
      });
    }
  }
  
  // Store event locally for offline support
  function storeEventLocally(eventData) {
    try {
      const storedEvents = JSON.parse(localStorage.getItem('rp_offline_events') || '[]');
      storedEvents.push(eventData);
      
      // Keep only last 100 events
      if (storedEvents.length > 100) {
        storedEvents.splice(0, storedEvents.length - 100);
      }
      
      localStorage.setItem('rp_offline_events', JSON.stringify(storedEvents));
    } catch (error) {
      console.error('Failed to store event locally:', error);
    }
  }
  
  // Send offline events when online
  function sendOfflineEvents() {
    try {
      const storedEvents = JSON.parse(localStorage.getItem('rp_offline_events') || '[]');
      if (storedEvents.length > 0) {
        storedEvents.forEach(eventData => {
          sendEvent(eventData);
        });
        localStorage.removeItem('rp_offline_events');
      }
    } catch (error) {
      console.error('Failed to send offline events:', error);
    }
  }
  
  // Auto-track page views
  function autoTrackPageView() {
    track('PageView', {
      title: document.title,
      path: window.location.pathname,
      search: window.location.search
    });
  }
  
  // Process queued commands
  function processQueue() {
    while (window.RetentionPro.q && window.RetentionPro.q.length > 0) {
      const args = window.RetentionPro.q.shift();
      const command = args[0];
      const params = args.slice(1);
      
      switch (command) {
        case 'init':
          init(params[0]);
          break;
        case 'track':
          track(params[0], params[1]);
          break;
        case 'identify':
          identify(params[0]);
          break;
        default:
          console.warn('Unknown RetentionPro command:', command);
      }
    }
  }
  
  // Replace queue with actual functions
  window.RetentionPro = function(command) {
    const args = Array.prototype.slice.call(arguments);
    
    switch (command) {
      case 'init':
        init(args[1]);
        break;
      case 'track':
        track(args[1], args[2]);
        break;
      case 'identify':
        identify(args[1]);
        break;
      default:
        console.warn('Unknown RetentionPro command:', command);
    }
  };
  
  // Process any queued commands
  processQueue();
  
  // Send offline events when page loads
  if (navigator.onLine) {
    sendOfflineEvents();
  }
  
  // Listen for online events to send offline data
  window.addEventListener('online', sendOfflineEvents);
  
  // Auto-track page unload
  window.addEventListener('beforeunload', function() {
    if (isInitialized) {
      track('PageUnload', {
        time_on_page: Date.now() - performance.timing.navigationStart
      });
    }
  });
  
})(window, document);