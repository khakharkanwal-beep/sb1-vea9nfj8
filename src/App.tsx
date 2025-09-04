import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import LandingPage from './components/LandingPage';
import Register from './components/auth/Register';
import EmailVerification from './components/EmailVerification';
import AdminLogin from './components/admin/AdminLogin';
import AdminDashboard from './components/admin/AdminDashboard';
import UserDashboard from './components/user/UserDashboard';
import Login from './components/auth/Login';
import ContactUs from './components/ContactUs';
import { AuthProvider, useAuth } from './context/AuthContext';
import { IntegrationProvider } from './context/IntegrationContext';
import { PricingProvider } from './context/PricingContext';
import { CMSProvider } from './context/CMSContext';

function AppRoutes() {
  const { user, isAdmin } = useAuth();

  useEffect(() => {
    console.log('Current user:', user);
    console.log('Is admin:', isAdmin);
  }, [user, isAdmin]);

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={user ? <Navigate to={isAdmin ? "/admin" : "/dashboard"} /> : <Login />} />
      <Route path="/register" element={user ? <Navigate to={isAdmin ? "/admin" : "/dashboard"} /> : <Register />} />
      <Route path="/contact" element={<ContactUs />} />
      <Route path="/verify-email" element={<EmailVerification />} />
      <Route path="/admin-login" element={isAdmin ? <Navigate to="/admin" /> : <AdminLogin />} />
      <Route 
        path="/admin/*" 
        element={isAdmin ? <AdminDashboard /> : <Navigate to="/admin-login" />} 
      />
      <Route 
        path="/p/*" 
        element={<DynamicPageRenderer />} 
      />
      <Route 
        path="/dashboard/*" 
        element={user && !isAdmin ? <UserDashboard /> : <Navigate to="/login" />} 
      />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

// Dynamic Page Renderer for CMS pages
function DynamicPageRenderer() {
  const [pageContent, setPageContent] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    // Simulate fetching page content from CMS
    const fetchPageContent = async () => {
      try {
        const path = window.location.pathname;
        // In a real app, this would fetch from your CMS API
        // For now, we'll simulate with some sample content
        
        const samplePages = {
          '/about': {
            title: 'About RetentionPro',
            content: [
              {
                type: 'hero',
                content: {
                  title: 'About RetentionPro',
                  subtitle: 'We help businesses build better customer relationships',
                  backgroundImage: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200'
                }
              },
              {
                type: 'text',
                content: {
                  text: 'RetentionPro is the ultimate customer retention marketing platform that helps businesses increase customer lifetime value through intelligent automation and personalized messaging.'
                }
              }
            ],
            seo: {
              metaTitle: 'About RetentionPro - Our Story',
              metaDescription: 'Learn about RetentionPro and our mission to help businesses build better customer relationships.'
            }
          },
          '/contact': {
            title: 'Contact Us',
            content: [
              {
                type: 'heading',
                content: { text: 'Get in Touch', level: 'h1' }
              },
              {
                type: 'contact-form',
                content: {
                  fields: [
                    { type: 'text', name: 'name', label: 'Name', required: true },
                    { type: 'email', name: 'email', label: 'Email', required: true },
                    { type: 'textarea', name: 'message', label: 'Message', required: true }
                  ]
                }
              }
            ]
          }
        };
        
        const content = samplePages[path] || {
          title: '404 - Page Not Found',
          content: [
            {
              type: 'heading',
              content: { text: 'Page Not Found', level: 'h1' }
            },
            {
              type: 'text',
              content: { text: 'The page you are looking for does not exist.' }
            }
          ]
        };
        
        setPageContent(content);
      } catch (error) {
        console.error('Error fetching page content:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchPageContent();
  }, []);
  
  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading page...</p>
        </div>
      </div>
    );
  }
  
  if (!pageContent) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">404</h1>
          <p className="text-gray-600 mb-8">Page not found</p>
          <a href="/" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
            Go Home
          </a>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-white">
      {/* Render page content blocks */}
      <div className="w-full">
        {pageContent.content.map((block, index) => (
          <div key={index}>
            {renderCMSBlock(block)}
          </div>
        ))}
      </div>
    </div>
  );
  
  function renderCMSBlock(block) {
    switch (block.type) {
      case 'hero':
        return (
          <div 
            className="relative py-20 px-8 text-center text-white"
            style={{
              backgroundImage: block.content.backgroundImage ? `url(${block.content.backgroundImage})` : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          >
            <div className="absolute inset-0 bg-black bg-opacity-50"></div>
            <div className="relative z-10 max-w-4xl mx-auto">
              <h1 className="text-5xl font-bold mb-4">{block.content.title}</h1>
              <p className="text-xl mb-8">{block.content.subtitle}</p>
            </div>
          </div>
        );
      
      case 'heading':
        const HeadingTag = block.content.level || 'h2';
        return React.createElement(HeadingTag, {
          className: 'text-3xl font-bold text-gray-900 mb-6 max-w-4xl mx-auto px-4',
          children: block.content.text
        });
      
      case 'text':
        return (
          <div className="max-w-4xl mx-auto px-4 py-4">
            <div 
              className="text-gray-600 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: block.content.text }}
            />
          </div>
        );
      
      case 'contact-form':
        return (
          <div className="max-w-2xl mx-auto px-4 py-8">
            <form className="space-y-6">
              {block.content.fields.map((field, index) => (
                <div key={index}>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {field.label} {field.required && <span className="text-red-500">*</span>}
                  </label>
                  {field.type === 'textarea' ? (
                    <textarea
                      name={field.name}
                      required={field.required}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      rows={4}
                    />
                  ) : (
                    <input
                      type={field.type}
                      name={field.name}
                      required={field.required}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  )}
                </div>
              ))}
              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        );
      
      default:
        return null;
    }
  }
}
function App() {
  return (
    <AuthProvider>
      <PricingProvider>
        <CMSProvider>
          <IntegrationProvider>
            <Router>
              <div className="min-h-screen bg-gray-50">
                <AppRoutes />
              </div>
            </Router>
          </IntegrationProvider>
        </CMSProvider>
      </PricingProvider>
    </AuthProvider>
  );
}

export default App;