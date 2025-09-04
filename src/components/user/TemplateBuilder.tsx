import React, { useState } from 'react';
import { Save, Eye, Copy, Trash2, Search, Filter, Plus, Star, Layout, Mail, MessageSquare, Bell, Phone } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import EmailBuilder from './campaigns/EmailBuilder';
import SMSBuilder from './campaigns/SMSBuilder';
import PushBuilder from './campaigns/PushBuilder';
import WhatsAppBuilder from './campaigns/WhatsAppBuilder';

interface Template {
  id: string;
  name: string;
  description: string;
  type: 'email' | 'sms' | 'push' | 'whatsapp' | 'page';
  category: string;
  content: any;
  preview: string;
  usage: number;
  created: string;
  updated: string;
  author: string;
  tags: string[];
  favorite: boolean;
}

const TemplateBuilder = () => {
  const { user, hasPermission } = useAuth();
  const [templates, setTemplates] = useState<Template[]>([
    {
      id: '1',
      name: 'Welcome Email Series',
      description: 'Professional welcome email template with company branding',
      type: 'email',
      category: 'Welcome',
      content: {
        subject: 'Welcome to {{company_name}}!',
        html: '<h1>Welcome {{first_name}}!</h1><p>Thank you for joining us.</p>',
        blocks: []
      },
      preview: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400&h=300',
      usage: 45,
      created: '2024-01-15',
      updated: '2024-01-20',
      author: 'Marketing Team',
      tags: ['welcome', 'onboarding', 'email'],
      favorite: true
    },
    {
      id: '2',
      name: 'Product Launch SMS',
      description: 'Short and engaging SMS template for product announcements',
      type: 'sms',
      category: 'Promotional',
      content: {
        message: '🚀 New product alert! {{product_name}} is now available. Get 20% off with code LAUNCH20. Shop now: {{link}}'
      },
      preview: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400&h=300',
      usage: 32,
      created: '2024-01-12',
      updated: '2024-01-18',
      author: 'Sales Team',
      tags: ['sms', 'product', 'launch'],
      favorite: false
    },
    {
      id: '3',
      name: 'Landing Page Hero',
      description: 'High-converting hero section template for landing pages',
      type: 'page',
      category: 'Landing Pages',
      content: {
        blocks: [
          {
            type: 'hero',
            content: {
              title: 'Transform Your Business Today',
              subtitle: 'The ultimate solution for growth',
              buttonText: 'Get Started Free'
            }
          }
        ]
      },
      preview: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=400&h=300',
      usage: 28,
      created: '2024-01-10',
      updated: '2024-01-16',
      author: 'Design Team',
      tags: ['landing', 'hero', 'conversion'],
      favorite: true
    }
  ]);

  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [showTemplateEditor, setShowTemplateEditor] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [showTemplateBuilder, setShowTemplateBuilder] = useState(false);
  const [builderType, setBuilderType] = useState<'email' | 'sms' | 'push' | 'whatsapp'>('email');
  const [editingTemplate, setEditingTemplate] = useState<Template | null>(null);

  const categories = ['All', 'Welcome', 'Promotional', 'Newsletter', 'Transactional', 'Landing Pages', 'Custom'];
  const templateTypes = ['all', 'email', 'sms', 'push', 'whatsapp', 'page'];

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesType = filterType === 'all' || template.type === filterType;
    const matchesCategory = filterCategory === 'All' || template.category === filterCategory;
    return matchesSearch && matchesType && matchesCategory;
  });

  const createNewTemplate = (type: string) => {
    if (['email', 'sms', 'push', 'whatsapp'].includes(type)) {
      setBuilderType(type as 'email' | 'sms' | 'push' | 'whatsapp');
      setEditingTemplate(null);
      setShowTemplateBuilder(true);
    }
  };

  const editTemplate = (template: Template) => {
    if (['email', 'sms', 'push', 'whatsapp'].includes(template.type)) {
      setBuilderType(template.type as 'email' | 'sms' | 'push' | 'whatsapp');
      setEditingTemplate(template);
      setShowTemplateBuilder(true);
    }
  };

  const handleTemplateSave = (templateData: any) => {
    const template: Template = {
      id: editingTemplate?.id || `template-${Date.now()}`,
      name: templateData.name || `${builderType.charAt(0).toUpperCase() + builderType.slice(1)} Template`,
      description: templateData.description || 'Custom template',
      type: builderType,
      category: templateData.category || 'Custom',
      content: templateData.content || templateData,
      preview: templateData.preview || '',
      usage: editingTemplate?.usage || 0,
      created: editingTemplate?.created || new Date().toISOString().split('T')[0],
      updated: new Date().toISOString().split('T')[0],
      author: editingTemplate?.author || 'You',
      tags: templateData.tags || [builderType, 'custom'],
      favorite: editingTemplate?.favorite || false
    };

    if (editingTemplate) {
      setTemplates(templates.map(t => t.id === template.id ? template : t));
    } else {
      setTemplates([...templates, template]);
    }

    setShowTemplateBuilder(false);
    setEditingTemplate(null);
  };

  const getDefaultTemplateContent = (type: string) => {
    switch (type) {
      case 'email':
        return {
          subject: 'Your Email Subject',
          html: '<h1>Email Content</h1><p>Start building your email template...</p>',
          blocks: []
        };
      case 'sms':
        return {
          message: 'Your SMS message here...'
        };
      case 'push':
        return {
          title: 'Push Notification Title',
          message: 'Push notification message...'
        };
      case 'whatsapp':
        return {
          message: 'WhatsApp message content...'
        };
      case 'page':
        return {
          blocks: []
        };
      default:
        return {};
    }
  };

  const saveTemplate = (templateData: Template) => {
    setTemplates(templates.map(template => 
      template.id === templateData.id 
        ? { ...templateData, updated: new Date().toISOString().split('T')[0] }
        : template
    ));
    setShowTemplateEditor(false);
    setSelectedTemplate(null);
  };

  const deleteTemplate = (templateId: string) => {
    setTemplates(templates.filter(template => template.id !== templateId));
  };

  const duplicateTemplate = (template: Template) => {
    const newTemplate = {
      ...template,
      id: `template-${Date.now()}`,
      name: `${template.name} (Copy)`,
      usage: 0,
      created: new Date().toISOString().split('T')[0],
      updated: new Date().toISOString().split('T')[0]
    };
    setTemplates([...templates, newTemplate]);
  };

  const toggleFavorite = (templateId: string) => {
    setTemplates(templates.map(template => 
      template.id === templateId 
        ? { ...template, favorite: !template.favorite }
        : template
    ));
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'email': return <Mail className="h-5 w-5 text-blue-600" />;
      case 'sms': return <MessageSquare className="h-5 w-5 text-green-600" />;
      case 'push': return <Bell className="h-5 w-5 text-purple-600" />;
      case 'whatsapp': return <Phone className="h-5 w-5 text-green-600" />;
      case 'page': return <Layout className="h-5 w-5 text-orange-600" />;
      default: return <Layout className="h-5 w-5 text-gray-600" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'email': return 'bg-blue-100';
      case 'sms': return 'bg-green-100';
      case 'push': return 'bg-purple-100';
      case 'whatsapp': return 'bg-green-100';
      case 'page': return 'bg-orange-100';
      default: return 'bg-gray-100';
    }
  };

  return (
    <div>
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Template Builder</h1>
            <p className="mt-2 text-gray-600">Create and manage reusable templates for all your campaigns</p>
          </div>
          <div className="relative group">
            {hasPermission('templates.create') && (
              <>
                <button className="flex items-center px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all duration-200">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Template
                </button>
                
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 z-10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="p-2">
                    <button
                      onClick={() => createNewTemplate('email')}
                      className="w-full flex items-center px-3 py-3 text-left hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      <div className="h-8 w-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                        <Mail className="h-4 w-4 text-blue-600" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">Email Template</div>
                        <div className="text-xs text-gray-500">Rich HTML email templates</div>
                      </div>
                    </button>
                    <button
                      onClick={() => createNewTemplate('sms')}
                      className="w-full flex items-center px-3 py-3 text-left hover:bg-green-50 rounded-lg transition-colors"
                    >
                      <div className="h-8 w-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                        <MessageSquare className="h-4 w-4 text-green-600" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">SMS Template</div>
                        <div className="text-xs text-gray-500">Text message templates</div>
                      </div>
                    </button>
                    <button
                      onClick={() => createNewTemplate('push')}
                      className="w-full flex items-center px-3 py-3 text-left hover:bg-purple-50 rounded-lg transition-colors"
                    >
                      <div className="h-8 w-8 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
                        <Bell className="h-4 w-4 text-purple-600" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">Push Template</div>
                        <div className="text-xs text-gray-500">Push notification templates</div>
                      </div>
                    </button>
                    <button
                      onClick={() => createNewTemplate('page')}
                      className="w-full flex items-center px-3 py-3 text-left hover:bg-orange-50 rounded-lg transition-colors"
                    >
                      <div className="h-8 w-8 bg-orange-100 rounded-lg flex items-center justify-center mr-3">
                        <Layout className="h-4 w-4 text-orange-600" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">Page Template</div>
                        <div className="text-xs text-gray-500">Landing page templates</div>
                      </div>
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Template Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Total Templates</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{templates.length}</p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-blue-100">
              <Layout className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Email Templates</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {templates.filter(t => t.type === 'email').length}
              </p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-green-100">
              <Mail className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Favorites</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {templates.filter(t => t.favorite).length}
              </p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-purple-100">
              <Star className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Total Usage</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {templates.reduce((sum, t) => sum + t.usage, 0)}
              </p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-orange-100">
              <Copy className="h-6 w-6 text-orange-600" />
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
                placeholder="Search templates..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
          
          <div className="flex gap-2">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Types</option>
              {templateTypes.slice(1).map(type => (
                <option key={type} value={type} className="capitalize">{type}</option>
              ))}
            </select>
            
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map((template) => (
          <div key={template.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative">
              <img
                src={template.preview}
                alt={template.name}
                className="w-full h-48 object-cover"
              />
              <div className="absolute top-2 right-2 flex space-x-1">
                <button
                  onClick={() => toggleFavorite(template.id)}
                  className={`p-2 rounded-full ${
                    template.favorite 
                      ? 'bg-yellow-100 text-yellow-600' 
                      : 'bg-white/80 text-gray-600 hover:bg-white'
                  } transition-colors`}
                >
                  <Star className={`h-4 w-4 ${template.favorite ? 'fill-current' : ''}`} />
                </button>
              </div>
              <div className="absolute top-2 left-2">
                <div className={`h-8 w-8 rounded-lg flex items-center justify-center ${getTypeColor(template.type)}`}>
                  {getTypeIcon(template.type)}
                </div>
              </div>
            </div>

            <div className="p-6">
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-lg font-semibold text-gray-900">{template.name}</h3>
                <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                  {template.usage} uses
                </span>
              </div>
              
              <p className="text-gray-600 text-sm mb-4">{template.description}</p>
              
              <div className="flex flex-wrap gap-1 mb-4">
                {template.tags.slice(0, 3).map((tag, index) => (
                  <span key={index} className="inline-flex px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                    {tag}
                  </span>
                ))}
                {template.tags.length > 3 && (
                  <span className="inline-flex px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded-full">
                    +{template.tags.length - 3}
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <span>By {template.author}</span>
                <span>Updated {template.updated}</span>
              </div>

              <div className="flex space-x-2">
                <button
                  onClick={() => {
                    editTemplate(template);
                  }}
                  className="flex-1 flex items-center justify-center px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Eye className="h-4 w-4 mr-2" />
                  Edit
                </button>
                <button
                  onClick={() => duplicateTemplate(template)}
                  className="px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Copy className="h-4 w-4" />
                </button>
                <button
                  onClick={() => deleteTemplate(template.id)}
                  className="px-3 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Template Builder using Campaign Builders */}
      {showTemplateBuilder && (
        <div className="fixed inset-0 bg-white z-50">
          {/* Template Builder Header */}
          <div className="bg-white border-b border-gray-200 px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => {
                    setShowTemplateBuilder(false);
                    setEditingTemplate(null);
                  }}
                  className="flex items-center text-gray-600 hover:text-gray-900"
                >
                  ← Back to Templates
                </button>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    {editingTemplate ? `Edit ${editingTemplate.name}` : `Create ${builderType.charAt(0).toUpperCase() + builderType.slice(1)} Template`}
                  </h1>
                  <p className="text-sm text-gray-500">Design your template using the builder</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => {
                    setShowTemplateBuilder(false);
                    setEditingTemplate(null);
                  }}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    // This will be handled by the campaign builder's save functionality
                    console.log('Template will be saved by campaign builder');
                  }}
                  className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save Template
                </button>
              </div>
            </div>
          </div>

          {/* Template Metadata Form */}
          <div className="bg-gray-50 border-b border-gray-200 px-6 py-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Template Name</label>
                <input
                  type="text"
                  defaultValue={editingTemplate?.name || `New ${builderType.charAt(0).toUpperCase() + builderType.slice(1)} Template`}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Template name"
                  id="template-name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select
                  defaultValue={editingTemplate?.category || 'Custom'}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  id="template-category"
                >
                  <option value="Custom">Custom</option>
                  <option value="Welcome">Welcome</option>
                  <option value="Promotional">Promotional</option>
                  <option value="Newsletter">Newsletter</option>
                  <option value="Transactional">Transactional</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <input
                  type="text"
                  defaultValue={editingTemplate?.description || ''}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Template description"
                  id="template-description"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tags</label>
                <input
                  type="text"
                  defaultValue={editingTemplate?.tags?.join(', ') || builderType}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="tag1, tag2, tag3"
                  id="template-tags"
                />
              </div>
            </div>
          </div>

          {/* Builder Content */}
          <div className="flex-1 overflow-hidden">
            {builderType === 'email' && (
              <EmailBuilder
                data={{
                  name: editingTemplate?.name || '',
                  subject: editingTemplate?.content?.subject || '',
                  content: editingTemplate?.content?.html || '',
                  isTemplate: true
                }}
                onChange={(data) => {
                  // Handle template save from builder
                  console.log('Template data changed:', data);
                }}
                onSaveTemplate={(templateData) => handleTemplateSave(templateData)}
              />
            )}
            {builderType === 'sms' && (
              <SMSBuilder
                data={{
                  name: editingTemplate?.name || '',
                  content: editingTemplate?.content?.message || '',
                  isTemplate: true
                }}
                onChange={(data) => {
                  console.log('Template data changed:', data);
                }}
                onSaveTemplate={(templateData) => handleTemplateSave(templateData)}
              />
            )}
            {builderType === 'push' && (
              <PushBuilder
                data={{
                  name: editingTemplate?.name || '',
                  title: editingTemplate?.content?.title || '',
                  content: editingTemplate?.content?.message || '',
                  isTemplate: true
                }}
                onChange={(data) => {
                  console.log('Template data changed:', data);
                }}
                onSaveTemplate={(templateData) => handleTemplateSave(templateData)}
              />
            )}
            {builderType === 'whatsapp' && (
              <WhatsAppBuilder
                data={{
                  name: editingTemplate?.name || '',
                  content: editingTemplate?.content?.message || '',
                  isTemplate: true
                }}
                onChange={(data) => {
                  console.log('Template data changed:', data);
                }}
                onSaveTemplate={(templateData) => handleTemplateSave(templateData)}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TemplateBuilder;