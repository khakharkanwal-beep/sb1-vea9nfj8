import React, { useState, useRef, useCallback } from 'react';
import { Plus, Save, Eye, Smartphone, Monitor, Tablet, Undo, Redo, ZoomIn, ZoomOut, RotateCcw, Layers, Settings, Trash2, Copy, Move, Edit, Type, Image, Layout, Grid, Columns, Space, Navigation, Menu, Drum as Breadcrumb, Search, Mail, Phone, MapPin, Star, Users, Award, Quote, Play, Calendar, Clock, Tag, ChevronDown, ChevronUp, Lock, Unlock, EyeOff, MousePointer, Palette, AlignLeft, AlignCenter, AlignRight, Bold, Italic, Underline, Link, List, Code, Upload, Download, X, Check, ArrowLeft, ArrowRight, ArrowUp, ArrowDown, MoreHorizontal, Zap, Target, Heart, Globe, Shield, Package, CreditCard, BarChart3, TrendingUp, PieChart, Activity, FileText, Video, Music, Mic, Camera, Folder, Archive, Database, Server, Cloud, Wifi, Bluetooth, Battery, Signal, Volume, Headphones, Speaker, Radio, Tv, Monitor as MonitorIcon, Printer, Scan as Scanner, Keyboard, Mouse, Gamepad2, Joystick, Cpu, HardDrive, MemoryStick as Memory, Usb, Feather as Ethernet, Router, Code as Modem, Antenna, Satellite, Radar } from 'lucide-react';

interface PageBlock {
  id: string;
  type: string;
  content: any;
  styles: any;
  position: number;
  parentId?: string;
  children?: string[];
  locked?: boolean;
  hidden?: boolean;
  animation?: {
    type: string;
    duration: number;
    delay: number;
  };
}

interface PageBuilderProps {
  pageId?: string;
  initialBlocks?: PageBlock[];
  onSave: (blocks: PageBlock[], pageData: any) => void;
  onClose: () => void;
}

