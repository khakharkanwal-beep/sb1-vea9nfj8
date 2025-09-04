import React, { useState } from 'react';
import { useCMS } from '../../context/CMSContext';
import { usePricing } from '../../context/PricingContext';
import { 
  Save, Plus, Edit, Trash2, Star, Eye, Image, Type, 
  Layout, Users, BarChart3, MessageSquare, Globe, 
  ArrowUp, ArrowDown, Copy, Settings, Palette, Link,
  Monitor, Tablet, Smartphone, ZoomIn, ZoomOut, RotateCcw,
  Target, CheckCircle, X, Crown, Gift, Zap, CreditCard,
  Mail, Bot, Workflow, Shield, TrendingUp, Clock, Filter,
  Code, Database, ShoppingBag, Package, Building
} from 'lucide-react';

const HomepageEditor = () => {
  const { 
    homepageContent, 
    updateHomepageContent, 
    addTestimonial, 
    updateTestimonial, 
    deleteTestimonial,
    addStat,
    updateStat,
    deleteStat,
    addFeature,
    updateFeature,
    deleteFeature,
    addIntegration,
    updateIntegration,
    deleteIntegration
  } = useCMS();
  
  const { getActivePlans } = usePricing();
  const pricingPlans = getActivePlans();

  const [activeSection, setActiveSection] = useState('hero');
  const [editingItem, setEditingItem] = useState<any>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [addModalType, setAddModalType] = useState('');
  const [previewMode, setPreviewMode] = useState('desktop');

  const sections = [
    { id: 'hero', name: 'Hero Section', icon: Layout },
    { id: 'stats', name: 'Statistics', icon: BarChart3 },
    { id: 'features', name: 'Features', icon: Star },
    { id: 'integrations', name: 'Integrations', icon: Globe },
    { id: 'pricing', name: 'Pricing', icon: Users },
    { id: 'testimonials', name: 'Testimonials', icon: MessageSquare },
    { id: 'cta', name: 'Call to Action', icon: Target }
  ];

  const iconOptions = [
    'Mail', 'Bot', 'Users', 'Workflow', 'BarChart3', 'Globe', 'MessageSquare', 
    'Target', 'Shield', 'Smartphone', 'TrendingUp', 'Clock', 'Filter', 'Code', 
    'Database', 'ShoppingBag', 'Package', 'Building', 'CreditCard', 'Crown', 
    'Gift', 'Zap', 'Star', 'CheckCircle'
  ];

  const colorOptions = [
    'blue', 'green', 'purple', 'orange', 'red', 'indigo', 'pink', 'yellow', 'gray'
  ];

  const handleSave = () => {
    console.log('Homepage content saved:', homepageContent);
    alert('Homepage content saved successfully!');
  };

  const handleAddItem = (type: string) => {
    setAddModalType(type);
    setShowAddModal(true);
  };

  const handleEditItem = (item: any, type: string) => {
    setEditingItem({ ...item, type });
  };

  const handleDeleteItem = (id: string, type: string) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      switch (type) {
        case 'testimonial':
          deleteTestimonial(id);
          break;
        case 'stat':
          deleteStat(id);
          break;
        case 'feature':
          deleteFeature(id);
          break;
        case 'integration':
          deleteIntegration(id);
          break;
      }
    }
  };

  const moveItem = (id: string, type: string, direction: 'up' | 'down') => {
    const items = homepageContent[type as keyof typeof homepageContent] as any[];
    const currentIndex = items.findIndex((item: any) => item.id === id);
    
    if (currentIndex === -1) return;
    
    const newIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    if (newIndex < 0 || newIndex >= items.length) return;

    const newItems = [...items];
    [newItems[currentIndex], newItems[newIndex]] = [newItems[newIndex], newItems[currentIndex]];
    
    updateHomepageContent(type as keyof typeof homepageContent, newItems);
  };

  const renderHeroEditor = () => (
    <div className="space-y-6">
      <div className="bg-blue-50 rounded-lg p-4 mb-6">
        <h3 className="text-lg font-semibold text-blue-900 mb-2">Hero Section Editor</h3>
        <p className="text-blue-800 text-sm">
          Edit the main hero section that appears at the top of your homepage.
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Main Title</label>
        <textarea
          value={homepageContent.hero.title}
          onChange={(e) => updateHomepageContent('hero', { 
            ...homepageContent.hero, 
            title: e.target.value 
          })}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          rows={3}
          placeholder="Main headline (HTML allowed)"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Subtitle</label>
        <input
          type="text"
          value={homepageContent.hero.subtitle}
          onChange={(e) => updateHomepageContent('hero', { 
            ...homepageContent.hero, 
            subtitle: e.target.value 
          })}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Hero subtitle"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
        <textarea
          value={homepageContent.hero.description}
          onChange={(e) => updateHomepageContent('hero', { 
            ...homepageContent.hero, 
            description: e.target.value 
          })}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          rows={3}
          placeholder="Hero description"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Primary Button Text</label>
          <input
            type="text"
            value={homepageContent.hero.primaryButtonText}
            onChange={(e) => updateHomepageContent('hero', { 
              ...homepageContent.hero, 
              primaryButtonText: e.target.value 
            })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Primary Button URL</label>
          <input
            type="text"
            value={homepageContent.hero.primaryButtonUrl}
            onChange={(e) => updateHomepageContent('hero', { 
              ...homepageContent.hero, 
              primaryButtonUrl: e.target.value 
            })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Secondary Button Text</label>
          <input
            type="text"
            value={homepageContent.hero.secondaryButtonText}
            onChange={(e) => updateHomepageContent('hero', { 
              ...homepageContent.hero, 
              secondaryButtonText: e.target.value 
            })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Secondary Button URL</label>
          <input
            type="text"
            value={homepageContent.hero.secondaryButtonUrl}
            onChange={(e) => updateHomepageContent('hero', { 
              ...homepageContent.hero, 
              secondaryButtonUrl: e.target.value 
            })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Background Gradient</label>
        <input
          type="text"
          value={homepageContent.hero.backgroundGradient}
          onChange={(e) => updateHomepageContent('hero', { 
            ...homepageContent.hero, 
            backgroundGradient: e.target.value 
          })}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
        />
      </div>

      <div className="bg-green-50 rounded-lg p-4">
        <h4 className="text-sm font-medium text-green-900 mb-2">Preview Changes</h4>
        <p className="text-sm text-green-800 mb-3">
          Changes will appear immediately on your homepage. Click the button below to view the live homepage.
        </p>
        <button
          onClick={() => window.open('/', '_blank')}
          className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
        >
          <Eye className="h-4 w-4 mr-2" />
          View Live Homepage
        </button>
      </div>
    </div>
  );

  const renderStatsEditor = () => (
    <div className="space-y-6">
      <div className="bg-blue-50 rounded-lg p-4 mb-6">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-lg font-semibold text-blue-900 mb-2">Statistics Section</h3>
            <p className="text-blue-800 text-sm">
              Manage the statistics that appear in your hero section.
            </p>
          </div>
          <button
            onClick={() => handleAddItem('stat')}
            className="flex items-center px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Stat
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {homepageContent.stats.map((stat, index) => (
          <div key={stat.id} className="border border-gray-200 rounded-lg p-4 bg-white">
            <div className="flex items-center justify-between mb-3">
              <span className="font-medium text-gray-900">Stat {index + 1}</span>
              <div className="flex space-x-1">
                <button
                  onClick={() => moveItem(stat.id, 'stats', 'up')}
                  disabled={index === 0}
                  className="text-gray-600 hover:text-gray-900 disabled:opacity-50 p-1 rounded hover:bg-gray-100"
                  title="Move Up"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button
                  onClick={() => moveItem(stat.id, 'stats', 'down')}
                  disabled={index === homepageContent.stats.length - 1}
                  className="text-gray-600 hover:text-gray-900 disabled:opacity-50 p-1 rounded hover:bg-gray-100"
                  title="Move Down"
                >
                  <ArrowDown className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDeleteItem(stat.id, 'stat')}
                  className="text-red-600 hover:text-red-900 p-1 rounded hover:bg-red-100"
                  title="Delete"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="space-y-2">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Number</label>
                <input
                  type="text"
                  value={stat.number}
                  onChange={(e) => updateStat(stat.id, { number: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="50K+"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Label</label>
                <input
                  type="text"
                  value={stat.label}
                  onChange={(e) => updateStat(stat.id, { label: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Active Users"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderFeaturesEditor = () => (
    <div className="space-y-6">
      <div className="bg-purple-50 rounded-lg p-4 mb-6">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-lg font-semibold text-purple-900 mb-2">Features Section</h3>
            <p className="text-purple-800 text-sm">
              Manage the key features displayed on your homepage.
            </p>
          </div>
          <button
            onClick={() => handleAddItem('feature')}
            className="flex items-center px-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Feature
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {homepageContent.features.map((feature, index) => (
          <div key={feature.id} className="border border-gray-200 rounded-lg p-4 bg-white">
            <div className="flex items-center justify-between mb-3">
              <span className="font-medium text-gray-900">{feature.title}</span>
              <div className="flex space-x-1">
                <button
                  onClick={() => moveItem(feature.id, 'features', 'up')}
                  disabled={index === 0}
                  className="text-gray-600 hover:text-gray-900 disabled:opacity-50 p-1 rounded hover:bg-gray-100"
                  title="Move Up"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button
                  onClick={() => moveItem(feature.id, 'features', 'down')}
                  disabled={index === homepageContent.features.length - 1}
                  className="text-gray-600 hover:text-gray-900 disabled:opacity-50 p-1 rounded hover:bg-gray-100"
                  title="Move Down"
                >
                  <ArrowDown className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDeleteItem(feature.id, 'feature')}
                  className="text-red-600 hover:text-red-900 p-1 rounded hover:bg-red-100"
                  title="Delete"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Title</label>
                <input
                  type="text"
                  value={feature.title}
                  onChange={(e) => updateFeature(feature.id, { title: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Feature title"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Icon</label>
                <select
                  value={feature.icon}
                  onChange={(e) => updateFeature(feature.id, { icon: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  {iconOptions.map(icon => (
                    <option key={icon} value={icon}>{icon}</option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  value={feature.description}
                  onChange={(e) => updateFeature(feature.id, { description: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  rows={2}
                  placeholder="Feature description"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Color</label>
                <select
                  value={feature.color}
                  onChange={(e) => updateFeature(feature.id, { color: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  {colorOptions.map(color => (
                    <option key={color} value={color}>{color}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderTestimonialsEditor = () => (
    <div className="space-y-6">
      <div className="bg-yellow-50 rounded-lg p-4 mb-6">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-lg font-semibold text-yellow-900 mb-2">Testimonials/Reviews Section</h3>
            <p className="text-yellow-800 text-sm">
              Manage customer testimonials and reviews displayed on your homepage.
            </p>
          </div>
          <button
            onClick={() => handleAddItem('testimonial')}
            className="flex items-center px-3 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Review
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {homepageContent.testimonials.map((testimonial, index) => (
          <div key={testimonial.id} className="border border-gray-200 rounded-lg p-4 bg-white">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <span className="font-medium text-gray-900">{testimonial.name}</span>
                <div className="flex items-center space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>
              <div className="flex space-x-1">
                <button
                  onClick={() => moveItem(testimonial.id, 'testimonials', 'up')}
                  disabled={index === 0}
                  className="text-gray-600 hover:text-gray-900 disabled:opacity-50 p-1 rounded hover:bg-gray-100"
                  title="Move Up"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button
                  onClick={() => moveItem(testimonial.id, 'testimonials', 'down')}
                  disabled={index === homepageContent.testimonials.length - 1}
                  className="text-gray-600 hover:text-gray-900 disabled:opacity-50 p-1 rounded hover:bg-gray-100"
                  title="Move Down"
                >
                  <ArrowDown className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDeleteItem(testimonial.id, 'testimonial')}
                  className="text-red-600 hover:text-red-900 p-1 rounded hover:bg-red-100"
                  title="Delete"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Name</label>
                <input
                  type="text"
                  value={testimonial.name}
                  onChange={(e) => updateTestimonial(testimonial.id, { name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Customer name"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Role</label>
                <input
                  type="text"
                  value={testimonial.role}
                  onChange={(e) => updateTestimonial(testimonial.id, { role: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Job title"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Company</label>
                <input
                  type="text"
                  value={testimonial.company}
                  onChange={(e) => updateTestimonial(testimonial.id, { company: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Company name"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Profile Image URL</label>
                <input
                  type="url"
                  value={testimonial.image}
                  onChange={(e) => updateTestimonial(testimonial.id, { image: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="https://example.com/image.jpg"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-gray-700 mb-1">Testimonial Quote</label>
                <textarea
                  value={testimonial.quote}
                  onChange={(e) => updateTestimonial(testimonial.id, { quote: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  rows={3}
                  placeholder="Customer testimonial quote"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Rating</label>
                <select
                  value={testimonial.rating}
                  onChange={(e) => updateTestimonial(testimonial.id, { rating: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value={5}>5 Stars</option>
                  <option value={4}>4 Stars</option>
                  <option value={3}>3 Stars</option>
                  <option value={2}>2 Stars</option>
                  <option value={1}>1 Star</option>
                </select>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderIntegrationsEditor = () => (
    <div className="space-y-6">
      <div className="bg-green-50 rounded-lg p-4 mb-6">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-lg font-semibold text-green-900 mb-2">Integrations Section</h3>
            <p className="text-green-800 text-sm">
              Manage the integrations displayed on your homepage.
            </p>
          </div>
          <button
            onClick={() => handleAddItem('integration')}
            className="flex items-center px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Integration
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {homepageContent.integrations.map((integration, index) => (
          <div key={integration.id} className="border border-gray-200 rounded-lg p-4 bg-white">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <span className="text-lg">{integration.icon}</span>
                <span className="font-medium text-gray-900">{integration.name}</span>
              </div>
              <div className="flex space-x-1">
                <button
                  onClick={() => moveItem(integration.id, 'integrations', 'up')}
                  disabled={index === 0}
                  className="text-gray-600 hover:text-gray-900 disabled:opacity-50 p-1 rounded hover:bg-gray-100"
                  title="Move Up"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button
                  onClick={() => moveItem(integration.id, 'integrations', 'down')}
                  disabled={index === homepageContent.integrations.length - 1}
                  className="text-gray-600 hover:text-gray-900 disabled:opacity-50 p-1 rounded hover:bg-gray-100"
                  title="Move Down"
                >
                  <ArrowDown className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDeleteItem(integration.id, 'integration')}
                  className="text-red-600 hover:text-red-900 p-1 rounded hover:bg-red-100"
                  title="Delete"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Name</label>
                <input
                  type="text"
                  value={integration.name}
                  onChange={(e) => updateIntegration(integration.id, { name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Integration name"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Icon (Emoji)</label>
                <input
                  type="text"
                  value={integration.icon}
                  onChange={(e) => updateIntegration(integration.id, { icon: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="🛍️"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-gray-700 mb-1">Category</label>
                <select
                  value={integration.category}
                  onChange={(e) => updateIntegration(integration.id, { category: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="E-commerce">E-commerce</option>
                  <option value="Analytics">Analytics</option>
                  <option value="Communication">Communication</option>
                  <option value="CRM">CRM</option>
                  <option value="Email">Email</option>
                  <option value="AI">AI</option>
                  <option value="Payments">Payments</option>
                </select>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderCTAEditor = () => (
    <div className="space-y-6">
      <div className="bg-orange-50 rounded-lg p-4 mb-6">
        <h3 className="text-lg font-semibold text-orange-900 mb-2">Call to Action Section</h3>
        <p className="text-orange-800 text-sm">
          Edit the final call-to-action section at the bottom of your homepage.
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">CTA Title</label>
        <input
          type="text"
          value={homepageContent.cta.title}
          onChange={(e) => updateHomepageContent('cta', { 
            ...homepageContent.cta, 
            title: e.target.value 
          })}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="CTA section title"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">CTA Description</label>
        <textarea
          value={homepageContent.cta.description}
          onChange={(e) => updateHomepageContent('cta', { 
            ...homepageContent.cta, 
            description: e.target.value 
          })}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          rows={3}
          placeholder="CTA description"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Primary Button Text</label>
          <input
            type="text"
            value={homepageContent.cta.primaryButtonText}
            onChange={(e) => updateHomepageContent('cta', { 
              ...homepageContent.cta, 
              primaryButtonText: e.target.value 
            })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Primary Button URL</label>
          <input
            type="text"
            value={homepageContent.cta.primaryButtonUrl}
            onChange={(e) => updateHomepageContent('cta', { 
              ...homepageContent.cta, 
              primaryButtonUrl: e.target.value 
            })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Secondary Button Text</label>
          <input
            type="text"
            value={homepageContent.cta.secondaryButtonText}
            onChange={(e) => updateHomepageContent('cta', { 
              ...homepageContent.cta, 
              secondaryButtonText: e.target.value 
            })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Secondary Button URL</label>
          <input
            type="text"
            value={homepageContent.cta.secondaryButtonUrl}
            onChange={(e) => updateHomepageContent('cta', { 
              ...homepageContent.cta, 
              secondaryButtonUrl: e.target.value 
            })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>
    </div>
  );

  const renderPricingEditor = () => (
    <div className="space-y-6">
      <div className="bg-blue-50 rounded-lg p-4">
        <h3 className="text-lg font-semibold text-blue-900 mb-2">Pricing Section</h3>
        <p className="text-blue-800 text-sm mb-4">
          Pricing plans are managed in the Pricing section. The homepage automatically displays active plans.
        </p>
        <div className="flex items-center justify-between">
          <span className="text-sm text-blue-700">
            Currently showing {pricingPlans.length} active plans
          </span>
          <button
            onClick={() => window.open('/admin/pricing', '_blank')}
            className="flex items-center px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"
          >
            <Settings className="h-4 w-4 mr-2" />
            Manage Pricing Plans
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {pricingPlans.map((plan) => (
          <div key={plan.id} className="border border-gray-200 rounded-lg p-4 bg-white">
            <div className="flex items-center space-x-2 mb-2">
              <div className={`h-8 w-8 rounded-lg flex items-center justify-center bg-${plan.color}-100`}>
                <span className="text-sm">💎</span>
              </div>
              <div>
                <h4 className="font-medium text-gray-900">{plan.name}</h4>
                <p className="text-sm text-gray-500">${plan.price.monthly}/month</p>
              </div>
            </div>
            <p className="text-xs text-gray-600 mb-2">{plan.description}</p>
            <div className="flex items-center justify-between">
              <span className={`px-2 py-1 text-xs rounded-full ${
                plan.enabled ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
              }`}>
                {plan.enabled ? 'Active' : 'Disabled'}
              </span>
              {plan.popular && (
                <span className="px-2 py-1 text-xs bg-purple-100 text-purple-800 rounded-full">
                  Popular
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderActiveEditor = () => {
    switch (activeSection) {
      case 'hero':
        return renderHeroEditor();
      case 'stats':
        return renderStatsEditor();
      case 'features':
        return renderFeaturesEditor();
      case 'integrations':
        return renderIntegrationsEditor();
      case 'pricing':
        return renderPricingEditor();
      case 'testimonials':
        return renderTestimonialsEditor();
      case 'cta':
        return renderCTAEditor();
      default:
        return null;
    }
  };

  return (
    <div className="h-screen flex bg-gray-50">
      {/* Left Sidebar - Section Navigation */}
      <div className="w-80 bg-white border-r border-gray-200 overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Homepage Editor</h2>
            <button
              onClick={handleSave}
              className="flex items-center px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              <Save className="h-4 w-4 mr-2" />
              Save
            </button>
          </div>

          <div className="space-y-2">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${
                  activeSection === section.id
                    ? 'bg-blue-100 text-blue-700 border border-blue-200'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                <section.icon className="h-5 w-5 mr-3" />
                {section.name}
              </button>
            ))}
          </div>

          {/* Preview Controls */}
          <div className="mt-8 p-4 bg-gray-50 rounded-lg">
            <h3 className="text-sm font-medium text-gray-900 mb-3">Preview & Actions</h3>
            <div className="space-y-2">
              <button
                onClick={() => window.open('/', '_blank')}
                className="w-full flex items-center justify-center px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                <Eye className="h-4 w-4 mr-2" />
                View Live Homepage
              </button>
              <button
                onClick={handleSave}
                className="w-full flex items-center justify-center px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                <Save className="h-4 w-4 mr-2" />
                Save All Changes
              </button>
            </div>
          </div>

          {/* Preview Mode Selector */}
          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <h3 className="text-sm font-medium text-gray-900 mb-3">Preview Mode</h3>
            <div className="flex space-x-1">
              <button
                onClick={() => setPreviewMode('desktop')}
                className={`p-2 rounded ${previewMode === 'desktop' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-200'}`}
                title="Desktop Preview"
              >
                <Monitor className="h-4 w-4" />
              </button>
              <button
                onClick={() => setPreviewMode('tablet')}
                className={`p-2 rounded ${previewMode === 'tablet' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-200'}`}
                title="Tablet Preview"
              >
                <Tablet className="h-4 w-4" />
              </button>
              <button
                onClick={() => setPreviewMode('mobile')}
                className={`p-2 rounded ${previewMode === 'mobile' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-200'}`}
                title="Mobile Preview"
              >
                <Smartphone className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - Editor */}
      <div className="flex-1 flex flex-col">
        <div className="bg-white border-b border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-gray-900 capitalize">
              Edit {activeSection.replace(/([A-Z])/g, ' $1')} Section
            </h1>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => window.open('/', '_blank')}
                className="flex items-center px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                <Eye className="h-4 w-4 mr-2" />
                Preview Live
              </button>
              <button
                onClick={handleSave}
                className="flex items-center px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </button>
            </div>
          </div>
        </div>

        <div className="flex-1 p-6 overflow-y-auto">
          <div className="max-w-4xl mx-auto">
            {renderActiveEditor()}
          </div>
        </div>
      </div>

      {/* Add Item Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl max-w-md w-full mx-4">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Add New {addModalType}</h2>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6">
              {addModalType === 'stat' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Number</label>
                    <input
                      type="text"
                      placeholder="50K+"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      id="new-stat-number"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Label</label>
                    <input
                      type="text"
                      placeholder="Active Users"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      id="new-stat-label"
                    />
                  </div>
                </div>
              )}

              {addModalType === 'feature' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Feature Title</label>
                    <input
                      type="text"
                      placeholder="Feature title"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      id="new-feature-title"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                    <textarea
                      placeholder="Feature description"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      rows={3}
                      id="new-feature-description"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Icon</label>
                    <select
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      id="new-feature-icon"
                    >
                      {iconOptions.map(icon => (
                        <option key={icon} value={icon}>{icon}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Color</label>
                    <select
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      id="new-feature-color"
                    >
                      {colorOptions.map(color => (
                        <option key={color} value={color}>{color}</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {addModalType === 'testimonial' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Customer Name</label>
                    <input
                      type="text"
                      placeholder="John Smith"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      id="new-testimonial-name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Job Title</label>
                    <input
                      type="text"
                      placeholder="Marketing Director"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      id="new-testimonial-role"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Company Name</label>
                    <input
                      type="text"
                      placeholder="TechCorp Inc."
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      id="new-testimonial-company"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Profile Image URL</label>
                    <input
                      type="url"
                      placeholder="https://example.com/profile.jpg"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      id="new-testimonial-image"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Testimonial Quote</label>
                    <textarea
                      placeholder="This platform transformed our marketing strategy..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      rows={3}
                      id="new-testimonial-quote"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
                    <select
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      id="new-testimonial-rating"
                      defaultValue="5"
                    >
                      <option value={5}>5 Stars</option>
                      <option value={4}>4 Stars</option>
                      <option value={3}>3 Stars</option>
                      <option value={2}>2 Stars</option>
                      <option value={1}>1 Star</option>
                    </select>
                  </div>
                </div>
              )}

              {addModalType === 'integration' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Integration Name</label>
                    <input
                      type="text"
                      placeholder="Shopify"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      id="new-integration-name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Icon (Emoji)</label>
                    <input
                      type="text"
                      placeholder="🛍️"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      id="new-integration-icon"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                    <select
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      id="new-integration-category"
                    >
                      <option value="E-commerce">E-commerce</option>
                      <option value="Analytics">Analytics</option>
                      <option value="Communication">Communication</option>
                      <option value="CRM">CRM</option>
                      <option value="Email">Email</option>
                      <option value="AI">AI</option>
                      <option value="Payments">Payments</option>
                    </select>
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-end space-x-3 p-6 border-t border-gray-200">
              <button
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (addModalType === 'stat') {
                    const number = (document.getElementById('new-stat-number') as HTMLInputElement)?.value;
                    const label = (document.getElementById('new-stat-label') as HTMLInputElement)?.value;
                    if (number && label) {
                      addStat({ number, label });
                    }
                  } else if (addModalType === 'feature') {
                    const title = (document.getElementById('new-feature-title') as HTMLInputElement)?.value;
                    const description = (document.getElementById('new-feature-description') as HTMLTextAreaElement)?.value;
                    const icon = (document.getElementById('new-feature-icon') as HTMLSelectElement)?.value;
                    const color = (document.getElementById('new-feature-color') as HTMLSelectElement)?.value;
                    if (title && description) {
                      addFeature({ title, description, icon, color });
                    }
                  } else if (addModalType === 'testimonial') {
                    const name = (document.getElementById('new-testimonial-name') as HTMLInputElement)?.value;
                    const role = (document.getElementById('new-testimonial-role') as HTMLInputElement)?.value;
                    const company = (document.getElementById('new-testimonial-company') as HTMLInputElement)?.value;
                    const image = (document.getElementById('new-testimonial-image') as HTMLInputElement)?.value;
                    const quote = (document.getElementById('new-testimonial-quote') as HTMLTextAreaElement)?.value;
                    const rating = parseInt((document.getElementById('new-testimonial-rating') as HTMLSelectElement)?.value);
                    if (name && role && company && quote) {
                      addTestimonial({ name, role, company, image, quote, rating });
                    }
                  } else if (addModalType === 'integration') {
                    const name = (document.getElementById('new-integration-name') as HTMLInputElement)?.value;
                    const icon = (document.getElementById('new-integration-icon') as HTMLInputElement)?.value;
                    const category = (document.getElementById('new-integration-category') as HTMLSelectElement)?.value;
                    if (name && icon && category) {
                      addIntegration({ name, icon, category });
                    }
                  }
                  
                  setShowAddModal(false);
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                <Plus className="h-4 w-4 mr-2 inline" />
                Add {addModalType}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomepageEditor;