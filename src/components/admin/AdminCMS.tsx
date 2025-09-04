import React, { useState } from 'react';
import { useCMS } from '../../context/CMSContext';
import { Plus, Edit, Trash2, Eye, Globe, Search, Filter, FileText, Settings, Save, Copy, Star, Calendar, Layout, Type, Image, Video, Donut as ButtonIcon, Grid, Columns, Quote, List, Code, Mail, Phone, MapPin, Clock, Users, Award, Briefcase, Heart, Target, BarChart3, PieChart, TrendingUp, Zap, Monitor, Tablet, Smartphone, Palette, AlignLeft, AlignCenter, AlignRight, Bold, Italic, Underline, Link, Upload, Download, RotateCcw, ZoomIn, ZoomOut, Move, MousePointer, Layers, Box, Circle, Square, Triangle, Package, ShoppingCart, CreditCard, Crown, Gift, CheckCircle, AlertCircle, ExternalLink } from 'lucide-react';
import PageBuilder from './PageBuilder';
import HomepageEditor from './HomepageEditor';

interface Page {
  id: string;
  title: string;
  slug: string;
  status: 'published' | 'draft' | 'private';
  type: 'page' | 'homepage' | 'landing';
  content: any[];
  seo: {
    metaTitle: string;
    metaDescription: string;
    keywords: string;
    ogImage: string;
    canonical: string;
  };
  author: string;
  created: string;
  updated: string;
  views: number;
  featured: boolean;
  template: string;
}