const PageBuilder: React.FC<PageBuilderProps> = ({ pageId, initialBlocks = [], onSave, onClose }) => {
  const [blocks, setBlocks] = useState<PageBlock[]>(initialBlocks);
  const [selectedBlock, setSelectedBlock] = useState<string | null>(null);
  const [previewMode, setPreviewMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [showElementPanel, setShowElementPanel] = useState(true);
  const [showStylePanel, setShowStylePanel] = useState(true);
  const [showLayersPanel, setShowLayersPanel] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [history, setHistory] = useState<PageBlock[][]>([initialBlocks]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [draggedElement, setDraggedElement] = useState<any>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dropZone, setDropZone] = useState<string | null>(null);

  const canvasRef = useRef<HTMLDivElement>(null);

  // Enhanced block types with Elementor-style categories
  const blockTypes = [
    {
      category: 'Basic',
      icon: Layout,
      blocks: [
        { type: 'heading', label: 'Heading', icon: Type, description: 'Add a heading' },
        { type: 'text', label: 'Text Editor', icon: Type, description: 'Rich text content' },
        { type: 'image', label: 'Image', icon: Image, description: 'Add images' },
        { type: 'video', label: 'Video', icon: Video, description: 'Embed videos' },
        { type: 'button', label: 'Button', icon: MousePointer, description: 'Call-to-action button' },
        { type: 'spacer', label: 'Spacer', icon: Space, description: 'Add spacing' },
        { type: 'divider', label: 'Divider', icon: Move, description: 'Visual separator' },
        { type: 'icon', label: 'Icon', icon: Star, description: 'Add icons' }
      ]
    },
    {
      category: 'Layout',
      icon: Grid,
      blocks: [
        { type: 'section', label: 'Section', icon: Layout, description: 'Container section' },
        { type: 'container', label: 'Container', icon: Layout, description: 'Content wrapper' },
        { type: 'columns', label: 'Columns', icon: Columns, description: '2-6 column layouts' },
        { type: 'grid', label: 'Grid', icon: Grid, description: 'CSS Grid layout' },
        { type: 'flexbox', label: 'Flexbox', icon: Layout, description: 'Flexible layouts' },
        { type: 'tabs', label: 'Tabs', icon: Folder, description: 'Tabbed content' },
        { type: 'accordion', label: 'Accordion', icon: ChevronDown, description: 'Collapsible content' }
      ]
    },
    {
      category: 'Navigation',
      icon: Navigation,
      blocks: [
        { type: 'navbar', label: 'Navigation Bar', icon: Menu, description: 'Main navigation' },
        { type: 'menu', label: 'Menu', icon: Menu, description: 'Custom menu' },
        { type: 'breadcrumb', label: 'Breadcrumb', icon: ArrowRight, description: 'Navigation breadcrumb' },
        { type: 'sitemap', label: 'Sitemap', icon: Globe, description: 'Site structure' },
        { type: 'pagination', label: 'Pagination', icon: MoreHorizontal, description: 'Page navigation' }
      ]
    },
    {
      category: 'Content',
      icon: FileText,
      blocks: [
        { type: 'gallery', label: 'Image Gallery', icon: Image, description: 'Image gallery' },
        { type: 'slider', label: 'Image Slider', icon: ArrowLeft, description: 'Image carousel' },
        { type: 'testimonial', label: 'Testimonial', icon: Quote, description: 'Customer testimonial' },
        { type: 'team', label: 'Team Member', icon: Users, description: 'Team member card' },
        { type: 'pricing', label: 'Pricing Table', icon: CreditCard, description: 'Pricing plans' },
        { type: 'stats', label: 'Statistics', icon: BarChart3, description: 'Number counters' },
        { type: 'timeline', label: 'Timeline', icon: Clock, description: 'Event timeline' },
        { type: 'faq', label: 'FAQ', icon: ChevronDown, description: 'FAQ section' }
      ]
    },
    {
      category: 'Forms',
      icon: Mail,
      blocks: [
        { type: 'contact-form', label: 'Contact Form', icon: Mail, description: 'Contact form' },
        { type: 'newsletter', label: 'Newsletter', icon: Mail, description: 'Email signup' },
        { type: 'search-form', label: 'Search Form', icon: Search, description: 'Search functionality' },
        { type: 'login-form', label: 'Login Form', icon: Lock, description: 'User login' },
        { type: 'registration', label: 'Registration', icon: Users, description: 'User signup' }
      ]
    },
    {
      category: 'Business',
      icon: Package,
      blocks: [
        { type: 'hero', label: 'Hero Section', icon: Star, description: 'Hero banner' },
        { type: 'cta', label: 'Call to Action', icon: Target, description: 'CTA section' },
        { type: 'features', label: 'Features Grid', icon: Grid, description: 'Feature showcase' },
        { type: 'services', label: 'Services', icon: Package, description: 'Service listings' },
        { type: 'portfolio', label: 'Portfolio', icon: Image, description: 'Work showcase' },
        { type: 'blog', label: 'Blog Posts', icon: FileText, description: 'Blog content' }
      ]
    },
    {
      category: 'Advanced',
      icon: Code,
      blocks: [
        { type: 'html', label: 'HTML', icon: Code, description: 'Custom HTML' },
        { type: 'shortcode', label: 'Shortcode', icon: Code, description: 'Custom shortcode' },
        { type: 'widget', label: 'Widget Area', icon: Package, description: 'Widget container' },
        { type: 'embed', label: 'Embed', icon: Code, description: 'Embed code' },
        { type: 'map', label: 'Google Maps', icon: MapPin, description: 'Interactive map' },
        { type: 'social', label: 'Social Media', icon: Heart, description: 'Social links' }
      ]
    }
  ];

  const addBlock = (blockType: any, position?: number, parentId?: string) => {
    const newBlock: PageBlock = {
      id: `block-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      type: blockType.type,
      content: getDefaultBlockContent(blockType.type),
      styles: getDefaultBlockStyles(blockType.type),
      position: position !== undefined ? position : blocks.length,
      parentId,
      children: blockType.type === 'columns' ? [] : undefined,
      locked: false,
      hidden: false,
      animation: {
        type: 'none',
        duration: 300,
        delay: 0
      }
    };

    const newBlocks = [...blocks];
    if (position !== undefined) {
      newBlocks.splice(position, 0, newBlock);
    } else {
      newBlocks.push(newBlock);
    }
    
    setBlocks(newBlocks);
    setSelectedBlock(newBlock.id);
    addToHistory(newBlocks);
  };

  const getDefaultBlockContent = (type: string) => {
    switch (type) {
      case 'navbar':
        return {
          brand: 'RetentionPro',
          logo: '',
          menuItems: [
            { label: 'Home', url: '/', active: true },
            { label: 'Features', url: '#features' },
            { label: 'Pricing', url: '#pricing' },
            { label: 'Contact', url: '/contact' }
          ],
          ctaButton: { text: 'Get Started', url: '/register' },
          sticky: true,
          transparent: false
        };
      case 'menu':
        return {
          items: [
            { label: 'Home', url: '/' },
            { label: 'About', url: '/about' },
            { label: 'Services', url: '/services' },
            { label: 'Contact', url: '/contact' }
          ],
          orientation: 'horizontal',
          style: 'default'
        };
      case 'hero':
        return {
          title: 'Transform Your Business Today',
          subtitle: 'The ultimate solution for growth and success',
          description: 'Discover how our platform can help you achieve your goals with powerful tools and expert support.',
          buttonText: 'Get Started Free',
          buttonUrl: '/register',
          secondaryButtonText: 'Learn More',
          secondaryButtonUrl: '#features',
          backgroundType: 'gradient',
          backgroundImage: '',
          backgroundGradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          overlay: true,
          overlayOpacity: 0.5,
          textAlign: 'center',
          height: 'large'
        };
      case 'section':
        return {
          tag: 'section',
          fullWidth: false,
          containerWidth: 'container'
        };
      case 'container':
        return {
          width: 'container',
          maxWidth: '1200px'
        };
      case 'columns':
        return {
          columnCount: 2,
          gap: '20px',
          columns: [
            { id: 'col-1', width: '50%', content: [] },
            { id: 'col-2', width: '50%', content: [] }
          ],
          responsive: {
            tablet: { columnCount: 2 },
            mobile: { columnCount: 1 }
          }
        };
      case 'grid':
        return {
          columns: 3,
          rows: 'auto',
          gap: '20px',
          items: [],
          responsive: {
            tablet: { columns: 2 },
            mobile: { columns: 1 }
          }
        };
      case 'spacer':
        return {
          height: '50px',
          responsive: {
            tablet: { height: '40px' },
            mobile: { height: '30px' }
          }
        };
      case 'heading':
        return {
          text: 'Your Heading Here',
          tag: 'h2',
          link: ''
        };
      case 'text':
        return {
          content: '<p>Add your text content here. You can format it with <strong>bold</strong>, <em>italic</em>, and other styling options.</p>',
          dropCap: false
        };
      case 'image':
        return {
          src: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
          alt: 'Sample image',
          caption: '',
          link: '',
          lightbox: false,
          lazy: true
        };
      case 'button':
        return {
          text: 'Click Here',
          url: '#',
          style: 'primary',
          size: 'medium',
          icon: '',
          iconPosition: 'left',
          fullWidth: false
        };
      case 'gallery':
        return {
          images: [
            { src: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400&h=300', alt: 'Gallery image 1' },
            { src: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400&h=300', alt: 'Gallery image 2' },
            { src: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=400&h=300', alt: 'Gallery image 3' }
          ],
          columns: 3,
          gap: '10px',
          lightbox: true
        };
      case 'contact-form':
        return {
          title: 'Contact Us',
          fields: [
            { type: 'text', name: 'name', label: 'Name', required: true, width: '50%' },
            { type: 'email', name: 'email', label: 'Email', required: true, width: '50%' },
            { type: 'text', name: 'subject', label: 'Subject', required: false, width: '100%' },
            { type: 'textarea', name: 'message', label: 'Message', required: true, width: '100%' }
          ],
          submitText: 'Send Message',
          successMessage: 'Thank you! Your message has been sent.',
          emailTo: 'contact@retentionpro.com'
        };
      case 'pricing':
        return {
          title: 'Choose Your Plan',
          subtitle: 'Select the perfect plan for your needs',
          plans: [
            {
              name: 'Starter',
              price: '$29',
              period: '/month',
              features: ['Feature 1', 'Feature 2', 'Feature 3'],
              buttonText: 'Get Started',
              buttonUrl: '/register',
              popular: false
            },
            {
              name: 'Professional',
              price: '$99',
              period: '/month',
              features: ['Everything in Starter', 'Feature 4', 'Feature 5'],
              buttonText: 'Get Started',
              buttonUrl: '/register',
              popular: true
            }
          ],
          billingToggle: true
        };
      case 'testimonial':
        return {
          quote: 'This product has transformed our business. Highly recommended!',
          author: 'John Smith',
          position: 'CEO',
          company: 'TechCorp',
          avatar: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150',
          rating: 5,
          style: 'card'
        };
      case 'team':
        return {
          name: 'John Doe',
          position: 'CEO & Founder',
          bio: 'John has over 10 years of experience in the industry.',
          avatar: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=300&h=300',
          social: [
            { platform: 'linkedin', url: '#' },
            { platform: 'twitter', url: '#' }
          ]
        };
      case 'stats':
        return {
          stats: [
            { number: '10K+', label: 'Happy Customers', icon: Users },
            { number: '99%', label: 'Satisfaction Rate', icon: Star },
            { number: '24/7', label: 'Support', icon: Clock },
            { number: '50+', label: 'Countries', icon: Globe }
          ],
          layout: 'horizontal',
          animated: true
        };
      case 'features':
        return {
          title: 'Amazing Features',
          subtitle: 'Everything you need to succeed',
          features: [
            {
              title: 'Feature One',
              description: 'Description of the first feature',
              icon: 'Zap',
              color: 'blue'
            },
            {
              title: 'Feature Two',
              description: 'Description of the second feature',
              icon: 'Shield',
              color: 'green'
            },
            {
              title: 'Feature Three',
              description: 'Description of the third feature',
              icon: 'Target',
              color: 'purple'
            }
          ],
          layout: 'grid',
          columns: 3
        };
      case 'cta':
        return {
          title: 'Ready to Get Started?',
          subtitle: 'Join thousands of satisfied customers today',
          buttonText: 'Start Free Trial',
          buttonUrl: '/register',
          secondaryButtonText: 'Learn More',
          secondaryButtonUrl: '#features',
          backgroundType: 'gradient',
          backgroundGradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
        };
      default:
        return {};
    }
  };

  const getDefaultBlockStyles = (type: string) => {
    const baseStyles = {
      margin: '0',
      padding: '20px',
      backgroundColor: 'transparent',
      borderRadius: '0px',
      border: 'none',
      boxShadow: 'none'
    };

    switch (type) {
      case 'navbar':
        return {
          ...baseStyles,
          padding: '15px 0',
          backgroundColor: '#ffffff',
          borderBottom: '1px solid #e5e7eb',
          position: 'sticky',
          top: '0',
          zIndex: '50'
        };
      case 'hero':
        return {
          ...baseStyles,
          padding: '100px 20px',
          textAlign: 'center',
          color: '#ffffff',
          minHeight: '500px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        };
      case 'section':
        return {
          ...baseStyles,
          padding: '60px 0',
          width: '100%'
        };
      case 'container':
        return {
          ...baseStyles,
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 20px'
        };
      case 'columns':
        return {
          ...baseStyles,
          display: 'flex',
          gap: '20px',
          flexWrap: 'wrap'
        };
      case 'spacer':
        return {
          ...baseStyles,
          padding: '0',
          height: '50px',
          width: '100%'
        };
      case 'heading':
        return {
          ...baseStyles,
          fontSize: '32px',
          fontWeight: 'bold',
          color: '#1f2937',
          lineHeight: '1.2',
          marginBottom: '16px'
        };
      case 'text':
        return {
          ...baseStyles,
          fontSize: '16px',
          color: '#6b7280',
          lineHeight: '1.6'
        };
      case 'button':
        return {
          ...baseStyles,
          display: 'inline-block',
          backgroundColor: '#3b82f6',
          color: '#ffffff',
          padding: '12px 24px',
          borderRadius: '6px',
          textDecoration: 'none',
          fontWeight: '600',
          fontSize: '16px',
          border: 'none',
          cursor: 'pointer',
          transition: 'all 0.2s'
        };
      default:
        return baseStyles;
    }
  };

  const addToHistory = (newBlocks: PageBlock[]) => {
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push([...newBlocks]);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  };

  const undo = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      setBlocks([...history[historyIndex - 1]]);
    }
  };

  const redo = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
      setBlocks([...history[historyIndex + 1]]);
    }
  };

  const updateBlock = (blockId: string, updates: Partial<PageBlock>) => {
    const newBlocks = blocks.map(block => 
      block.id === blockId ? { ...block, ...updates } : block
    );
    setBlocks(newBlocks);
    addToHistory(newBlocks);
  };

  const deleteBlock = (blockId: string) => {
    const newBlocks = blocks.filter(block => block.id !== blockId);
    setBlocks(newBlocks);
    setSelectedBlock(null);
    addToHistory(newBlocks);
  };

  const duplicateBlock = (blockId: string) => {
    const blockToDuplicate = blocks.find(block => block.id === blockId);
    if (blockToDuplicate) {
      const newBlock = {
        ...blockToDuplicate,
        id: `block-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        position: blockToDuplicate.position + 1
      };
      const newBlocks = [...blocks];
      newBlocks.splice(newBlock.position, 0, newBlock);
      setBlocks(newBlocks);
      addToHistory(newBlocks);
    }
  };

  const moveBlock = (blockId: string, direction: 'up' | 'down') => {
    const blockIndex = blocks.findIndex(b => b.id === blockId);
    if (blockIndex === -1) return;

    const newIndex = direction === 'up' ? blockIndex - 1 : blockIndex + 1;
    if (newIndex < 0 || newIndex >= blocks.length) return;

    const newBlocks = [...blocks];
    [newBlocks[blockIndex], newBlocks[newIndex]] = [newBlocks[newIndex], newBlocks[blockIndex]];
    
    setBlocks(newBlocks);
    addToHistory(newBlocks);
  };

  const toggleBlockLock = (blockId: string) => {
    updateBlock(blockId, { locked: !blocks.find(b => b.id === blockId)?.locked });
  };

  const toggleBlockVisibility = (blockId: string) => {
    updateBlock(blockId, { hidden: !blocks.find(b => b.id === blockId)?.hidden });
  };

  const handleDragStart = (e: React.DragEvent, blockType: any) => {
    setDraggedElement(blockType);
    e.dataTransfer.effectAllowed = 'copy';
  };

  const handleDragOver = (e: React.DragEvent, blockId?: string) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
    setDropZone(blockId || 'canvas');
  };

  const handleDrop = (e: React.DragEvent, position?: number, parentId?: string) => {
    e.preventDefault();
    if (draggedElement) {
      addBlock(draggedElement, position, parentId);
      setDraggedElement(null);
      setDropZone(null);
    }
  };

  const renderBlock = (block: PageBlock) => {
    if (block.hidden && previewMode === 'desktop') return null;

    const isSelected = selectedBlock === block.id;
    const isDropZone = dropZone === block.id;

    return (
      <div
        key={block.id}
        className={`relative group transition-all duration-200 ${
          isSelected ? 'ring-2 ring-blue-500 ring-opacity-50' : ''
        } ${isDropZone ? 'ring-2 ring-green-500 ring-opacity-50' : ''} ${
          block.locked ? 'opacity-75' : ''
        }`}
        onClick={(e) => {
          e.stopPropagation();
          if (!block.locked) {
            setSelectedBlock(block.id);
          }
        }}
        onDragOver={(e) => handleDragOver(e, block.id)}
        onDrop={(e) => handleDrop(e, block.position + 1)}
        style={{
          ...block.styles,
          animation: block.animation?.type !== 'none' ? 
            `${block.animation?.type} ${block.animation?.duration}ms ease-out ${block.animation?.delay}ms` : 
            undefined
        }}
      >
        {/* Block Controls */}
        {isSelected && !block.locked && (
          <div className="absolute -top-10 left-0 flex items-center space-x-1 bg-blue-600 text-white px-3 py-1 rounded-t text-xs z-50">
            <span className="capitalize font-medium">{block.type}</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                moveBlock(block.id, 'up');
              }}
              className="hover:bg-blue-700 p-1 rounded"
              title="Move Up"
            >
              <ArrowUp className="h-3 w-3" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                moveBlock(block.id, 'down');
              }}
              className="hover:bg-blue-700 p-1 rounded"
              title="Move Down"
            >
              <ArrowDown className="h-3 w-3" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                duplicateBlock(block.id);
              }}
              className="hover:bg-blue-700 p-1 rounded"
              title="Duplicate"
            >
              <Copy className="h-3 w-3" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleBlockLock(block.id);
              }}
              className="hover:bg-blue-700 p-1 rounded"
              title="Lock/Unlock"
            >
              {block.locked ? <Unlock className="h-3 w-3" /> : <Lock className="h-3 w-3" />}
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleBlockVisibility(block.id);
              }}
              className="hover:bg-blue-700 p-1 rounded"
              title="Hide/Show"
            >
              {block.hidden ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                deleteBlock(block.id);
              }}
              className="hover:bg-red-600 p-1 rounded"
              title="Delete"
            >
              <Trash2 className="h-3 w-3" />
            </button>
          </div>
        )}

        {/* Lock Indicator */}
        {block.locked && (
          <div className="absolute top-2 right-2 bg-gray-900 bg-opacity-75 text-white p-1 rounded">
            <Lock className="h-3 w-3" />
          </div>
        )}

        {/* Block Content */}
        {renderBlockContent(block)}

        {/* Drop Zone Indicator */}
        {isDropZone && (
          <div className="absolute inset-0 border-2 border-dashed border-green-500 bg-green-50 bg-opacity-50 flex items-center justify-center">
            <span className="text-green-600 font-medium">Drop here</span>
          </div>
        )}
      </div>
    );
  };

  const renderBlockContent = (block: PageBlock) => {
    switch (block.type) {
      case 'navbar':
        return (
          <nav className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              {block.content.logo && (
                <img src={block.content.logo} alt="Logo" className="h-8 w-8" />
              )}
              <span className="text-xl font-bold">{block.content.brand}</span>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              {block.content.menuItems.map((item: any, index: number) => (
                <a
                  key={index}
                  href={item.url}
                  className={`text-sm font-medium transition-colors ${
                    item.active ? 'text-blue-600' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              {block.content.ctaButton && (
                <a
                  href={block.content.ctaButton.url}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                  {block.content.ctaButton.text}
                </a>
              )}
            </div>
            <button className="md:hidden">
              <Menu className="h-6 w-6" />
            </button>
          </nav>
        );

      case 'hero':
        return (
          <div 
            className="relative overflow-hidden"
            style={{
              background: block.content.backgroundType === 'image' && block.content.backgroundImage
                ? `url(${block.content.backgroundImage})`
                : block.content.backgroundGradient,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              minHeight: block.content.height === 'small' ? '300px' : 
                         block.content.height === 'medium' ? '400px' : '500px'
            }}
          >
            {block.content.overlay && (
              <div 
                className="absolute inset-0 bg-black"
                style={{ opacity: block.content.overlayOpacity }}
              />
            )}
            <div className="relative z-10 max-w-4xl mx-auto px-4 h-full flex items-center">
              <div className={`w-full ${block.content.textAlign === 'center' ? 'text-center' : 
                              block.content.textAlign === 'right' ? 'text-right' : 'text-left'}`}>
                <h1 className="text-5xl md:text-6xl font-bold mb-6">
                  {block.content.title}
                </h1>
                <p className="text-xl md:text-2xl mb-4 opacity-90">
                  {block.content.subtitle}
                </p>
                <p className="text-lg mb-8 opacity-80 max-w-2xl mx-auto">
                  {block.content.description}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href={block.content.buttonUrl}
                    className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors"
                  >
                    {block.content.buttonText}
                  </a>
                  {block.content.secondaryButtonText && (
                    <a
                      href={block.content.secondaryButtonUrl}
                      className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                    >
                      {block.content.secondaryButtonText}
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        );

      case 'section':
        return (
          <div className={block.content.fullWidth ? 'w-full' : 'max-w-7xl mx-auto px-4'}>
            {/* Section content will contain child blocks */}
            <div className="min-h-20 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
              <span className="text-gray-500">Drop content blocks here</span>
            </div>
          </div>
        );

      case 'columns':
        return (
          <div 
            className="grid gap-4"
            style={{
              gridTemplateColumns: `repeat(${block.content.columnCount}, 1fr)`,
              gap: block.content.gap
            }}
          >
            {Array.from({ length: block.content.columnCount }).map((_, index) => (
              <div
                key={index}
                className="min-h-32 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center"
                onDragOver={(e) => handleDragOver(e, `${block.id}-col-${index}`)}
                onDrop={(e) => handleDrop(e, undefined, `${block.id}-col-${index}`)}
              >
                <span className="text-gray-500 text-sm">Column {index + 1}</span>
              </div>
            ))}
          </div>
        );

      case 'spacer':
        return (
          <div 
            className="w-full bg-gray-100 border border-dashed border-gray-300 flex items-center justify-center"
            style={{ height: block.content.height }}
          >
            <span className="text-gray-500 text-sm">Spacer ({block.content.height})</span>
          </div>
        );

      case 'heading':
        const HeadingTag = block.content.tag || 'h2';
        return React.createElement(HeadingTag, {
          style: block.styles,
          children: block.content.text || 'Heading'
        });

      case 'text':
        return (
          <div 
            style={block.styles}
            dangerouslySetInnerHTML={{ __html: block.content.content || 'Text content' }}
          />
        );

      case 'image':
        return (
          <div style={block.styles}>
            <img
              src={block.content.src}
              alt={block.content.alt}
              className="w-full h-auto rounded-lg"
              loading={block.content.lazy ? 'lazy' : 'eager'}
            />
            {block.content.caption && (
              <p className="text-sm text-gray-600 mt-2 text-center">{block.content.caption}</p>
            )}
          </div>
        );

      case 'button':
        return (
          <div style={{ textAlign: block.styles.textAlign || 'left' }}>
            <button
              style={{
                ...block.styles,
                width: block.content.fullWidth ? '100%' : 'auto'
              }}
            >
              {block.content.icon && block.content.iconPosition === 'left' && (
                <span className="mr-2">{block.content.icon}</span>
              )}
              {block.content.text}
              {block.content.icon && block.content.iconPosition === 'right' && (
                <span className="ml-2">{block.content.icon}</span>
              )}
            </button>
          </div>
        );

      case 'contact-form':
        return (
          <div style={block.styles}>
            <h3 className="text-2xl font-bold mb-6">{block.content.title}</h3>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {block.content.fields.map((field: any, index: number) => (
                  <div 
                    key={index} 
                    className={field.width === '100%' ? 'md:col-span-2' : ''}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {field.label} {field.required && <span className="text-red-500">*</span>}
                    </label>
                    {field.type === 'textarea' ? (
                      <textarea
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        rows={4}
                        placeholder={`Enter your ${field.label.toLowerCase()}`}
                      />
                    ) : (
                      <input
                        type={field.type}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder={`Enter your ${field.label.toLowerCase()}`}
                      />
                    )}
                  </div>
                ))}
              </div>
              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                {block.content.submitText}
              </button>
            </form>
          </div>
        );

      case 'pricing':
        return (
          <div style={block.styles}>
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">{block.content.title}</h2>
              <p className="text-xl text-gray-600">{block.content.subtitle}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {block.content.plans.map((plan: any, index: number) => (
                <div
                  key={index}
                  className={`bg-white rounded-2xl shadow-lg p-8 relative ${
                    plan.popular ? 'ring-2 ring-blue-500 scale-105' : ''
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                        Most Popular
                      </span>
                    </div>
                  )}
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{plan.name}</h3>
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                    <span className="text-gray-600">{plan.period}</span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature: string, featureIndex: number) => (
                      <li key={featureIndex} className="flex items-center">
                        <Check className="h-5 w-5 text-green-500 mr-3" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={plan.buttonUrl}
                    className={`w-full py-3 px-6 rounded-lg font-semibold text-center block transition-colors ${
                      plan.popular
                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                        : 'bg-gray-900 text-white hover:bg-gray-800'
                    }`}
                  >
                    {plan.buttonText}
                  </a>
                </div>
              ))}
            </div>
          </div>
        );

      case 'testimonial':
        return (
          <div style={block.styles}>
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(block.content.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <blockquote className="text-lg text-gray-700 mb-6">
                "{block.content.quote}"
              </blockquote>
              <div className="flex items-center space-x-4">
                <img
                  src={block.content.avatar}
                  alt={block.content.author}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold text-gray-900">{block.content.author}</div>
                  <div className="text-gray-600 text-sm">
                    {block.content.position} at {block.content.company}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'features':
        return (
          <div style={block.styles}>
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">{block.content.title}</h2>
              <p className="text-xl text-gray-600">{block.content.subtitle}</p>
            </div>
            <div className={`grid gap-8 ${
              block.content.columns === 2 ? 'grid-cols-1 md:grid-cols-2' :
              block.content.columns === 3 ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' :
              'grid-cols-1 md:grid-cols-2 lg:grid-cols-4'
            }`}>
              {block.content.features.map((feature: any, index: number) => (
                <div key={index} className="text-center">
                  <div className={`h-16 w-16 bg-${feature.color}-100 rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                    <Zap className={`h-8 w-8 text-${feature.color}-600`} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'cta':
        return (
          <div 
            className="text-center text-white py-20"
            style={{
              background: block.content.backgroundType === 'image' && block.content.backgroundImage
                ? `url(${block.content.backgroundImage})`
                : block.content.backgroundGradient,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          >
            <div className="max-w-4xl mx-auto px-4">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">{block.content.title}</h2>
              <p className="text-xl mb-8">{block.content.subtitle}</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href={block.content.buttonUrl}
                  className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors"
                >
                  {block.content.buttonText}
                </a>
                {block.content.secondaryButtonText && (
                  <a
                    href={block.content.secondaryButtonUrl}
                    className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                  >
                    {block.content.secondaryButtonText}
                  </a>
                )}
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div style={block.styles} className="min-h-20 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
            <span className="text-gray-500 capitalize">{block.type} Block</span>
          </div>
        );
    }
  };

  const renderStylePanel = () => {
    const selectedBlockData = blocks.find(b => b.id === selectedBlock);
    if (!selectedBlockData) return null;

    return (
      <div className="space-y-6">
        {/* Content Settings */}
        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-3">Content</h4>
          {renderContentSettings(selectedBlockData)}
        </div>

        {/* Style Settings */}
        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-3">Style</h4>
          {renderStyleSettings(selectedBlockData)}
        </div>

        {/* Animation Settings */}
        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-3">Animation</h4>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Animation Type</label>
              <select
                value={selectedBlockData.animation?.type || 'none'}
                onChange={(e) => updateBlock(selectedBlockData.id, {
                  animation: { ...selectedBlockData.animation, type: e.target.value }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="none">None</option>
                <option value="fadeIn">Fade In</option>
                <option value="slideInUp">Slide In Up</option>
                <option value="slideInDown">Slide In Down</option>
                <option value="slideInLeft">Slide In Left</option>
                <option value="slideInRight">Slide In Right</option>
                <option value="zoomIn">Zoom In</option>
                <option value="bounceIn">Bounce In</option>
              </select>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Duration (ms)</label>
                <input
                  type="number"
                  value={selectedBlockData.animation?.duration || 300}
                  onChange={(e) => updateBlock(selectedBlockData.id, {
                    animation: { ...selectedBlockData.animation, duration: parseInt(e.target.value) }
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  min="100"
                  max="2000"
                  step="100"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Delay (ms)</label>
                <input
                  type="number"
                  value={selectedBlockData.animation?.delay || 0}
                  onChange={(e) => updateBlock(selectedBlockData.id, {
                    animation: { ...selectedBlockData.animation, delay: parseInt(e.target.value) }
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  min="0"
                  max="2000"
                  step="100"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Advanced Settings */}
        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-3">Advanced</h4>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">CSS ID</label>
              <input
                type="text"
                value={selectedBlockData.styles.id || ''}
                onChange={(e) => updateBlock(selectedBlockData.id, {
                  styles: { ...selectedBlockData.styles, id: e.target.value }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="element-id"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">CSS Classes</label>
              <input
                type="text"
                value={selectedBlockData.styles.className || ''}
                onChange={(e) => updateBlock(selectedBlockData.id, {
                  styles: { ...selectedBlockData.styles, className: e.target.value }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="custom-class another-class"
              />
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderContentSettings = (block: PageBlock) => {
    switch (block.type) {
      case 'navbar':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Brand Name</label>
              <input
                type="text"
                value={block.content.brand || ''}
                onChange={(e) => updateBlock(block.id, {
                  content: { ...block.content, brand: e.target.value }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Logo URL</label>
              <input
                type="url"
                value={block.content.logo || ''}
                onChange={(e) => updateBlock(block.id, {
                  content: { ...block.content, logo: e.target.value }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Menu Items</label>
              <div className="space-y-2">
                {block.content.menuItems?.map((item: any, index: number) => (
                  <div key={index} className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={item.label}
                      onChange={(e) => {
                        const newItems = [...block.content.menuItems];
                        newItems[index] = { ...item, label: e.target.value };
                        updateBlock(block.id, {
                          content: { ...block.content, menuItems: newItems }
                        });
                      }}
                      className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
                      placeholder="Menu label"
                    />
                    <input
                      type="text"
                      value={item.url}
                      onChange={(e) => {
                        const newItems = [...block.content.menuItems];
                        newItems[index] = { ...item, url: e.target.value };
                        updateBlock(block.id, {
                          content: { ...block.content, menuItems: newItems }
                        });
                      }}
                      className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
                      placeholder="URL"
                    />
                  </div>
                ))}
                <button
                  onClick={() => {
                    const newItems = [...(block.content.menuItems || []), { label: 'New Item', url: '#' }];
                    updateBlock(block.id, {
                      content: { ...block.content, menuItems: newItems }
                    });
                  }}
                  className="text-blue-600 hover:text-blue-800 text-sm"
                >
                  + Add Menu Item
                </button>
              </div>
            </div>
          </div>
        );

      case 'hero':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
              <input
                type="text"
                value={block.content.title || ''}
                onChange={(e) => updateBlock(block.id, {
                  content: { ...block.content, title: e.target.value }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Subtitle</label>
              <input
                type="text"
                value={block.content.subtitle || ''}
                onChange={(e) => updateBlock(block.id, {
                  content: { ...block.content, subtitle: e.target.value }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                value={block.content.description || ''}
                onChange={(e) => updateBlock(block.id, {
                  content: { ...block.content, description: e.target.value }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Button Text</label>
                <input
                  type="text"
                  value={block.content.buttonText || ''}
                  onChange={(e) => updateBlock(block.id, {
                    content: { ...block.content, buttonText: e.target.value }
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Button URL</label>
                <input
                  type="text"
                  value={block.content.buttonUrl || ''}
                  onChange={(e) => updateBlock(block.id, {
                    content: { ...block.content, buttonUrl: e.target.value }
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Background Type</label>
              <select
                value={block.content.backgroundType || 'gradient'}
                onChange={(e) => updateBlock(block.id, {
                  content: { ...block.content, backgroundType: e.target.value }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="gradient">Gradient</option>
                <option value="image">Image</option>
                <option value="color">Solid Color</option>
              </select>
            </div>

            {block.content.backgroundType === 'image' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Background Image</label>
                <input
                  type="url"
                  value={block.content.backgroundImage || ''}
                  onChange={(e) => updateBlock(block.id, {
                    content: { ...block.content, backgroundImage: e.target.value }
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            )}
          </div>
        );

      case 'columns':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Number of Columns</label>
              <select
                value={block.content.columnCount || 2}
                onChange={(e) => {
                  const count = parseInt(e.target.value);
                  const columns = Array.from({ length: count }, (_, i) => ({
                    id: `col-${i + 1}`,
                    width: `${100 / count}%`,
                    content: []
                  }));
                  updateBlock(block.id, {
                    content: { ...block.content, columnCount: count, columns }
                  });
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value={1}>1 Column</option>
                <option value={2}>2 Columns</option>
                <option value={3}>3 Columns</option>
                <option value={4}>4 Columns</option>
                <option value={5}>5 Columns</option>
                <option value={6}>6 Columns</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Column Gap</label>
              <input
                type="text"
                value={block.content.gap || '20px'}
                onChange={(e) => updateBlock(block.id, {
                  content: { ...block.content, gap: e.target.value }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="20px"
              />
            </div>
          </div>
        );

      case 'spacer':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Height</label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => updateBlock(block.id, {
                    content: { ...block.content, height: '20px' }
                  })}
                  className="px-3 py-2 border border-gray-300 rounded text-sm hover:bg-gray-50"
                >
                  Small
                </button>
                <button
                  onClick={() => updateBlock(block.id, {
                    content: { ...block.content, height: '50px' }
                  })}
                  className="px-3 py-2 border border-gray-300 rounded text-sm hover:bg-gray-50"
                >
                  Medium
                </button>
                <button
                  onClick={() => updateBlock(block.id, {
                    content: { ...block.content, height: '100px' }
                  })}
                  className="px-3 py-2 border border-gray-300 rounded text-sm hover:bg-gray-50"
                >
                  Large
                </button>
              </div>
              <input
                type="text"
                value={block.content.height || '50px'}
                onChange={(e) => updateBlock(block.id, {
                  content: { ...block.content, height: e.target.value }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 mt-2"
                placeholder="50px"
              />
            </div>
          </div>
        );

      default:
        return (
          <div className="text-sm text-gray-500">
            No content settings available for this block type.
          </div>
        );
    }
  };

  const renderStyleSettings = (block: PageBlock) => {
    return (
      <div className="space-y-4">
        {/* Typography */}
        {['heading', 'text', 'button'].includes(block.type) && (
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Typography</label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={block.styles.fontSize || ''}
                  onChange={(e) => updateBlock(block.id, {
                    styles: { ...block.styles, fontSize: e.target.value }
                  })}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Font size"
                />
                <select
                  value={block.styles.fontWeight || 'normal'}
                  onChange={(e) => updateBlock(block.id, {
                    styles: { ...block.styles, fontWeight: e.target.value }
                  })}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="normal">Normal</option>
                  <option value="bold">Bold</option>
                  <option value="600">Semi Bold</option>
                  <option value="300">Light</option>
                </select>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Text Color</label>
              <div className="flex items-center space-x-2">
                <input
                  type="color"
                  value={block.styles.color || '#000000'}
                  onChange={(e) => updateBlock(block.id, {
                    styles: { ...block.styles, color: e.target.value }
                  })}
                  className="h-10 w-16 border border-gray-300 rounded cursor-pointer"
                />
                <input
                  type="text"
                  value={block.styles.color || ''}
                  onChange={(e) => updateBlock(block.id, {
                    styles: { ...block.styles, color: e.target.value }
                  })}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="#000000"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Text Align</label>
              <div className="flex space-x-1">
                <button
                  onClick={() => updateBlock(block.id, {
                    styles: { ...block.styles, textAlign: 'left' }
                  })}
                  className={`p-2 border rounded ${block.styles.textAlign === 'left' ? 'bg-blue-100 border-blue-300' : 'border-gray-300'}`}
                >
                  <AlignLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={() => updateBlock(block.id, {
                    styles: { ...block.styles, textAlign: 'center' }
                  })}
                  className={`p-2 border rounded ${block.styles.textAlign === 'center' ? 'bg-blue-100 border-blue-300' : 'border-gray-300'}`}
                >
                  <AlignCenter className="h-4 w-4" />
                </button>
                <button
                  onClick={() => updateBlock(block.id, {
                    styles: { ...block.styles, textAlign: 'right' }
                  })}
                  className={`p-2 border rounded ${block.styles.textAlign === 'right' ? 'bg-blue-100 border-blue-300' : 'border-gray-300'}`}
                >
                  <AlignRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Background */}
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Background</label>
            <div className="flex items-center space-x-2">
              <input
                type="color"
                value={block.styles.backgroundColor || '#ffffff'}
                onChange={(e) => updateBlock(block.id, {
                  styles: { ...block.styles, backgroundColor: e.target.value }
                })}
                className="h-10 w-16 border border-gray-300 rounded cursor-pointer"
              />
              <input
                type="text"
                value={block.styles.backgroundColor || ''}
                onChange={(e) => updateBlock(block.id, {
                  styles: { ...block.styles, backgroundColor: e.target.value }
                })}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="#ffffff"
              />
            </div>
          </div>
        </div>

        {/* Spacing */}
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Padding</label>
            <input
              type="text"
              value={block.styles.padding || ''}
              onChange={(e) => updateBlock(block.id, {
                styles: { ...block.styles, padding: e.target.value }
              })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="20px"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Margin</label>
            <input
              type="text"
              value={block.styles.margin || ''}
              onChange={(e) => updateBlock(block.id, {
                styles: { ...block.styles, margin: e.target.value }
              })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="0"
            />
          </div>
        </div>

        {/* Border */}
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Border</label>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={block.styles.border || ''}
                onChange={(e) => updateBlock(block.id, {
                  styles: { ...block.styles, border: e.target.value }
                })}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="1px solid #e5e7eb"
              />
              <input
                type="text"
                value={block.styles.borderRadius || ''}
                onChange={(e) => updateBlock(block.id, {
                  styles: { ...block.styles, borderRadius: e.target.value }
                })}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Border radius"
              />
            </div>
          </div>
        </div>

        {/* Shadow */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Box Shadow</label>
          <select
            value={block.styles.boxShadow || 'none'}
            onChange={(e) => updateBlock(block.id, {
              styles: { ...block.styles, boxShadow: e.target.value }
            })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="none">None</option>
            <option value="0 1px 3px rgba(0,0,0,0.1)">Small</option>
            <option value="0 4px 6px rgba(0,0,0,0.1)">Medium</option>
            <option value="0 10px 15px rgba(0,0,0,0.1)">Large</option>
            <option value="0 20px 25px rgba(0,0,0,0.1)">Extra Large</option>
          </select>
        </div>
      </div>
    );
  };

  const renderLayersPanel = () => {
    return (
      <div className="space-y-2">
        {blocks.map((block, index) => (
          <div
            key={block.id}
            className={`flex items-center justify-between p-2 rounded-lg cursor-pointer transition-colors ${
              selectedBlock === block.id ? 'bg-blue-100 border border-blue-300' : 'hover:bg-gray-100'
            }`}
            onClick={() => setSelectedBlock(block.id)}
          >
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-1">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleBlockVisibility(block.id);
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  {block.hidden ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleBlockLock(block.id);
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  {block.locked ? <Lock className="h-3 w-3" /> : <Unlock className="h-3 w-3" />}
                </button>
              </div>
              <span className="text-sm font-medium capitalize">{block.type}</span>
            </div>
            <span className="text-xs text-gray-500">#{index + 1}</span>
          </div>
        ))}
      </div>
    );
  };

  const getPreviewWidth = () => {
    switch (previewMode) {
      case 'mobile': return '375px';
      case 'tablet': return '768px';
      case 'desktop': return '100%';
      default: return '100%';
    }
  };

  const handleSave = () => {
    const pageData = {
      title: 'Updated Page',
      slug: '/updated-page',
      seo: {
        metaTitle: 'Updated Page Title',
        metaDescription: 'Updated page description',
        keywords: 'updated, page, keywords',
        ogImage: '',
        canonical: ''
      }
    };
    onSave(blocks, pageData);
  };

  return (
    <div className="h-screen flex bg-gray-50">
      {/* Element Library Sidebar */}
      {showElementPanel && (
        <div className="w-80 bg-white border-r border-gray-200 overflow-y-auto">
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Elements</h3>
              <button
                onClick={() => setShowElementPanel(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="p-4">
            <div className="mb-4">
              <div className="relative">
                <Search className="h-4 w-4 text-gray-400 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="Search elements..."
                  className="pl-10 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            {blockTypes.map((category) => (
              <div key={category.category} className="mb-6">
                <div className="flex items-center space-x-2 mb-3">
                  <category.icon className="h-4 w-4 text-gray-600" />
                  <h4 className="text-sm font-medium text-gray-700">{category.category}</h4>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {category.blocks.map((blockType) => (
                    <div
                      key={blockType.type}
                      className="flex flex-col items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:border-blue-300 hover:bg-blue-50 transition-all group"
                      draggable
                      onDragStart={(e) => handleDragStart(e, blockType)}
                      onClick={() => addBlock(blockType)}
                    >
                      <div className="h-8 w-8 rounded-lg flex items-center justify-center bg-blue-100 mb-2 group-hover:scale-110 transition-transform">
                        <blockType.icon className="h-4 w-4 text-blue-600" />
                      </div>
                      <span className="text-xs font-medium text-gray-900 text-center">{blockType.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Canvas */}
      <div className="flex-1 flex flex-col">
        {/* Toolbar */}
        <div className="bg-white border-b border-gray-200 p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={onClose}
                className="flex items-center text-gray-600 hover:text-gray-900 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Pages
              </button>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={undo}
                  disabled={historyIndex <= 0}
                  className="p-2 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
                  title="Undo"
                >
                  <Undo className="h-4 w-4" />
                </button>
                <button
                  onClick={redo}
                  disabled={historyIndex >= history.length - 1}
                  className="p-2 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
                  title="Redo"
                >
                  <Redo className="h-4 w-4" />
                </button>
              </div>

              <div className="flex items-center space-x-1 border border-gray-300 rounded-lg">
                <button
                  onClick={() => setPreviewMode('desktop')}
                  className={`p-2 rounded-l-lg ${previewMode === 'desktop' ? 'bg-blue-100 text-blue-600' : 'text-gray-600 hover:text-gray-900'}`}
                  title="Desktop"
                >
                  <Monitor className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setPreviewMode('tablet')}
                  className={`p-2 ${previewMode === 'tablet' ? 'bg-blue-100 text-blue-600' : 'text-gray-600 hover:text-gray-900'}`}
                  title="Tablet"
                >
                  <Tablet className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setPreviewMode('mobile')}
                  className={`p-2 rounded-r-lg ${previewMode === 'mobile' ? 'bg-blue-100 text-blue-600' : 'text-gray-600 hover:text-gray-900'}`}
                  title="Mobile"
                >
                  <Smartphone className="h-4 w-4" />
                </button>
              </div>

              <div className="flex items-center space-x-1 border border-gray-300 rounded-lg">
                <button
                  onClick={() => setZoom(Math.max(zoom - 0.1, 0.5))}
                  className="p-2 text-gray-600 hover:text-gray-900 rounded-l-lg"
                  title="Zoom Out"
                >
                  <ZoomOut className="h-4 w-4" />
                </button>
                <span className="px-3 py-2 text-sm text-gray-700 border-x border-gray-300">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  onClick={() => setZoom(Math.min(zoom + 0.1, 2))}
                  className="p-2 text-gray-600 hover:text-gray-900"
                  title="Zoom In"
                >
                  <ZoomIn className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setZoom(1)}
                  className="p-2 text-gray-600 hover:text-gray-900 rounded-r-lg"
                  title="Reset Zoom"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              {!showElementPanel && (
                <button
                  onClick={() => setShowElementPanel(true)}
                  className="flex items-center px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Elements
                </button>
              )}
              
              <button
                onClick={() => setShowLayersPanel(!showLayersPanel)}
                className={`flex items-center px-3 py-2 border border-gray-300 rounded-lg transition-colors ${
                  showLayersPanel ? 'bg-blue-100 text-blue-700 border-blue-300' : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Layers className="h-4 w-4 mr-2" />
                Layers
              </button>
              
              <button className="flex items-center px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                <Eye className="h-4 w-4 mr-2" />
                Preview
              </button>
              
              <button
                onClick={handleSave}
                className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                <Save className="h-4 w-4 mr-2" />
                Save Page
              </button>
            </div>
          </div>
        </div>

        {/* Canvas */}
        <div className="flex-1 flex">
          <div 
            ref={canvasRef}
            className="flex-1 overflow-auto bg-gray-100 p-8"
            onDragOver={(e) => handleDragOver(e)}
            onDrop={(e) => handleDrop(e)}
            onClick={() => setSelectedBlock(null)}
          >
            <div 
              className="mx-auto bg-white shadow-lg rounded-lg overflow-hidden transition-all duration-300"
              style={{ 
                width: getPreviewWidth(),
                transform: `scale(${zoom})`,
                transformOrigin: 'top center'
              }}
            >
              {blocks.length === 0 ? (
                <div className="min-h-96 flex items-center justify-center border-2 border-dashed border-gray-300 m-8 rounded-lg">
                  <div className="text-center text-gray-500">
                    <Layout className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                    <p className="text-lg font-medium">Start Building Your Page</p>
                    <p className="text-sm">Drag elements from the left panel to get started</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-0">
                  {blocks
                    .sort((a, b) => a.position - b.position)
                    .map(renderBlock)}
                  
                  {/* Drop Zone at Bottom */}
                  <div
                    className="min-h-20 border-2 border-dashed border-gray-300 m-4 rounded-lg flex items-center justify-center hover:border-blue-400 hover:bg-blue-50 transition-colors"
                    onDragOver={(e) => handleDragOver(e, 'bottom')}
                    onDrop={(e) => handleDrop(e)}
                  >
                    <span className="text-gray-500 text-sm">Drop elements here</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Layers Panel */}
          {showLayersPanel && (
            <div className="w-64 bg-white border-l border-gray-200 overflow-y-auto">
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">Layers</h3>
                  <button
                    onClick={() => setShowLayersPanel(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>
              <div className="p-4">
                {renderLayersPanel()}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Style Panel */}
      {showStylePanel && selectedBlock && (
        <div className="w-80 bg-white border-l border-gray-200 overflow-y-auto">
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Properties</h3>
              <button
                onClick={() => setShowStylePanel(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>
          <div className="p-4">
            {renderStylePanel()}
          </div>
        </div>
      )}

      {!showStylePanel && selectedBlock && (
        <button
          onClick={() => setShowStylePanel(true)}
          className="fixed right-4 top-1/2 transform -translate-y-1/2 bg-blue-600 text-white p-3 rounded-l-lg shadow-lg hover:bg-blue-700 transition-colors z-40"
        >
          <Settings className="h-5 w-5" />
        </button>
      )}
    </div>
  );
};

export default PageBuilder;