const AdminCMS = () => {
  const { homepageContent } = useCMS();
  const [pages, setPages] = useState<Page[]>([
    {
      id: 'homepage',
      title: 'Homepage',
      slug: '/',
      status: 'published',
      type: 'homepage',
      content: [],
      seo: {
        metaTitle: 'RetentionPro - Ultimate Customer Retention Marketing Platform',
        metaDescription: 'Unify your email, SMS, push notifications, and WhatsApp marketing with AI-powered automation, advanced segmentation, and comprehensive analytics.',
        keywords: 'customer retention, marketing automation, email marketing, SMS marketing, push notifications, WhatsApp marketing',
        ogImage: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        canonical: 'https://retentionpro.com'
      },
      author: 'Admin',
      created: '2024-01-01',
      updated: '2024-01-20',
      views: 15420,
      featured: true,
      content: [
        {
          id: 'hero-1',
          type: 'hero',
          content: {
            title: 'The Ultimate Customer Retention Marketing Platform',
            subtitle: 'Unify your email, SMS, push notifications, and WhatsApp marketing',
            description: 'AI-powered automation, advanced segmentation, and comprehensive analytics across all touchpoints.',
            buttonText: 'Start Free Trial',
            buttonUrl: '/register',
            secondaryButtonText: 'Watch Demo',
            secondaryButtonUrl: '#demo',
            backgroundType: 'gradient',
            backgroundGradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            overlay: true,
            overlayOpacity: 0.3,
            textAlign: 'center',
            height: 'large'
          },
          styles: {
            padding: '100px 20px',
            textAlign: 'center',
            color: '#ffffff',
            minHeight: '500px'
          },
          position: 0
        },
        {
          id: 'features-1',
          type: 'features',
          content: {
            title: 'Everything You Need in One Platform',
            subtitle: 'Powerful features designed to drive engagement and increase retention',
            features: [
              {
                title: 'Multi-Channel Campaigns',
                description: 'Unified email, SMS, push notifications, and WhatsApp marketing',
                icon: 'Mail',
                color: 'blue'
              },
              {
                title: 'AI-Powered Content',
                description: 'Generate compelling content and personalize messages with AI',
                icon: 'Bot',
                color: 'purple'
              },
              {
                title: 'Smart Segmentation',
                description: 'Event-based contact segmentation with real-time profile building',
                icon: 'Users',
                color: 'green'
              }
            ],
            layout: 'grid',
            columns: 3
          },
          styles: {
            padding: '80px 20px',
            backgroundColor: '#ffffff'
          },
          position: 1
        }
      ]
    },
    {
      id: 'about',
      title: 'About Us',
      slug: '/about',
      status: 'published',
      type: 'page',
      content: [],
      seo: {
        metaTitle: 'About RetentionPro - Our Story and Mission',
        metaDescription: 'Learn about RetentionPro\'s mission to help businesses build better customer relationships through intelligent marketing automation.',
        keywords: 'about retentionpro, company story, marketing automation company',
        ogImage: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        canonical: 'https://retentionpro.com/about'
      },
      author: 'Admin',
      created: '2024-01-05',
      updated: '2024-01-18',
      views: 3240,
      featured: false,
      template: 'default'
    },
    {
      id: 'contact',
      title: 'Contact Us',
      slug: '/contact',
      status: 'published',
      type: 'page',
      content: [],
      seo: {
        metaTitle: 'Contact RetentionPro - Get in Touch',
        metaDescription: 'Contact our team for support, sales inquiries, or partnership opportunities. We\'re here to help you succeed.',
        keywords: 'contact retentionpro, customer support, sales contact',
        ogImage: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        canonical: 'https://retentionpro.com/contact'
      },
      author: 'Admin',
      created: '2024-01-08',
      updated: '2024-01-16',
      views: 1890,
      featured: false,
      template: 'default'
    },
    {
      id: 'features',
      title: 'Features',
      slug: '/features',
      status: 'draft',
      type: 'landing',
      content: [],
      seo: {
        metaTitle: 'RetentionPro Features - Powerful Marketing Automation',
        metaDescription: 'Discover all the powerful features that make RetentionPro the ultimate customer retention marketing platform.',
        keywords: 'marketing automation features, email marketing, SMS marketing, push notifications',
        ogImage: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        canonical: 'https://retentionpro.com/features'
      },
      author: 'Admin',
      created: '2024-01-12',
      updated: '2024-01-19',
      views: 0,
      featured: false,
      template: 'landing'
    }
  ]);

  const [showPageBuilder, setShowPageBuilder] = useState(false);
  const [editingPage, setEditingPage] = useState<Page | null>(null);
  const [showHomepageEditor, setShowHomepageEditor] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterType, setFilterType] = useState('all');

  const [newPage, setNewPage] = useState({
    title: '',
    slug: '',
    type: 'page',
    template: 'default',
    seo: {
      metaTitle: '',
      metaDescription: '',
      keywords: '',
      ogImage: '',
      canonical: ''
    }
  });

  const pageTemplates = [
    { id: 'default', name: 'Default Page', description: 'Standard page layout' },
    { id: 'landing', name: 'Landing Page', description: 'High-conversion landing page' },
    { id: 'blog', name: 'Blog Post', description: 'Blog article layout' },
    { id: 'product', name: 'Product Page', description: 'Product showcase layout' },
    { id: 'contact', name: 'Contact Page', description: 'Contact form layout' }
  ];

  const filteredPages = pages.filter(page => {
    const matchesSearch = page.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         page.slug.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || page.status === filterStatus;
    const matchesType = filterType === 'all' || page.type === filterType;
    return matchesSearch && matchesStatus && matchesType;
  });

  const createPage = () => {
    const page: Page = {
      id: `page-${Date.now()}`,
      title: newPage.title,
      slug: newPage.slug.startsWith('/') ? newPage.slug : `/${newPage.slug}`,
      status: 'draft',
      type: newPage.type as 'page' | 'homepage' | 'landing',
      content: [],
      seo: {
        metaTitle: newPage.seo.metaTitle || newPage.title,
        metaDescription: newPage.seo.metaDescription,
        keywords: newPage.seo.keywords,
        ogImage: newPage.seo.ogImage,
        canonical: newPage.seo.canonical || `https://retentionpro.com${newPage.slug}`
      },
      author: 'Admin',
      created: new Date().toISOString().split('T')[0],
      updated: new Date().toISOString().split('T')[0],
      views: 0,
      featured: false,
      template: newPage.template
    };

    setPages([...pages, page]);
    setShowCreateModal(false);
    setNewPage({
      title: '',
      slug: '',
      type: 'page',
      template: 'default',
      seo: {
        metaTitle: '',
        metaDescription: '',
        keywords: '',
        ogImage: '',
        canonical: ''
      }
    });
  };

  const editPage = (page: Page) => {
    setEditingPage(page);
    setShowPageBuilder(true);
  };

  const editHomepage = () => {
    // Navigate to homepage editor
    window.location.href = '/admin/homepage';
  };

  const deletePage = (pageId: string) => {
    if (pageId === 'homepage') {
      alert('Cannot delete the homepage');
      return;
    }
    
    if (window.confirm('Are you sure you want to delete this page? This action cannot be undone.')) {
      setPages(pages.filter(p => p.id !== pageId));
    }
  };

  const duplicatePage = (page: Page) => {
    const duplicated: Page = {
      ...page,
      id: `page-${Date.now()}`,
      title: `${page.title} (Copy)`,
      slug: `${page.slug}-copy`,
      status: 'draft',
      created: new Date().toISOString().split('T')[0],
      updated: new Date().toISOString().split('T')[0],
      views: 0
    };
    setPages([...pages, duplicated]);
  };

  const togglePageStatus = (pageId: string) => {
    setPages(pages.map(page => 
      page.id === pageId 
        ? { 
            ...page, 
            status: page.status === 'published' ? 'draft' : 'published',
            updated: new Date().toISOString().split('T')[0]
          }
        : page
    ));
  };

  const toggleFeatured = (pageId: string) => {
    setPages(pages.map(page => 
      page.id === pageId 
        ? { ...page, featured: !page.featured }
        : page
    ));
  };

  const handlePageSave = (blocks: any[], pageData: any) => {
    if (editingPage) {
      setPages(pages.map(page => 
        page.id === editingPage.id 
          ? { 
              ...page, 
              content: blocks,
              seo: pageData.seo || page.seo,
              title: pageData.title || page.title,
              slug: pageData.slug || page.slug,
              updated: new Date().toISOString().split('T')[0]
            }
          : page
      ));
    }
    setShowPageBuilder(false);
    setEditingPage(null);
  };

  if (showHomepageEditor) {
    return (
      <div className="h-screen flex flex-col">
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowHomepageEditor(false)}
                className="flex items-center text-gray-600 hover:text-gray-900"
              >
                ← Back to CMS
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Homepage Editor</h1>
                <p className="text-sm text-gray-500">Edit homepage content and sections</p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex-1">
          <HomepageEditor />
        </div>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published': return 'bg-green-100 text-green-800';
      case 'draft': return 'bg-yellow-100 text-yellow-800';
      case 'private': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'homepage': return <Globe className="h-4 w-4 text-blue-600" />;
      case 'landing': return <Target className="h-4 w-4 text-purple-600" />;
      case 'page': return <FileText className="h-4 w-4 text-gray-600" />;
      default: return <FileText className="h-4 w-4 text-gray-600" />;
    }
  };

  if (showPageBuilder) {
    return (
      <PageBuilder
        pageId={editingPage?.id}
        initialBlocks={editingPage?.content || []}
        onSave={handlePageSave}
        onClose={() => {
          setShowPageBuilder(false);
          setEditingPage(null);
        }}
      />
    );
  }

  return (
    <div>
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Content Management</h1>
            <p className="mt-2 text-gray-600">Manage pages, content, and website structure</p>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={editHomepage}
              className="flex items-center px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all duration-200"
            >
              <Globe className="h-4 w-4 mr-2" />
              Edit Homepage
            </button>
            <button
              onClick={() => setShowCreateModal(true)}
              className="flex items-center px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all duration-200"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Page
            </button>
          </div>
        </div>
      </div>

      {/* CMS Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Total Pages</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{pages.length}</p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-blue-100">
              <FileText className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Published</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {pages.filter(p => p.status === 'published').length}
              </p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-green-100">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Total Views</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {pages.reduce((sum, p) => sum + p.views, 0).toLocaleString()}
              </p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-purple-100">
              <Eye className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Featured Pages</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {pages.filter(p => p.featured).length}
              </p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-orange-100">
              <Star className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="h-5 w-5 text-gray-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder="Search pages..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
          
          <div className="flex gap-2">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Status</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
              <option value="private">Private</option>
            </select>
            
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Types</option>
              <option value="homepage">Homepage</option>
              <option value="page">Page</option>
              <option value="landing">Landing Page</option>
            </select>
          </div>
        </div>
      </div>

      {/* Pages Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Page
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  URL
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Views
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Updated
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredPages.map((page) => (
                <tr key={page.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 rounded-lg flex items-center justify-center bg-blue-100 mr-3">
                        {getTypeIcon(page.type)}
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <div className="text-sm font-medium text-gray-900">{page.title}</div>
                          {page.featured && (
                            <Star className="h-4 w-4 text-yellow-500 fill-current" />
                          )}
                          {page.type === 'homepage' && (
                            <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                              Homepage
                            </span>
                          )}
                        </div>
                        <div className="text-sm text-gray-500 capitalize">{page.type}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 font-mono">{page.slug}</div>
                    <div className="text-xs text-gray-500">Template: {page.template}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(page.status)}`}>
                      {page.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {page.views.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {page.updated}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => editPage(page)}
                        className="text-blue-600 hover:text-blue-900"
                        title="Edit Page"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => window.open(page.slug, '_blank')}
                        className="text-green-600 hover:text-green-900"
                        title="View Page"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => duplicatePage(page)}
                        className="text-purple-600 hover:text-purple-900"
                        title="Duplicate Page"
                      >
                        <Copy className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => toggleFeatured(page.id)}
                        className={`${page.featured ? 'text-yellow-600' : 'text-gray-400'} hover:text-yellow-700`}
                        title="Toggle Featured"
                      >
                        <Star className={`h-4 w-4 ${page.featured ? 'fill-current' : ''}`} />
                      </button>
                      <button
                        onClick={() => togglePageStatus(page.id)}
                        className={page.status === 'published' ? 'text-yellow-600 hover:text-yellow-900' : 'text-green-600 hover:text-green-900'}
                        title={page.status === 'published' ? 'Unpublish' : 'Publish'}
                      >
                        {page.status === 'published' ? '⏸️' : '▶️'}
                      </button>
                      {page.id !== 'homepage' && (
                        <button
                          onClick={() => deletePage(page.id)}
                          className="text-red-600 hover:text-red-900"
                          title="Delete Page"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Page Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Create New Page</h2>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Basic Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Page Title</label>
                  <input
                    type="text"
                    value={newPage.title}
                    onChange={(e) => {
                      setNewPage({ 
                        ...newPage, 
                        title: e.target.value,
                        slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
                      });
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Enter page title"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">URL Slug</label>
                  <div className="flex items-center">
                    <span className="text-sm text-gray-500 mr-1">/</span>
                    <input
                      type="text"
                      value={newPage.slug}
                      onChange={(e) => setNewPage({ ...newPage, slug: e.target.value })}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="page-url"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Page Type</label>
                  <select
                    value={newPage.type}
                    onChange={(e) => setNewPage({ ...newPage, type: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="page">Standard Page</option>
                    <option value="landing">Landing Page</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Template</label>
                  <select
                    value={newPage.template}
                    onChange={(e) => setNewPage({ ...newPage, template: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    {pageTemplates.map(template => (
                      <option key={template.id} value={template.id}>
                        {template.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* SEO Settings */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">SEO Settings</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Meta Title</label>
                    <input
                      type="text"
                      value={newPage.seo.metaTitle}
                      onChange={(e) => setNewPage({ 
                        ...newPage, 
                        seo: { ...newPage.seo, metaTitle: e.target.value }
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="SEO title for search engines"
                      maxLength={60}
                    />
                    <p className="text-xs text-gray-500 mt-1">{newPage.seo.metaTitle.length}/60 characters</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Meta Description</label>
                    <textarea
                      value={newPage.seo.metaDescription}
                      onChange={(e) => setNewPage({ 
                        ...newPage, 
                        seo: { ...newPage.seo, metaDescription: e.target.value }
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      rows={3}
                      placeholder="Brief description for search engines"
                      maxLength={160}
                    />
                    <p className="text-xs text-gray-500 mt-1">{newPage.seo.metaDescription.length}/160 characters</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Keywords</label>
                    <input
                      type="text"
                      value={newPage.seo.keywords}
                      onChange={(e) => setNewPage({ 
                        ...newPage, 
                        seo: { ...newPage.seo, keywords: e.target.value }
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="keyword1, keyword2, keyword3"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Open Graph Image</label>
                    <input
                      type="url"
                      value={newPage.seo.ogImage}
                      onChange={(e) => setNewPage({ 
                        ...newPage, 
                        seo: { ...newPage.seo, ogImage: e.target.value }
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="https://example.com/image.jpg"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3 p-6 border-t border-gray-200">
              <button
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={createPage}
                disabled={!newPage.title || !newPage.slug}
                className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Plus className="h-4 w-4 mr-2" />
                Create Page
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="mt-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
        <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={editHomepage}
            className="bg-white/20 hover:bg-white/30 text-white px-4 py-3 rounded-lg transition-colors text-left"
          >
            <Globe className="h-5 w-5 mb-2" />
            <div className="font-medium">Edit Homepage Content</div>
            <div className="text-sm opacity-80">Edit hero, features, testimonials, and more</div>
          </button>
          
          <button
            onClick={() => setShowCreateModal(true)}
            className="bg-white/20 hover:bg-white/30 text-white px-4 py-3 rounded-lg transition-colors text-left"
          >
            <Plus className="h-5 w-5 mb-2" />
            <div className="font-medium">Create Landing Page</div>
            <div className="text-sm opacity-80">Build high-converting landing pages</div>
          </button>
          
          <button className="bg-white/20 hover:bg-white/30 text-white px-4 py-3 rounded-lg transition-colors text-left">
            <Settings className="h-5 w-5 mb-2" />
            <div className="font-medium">Site Settings</div>
            <div className="text-sm opacity-80">Configure global site settings</div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminCMS;