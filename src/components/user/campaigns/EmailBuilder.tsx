import React, { useState } from 'react';
import { 
  Mail, Eye, Code, Smartphone, Monitor, Bot, Type, Wand2, Save, Users, Target, 
  AlignLeft, AlignCenter, AlignRight, AlignJustify, Bold, Italic, Underline, 
  Link, Image, Upload, Palette, Settings, Layout, Grid, Columns, Quote, List,
  CheckCircle, AlertCircle, Send, Calendar, Clock, Star, Heart, ThumbsUp,
  Plus, Trash2, Edit, Move, Copy, RotateCcw, ZoomIn, ZoomOut, MousePointer,
  Layers, Box, Circle, Square, Triangle, Package, ShoppingCart, CreditCard,
  Crown, Gift, ExternalLink, FileText, Video, Music, MapPin, Phone
} from 'lucide-react';

interface EmailBlock {
  id: string;
  type: 'text' | 'image' | 'button' | 'divider' | 'spacer' | 'social' | 'video' | 'product' | 'header' | 'footer' | 'columns';
  content: any;
  styles: any;
  position: number;
}

interface EmailBuilderProps {
  data: any;
  onChange: (data: any) => void;
  onSaveTemplate?: (templateData: any) => void;
  isFullScreen?: boolean;
}

function EmailBuilder({ data, onChange, onSaveTemplate, isFullScreen = false }: EmailBuilderProps) {
  const [previewMode, setPreviewMode] = useState('desktop');
  const [showCode, setShowCode] = useState(false);
  const [aiGenerating, setAiGenerating] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const [selectedBlock, setSelectedBlock] = useState<string | null>(null);
  const [draggedBlock, setDraggedBlock] = useState<string | null>(null);
  
  const [emailContent, setEmailContent] = useState({
    subject: data.subject || '',
    preheader: data.preheader || '',
    fromName: data.fromName || 'RetentionPro',
    fromEmail: data.fromEmail || 'noreply@retentionpro.com',
    blocks: data.blocks || [
      {
        id: 'header-1',
        type: 'header',
        content: {
          title: 'Welcome to RetentionPro!',
          subtitle: 'Thank you for joining us',
          logo: '',
          backgroundColor: '#3B82F6'
        },
        styles: {
          textAlign: 'center',
          padding: '40px 20px',
          color: '#ffffff'
        },
        position: 0
      },
      {
        id: 'text-1',
        type: 'text',
        content: {
          text: 'We\'re excited to help you grow your business with our powerful marketing automation platform.'
        },
        styles: {
          textAlign: 'center',
          padding: '20px',
          fontSize: '16px',
          color: '#666666'
        },
        position: 1
      },
      {
        id: 'button-1',
        type: 'button',
        content: {
          text: 'Get Started',
          url: '#',
          buttonColor: '#3B82F6',
          textColor: '#ffffff'
        },
        styles: {
          textAlign: 'center',
          padding: '20px'
        },
        position: 2
      }
    ]
  });

  const blockTypes = [
    {
      category: 'Content',
      blocks: [
        { type: 'text', name: 'Text Block', icon: Type, description: 'Rich text content with formatting' },
        { type: 'header', name: 'Header', icon: Layout, description: 'Email header with logo and title' },
        { type: 'image', name: 'Image', icon: Image, description: 'Single image with caption' },
        { type: 'video', name: 'Video', icon: Video, description: 'Video thumbnail with play button' },
        { type: 'quote', name: 'Quote', icon: Quote, description: 'Testimonial or quote block' }
      ]
    },
    {
      category: 'Layout',
      blocks: [
        { type: 'columns', name: 'Columns', icon: Columns, description: '2-3 column layout' },
        { type: 'divider', name: 'Divider', icon: Box, description: 'Horizontal line separator' },
        { type: 'spacer', name: 'Spacer', icon: Square, description: 'Empty space for layout' }
      ]
    },
    {
      category: 'Interactive',
      blocks: [
        { type: 'button', name: 'Button', icon: MousePointer, description: 'Call-to-action button' },
        { type: 'social', name: 'Social Media', icon: Heart, description: 'Social media links' },
        { type: 'product', name: 'Product', icon: Package, description: 'Product showcase with price' }
      ]
    },
    {
      category: 'Structure',
      blocks: [
        { type: 'footer', name: 'Footer', icon: Layout, description: 'Email footer with links' }
      ]
    }
  ];

  const alignmentOptions = [
    { value: 'left', label: 'Left', icon: AlignLeft },
    { value: 'center', label: 'Center', icon: AlignCenter },
    { value: 'right', label: 'Right', icon: AlignRight },
    { value: 'justify', label: 'Justify', icon: AlignJustify }
  ];

  const addBlock = (blockType: any) => {
    const newBlock: EmailBlock = {
      id: `${blockType.type}-${Date.now()}`,
      type: blockType.type,
      content: getDefaultBlockContent(blockType.type),
      styles: getDefaultBlockStyles(blockType.type),
      position: emailContent.blocks.length
    };

    const updatedContent = {
      ...emailContent,
      blocks: [...emailContent.blocks, newBlock]
    };
    
    setEmailContent(updatedContent);
    onChange({ ...data, ...updatedContent });
  };

  const getDefaultBlockContent = (type: string) => {
    switch (type) {
      case 'text':
        return { text: 'Enter your text content here...' };
      case 'header':
        return { 
          title: 'Email Header', 
          subtitle: 'Subtitle text',
          logo: '',
          backgroundColor: '#3B82F6'
        };
      case 'image':
        return { 
          src: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600&h=300',
          alt: 'Image description',
          caption: ''
        };
      case 'button':
        return { 
          text: 'Click Here', 
          url: '#',
          buttonColor: '#3B82F6',
          textColor: '#ffffff'
        };
      case 'divider':
        return { color: '#e5e7eb', thickness: 1 };
      case 'spacer':
        return { height: 20 };
      case 'social':
        return { 
          platforms: [
            { name: 'Facebook', url: '#', icon: '📘' },
            { name: 'Twitter', url: '#', icon: '🐦' },
            { name: 'Instagram', url: '#', icon: '📷' }
          ]
        };
      case 'video':
        return { 
          thumbnail: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600&h=300',
          videoUrl: '#',
          title: 'Video Title'
        };
      case 'product':
        return { 
          name: 'Product Name',
          price: '$99.99',
          image: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=300&h=300',
          url: '#',
          description: 'Product description'
        };
      case 'quote':
        return { 
          quote: 'This is an amazing product!',
          author: 'Customer Name',
          company: 'Company Name',
          avatar: ''
        };
      case 'columns':
        return { 
          columnCount: 2,
          columns: [
            { content: 'Column 1 content' },
            { content: 'Column 2 content' }
          ]
        };
      case 'footer':
        return { 
          companyName: 'RetentionPro',
          address: '123 Business St, City, State 12345',
          unsubscribeText: 'Unsubscribe from these emails',
          links: [
            { text: 'Privacy Policy', url: '#' },
            { text: 'Terms of Service', url: '#' }
          ]
        };
      default:
        return {};
    }
  };

  const getDefaultBlockStyles = (type: string) => {
    const baseStyles = {
      textAlign: 'center',
      padding: '20px',
      fontSize: '16px',
      color: '#333333'
    };

    switch (type) {
      case 'header':
        return { ...baseStyles, backgroundColor: '#3B82F6', color: '#ffffff', padding: '40px 20px' };
      case 'footer':
        return { ...baseStyles, backgroundColor: '#f8f9fa', color: '#666666', fontSize: '14px' };
      case 'button':
        return { ...baseStyles, padding: '20px' };
      case 'divider':
        return { padding: '10px 20px' };
      case 'spacer':
        return { padding: '0' };
      default:
        return baseStyles;
    }
  };

  const updateBlock = (blockId: string, updates: Partial<EmailBlock>) => {
    const updatedBlocks = emailContent.blocks.map(block =>
      block.id === blockId ? { ...block, ...updates } : block
    );
    
    const updatedContent = { ...emailContent, blocks: updatedBlocks };
    setEmailContent(updatedContent);
    onChange({ ...data, ...updatedContent });
  };

  const deleteBlock = (blockId: string) => {
    const updatedBlocks = emailContent.blocks.filter(block => block.id !== blockId);
    const updatedContent = { ...emailContent, blocks: updatedBlocks };
    setEmailContent(updatedContent);
    onChange({ ...data, ...updatedContent });
  };

  const moveBlock = (blockId: string, direction: 'up' | 'down') => {
    const blocks = [...emailContent.blocks];
    const index = blocks.findIndex(b => b.id === blockId);
    
    if (direction === 'up' && index > 0) {
      [blocks[index], blocks[index - 1]] = [blocks[index - 1], blocks[index]];
    } else if (direction === 'down' && index < blocks.length - 1) {
      [blocks[index], blocks[index + 1]] = [blocks[index + 1], blocks[index]];
    }
    
    const updatedContent = { ...emailContent, blocks };
    setEmailContent(updatedContent);
    onChange({ ...data, ...updatedContent });
  };

  const renderBlock = (block: EmailBlock) => {
    const isSelected = selectedBlock === block.id;
    
    return (
      <div
        key={block.id}
        className={`relative group border-2 transition-all ${
          isSelected ? 'border-blue-500' : 'border-transparent hover:border-gray-300'
        }`}
        onClick={() => setSelectedBlock(block.id)}
      >
        {/* Block Controls */}
        <div className={`absolute top-2 right-2 flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity z-10 ${
          isSelected ? 'opacity-100' : ''
        }`}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              moveBlock(block.id, 'up');
            }}
            className="p-1 bg-white border border-gray-300 rounded shadow-sm hover:bg-gray-50"
            title="Move Up"
          >
            ↑
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              moveBlock(block.id, 'down');
            }}
            className="p-1 bg-white border border-gray-300 rounded shadow-sm hover:bg-gray-50"
            title="Move Down"
          >
            ↓
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              deleteBlock(block.id);
            }}
            className="p-1 bg-white border border-gray-300 rounded shadow-sm hover:bg-red-50 text-red-600"
            title="Delete Block"
          >
            <Trash2 className="h-3 w-3" />
          </button>
        </div>

        {/* Block Content */}
        <div style={block.styles}>
          {renderBlockContent(block)}
        </div>
      </div>
    );
  };

  const renderBlockContent = (block: EmailBlock) => {
    switch (block.type) {
      case 'header':
        return (
          <div style={{ backgroundColor: block.content.backgroundColor, color: block.styles.color }}>
            {block.content.logo && (
              <img src={block.content.logo} alt="Logo" style={{ height: '40px', marginBottom: '10px' }} />
            )}
            <h1 style={{ margin: '0 0 10px 0', fontSize: '28px', fontWeight: 'bold' }}>
              {block.content.title}
            </h1>
            {block.content.subtitle && (
              <p style={{ margin: '0', fontSize: '16px', opacity: 0.9 }}>
                {block.content.subtitle}
              </p>
            )}
          </div>
        );

      case 'text':
        return (
          <div 
            style={{ 
              fontSize: block.styles.fontSize,
              color: block.styles.color,
              lineHeight: '1.6'
            }}
            dangerouslySetInnerHTML={{ __html: block.content.text }}
          />
        );

      case 'image':
        return (
          <div>
            <img 
              src={block.content.src} 
              alt={block.content.alt}
              style={{ 
                maxWidth: '100%', 
                height: 'auto',
                borderRadius: '8px'
              }}
            />
            {block.content.caption && (
              <p style={{ 
                margin: '10px 0 0 0', 
                fontSize: '14px', 
                color: '#666',
                fontStyle: 'italic'
              }}>
                {block.content.caption}
              </p>
            )}
          </div>
        );

      case 'button':
        return (
          <div>
            <a
              href={block.content.url}
              style={{
                display: 'inline-block',
                backgroundColor: block.content.buttonColor,
                color: block.content.textColor,
                padding: '12px 24px',
                textDecoration: 'none',
                borderRadius: '6px',
                fontSize: '16px',
                fontWeight: 'bold'
              }}
            >
              {block.content.text}
            </a>
          </div>
        );

      case 'divider':
        return (
          <hr style={{
            border: 'none',
            borderTop: `${block.content.thickness}px solid ${block.content.color}`,
            margin: '20px 0'
          }} />
        );

      case 'spacer':
        return <div style={{ height: `${block.content.height}px` }} />;

      case 'social':
        return (
          <div style={{ display: 'flex', justifyContent: 'center', gap: '15px' }}>
            {block.content.platforms.map((platform: any, index: number) => (
              <a
                key={index}
                href={platform.url}
                style={{
                  display: 'inline-block',
                  fontSize: '24px',
                  textDecoration: 'none'
                }}
                title={platform.name}
              >
                {platform.icon}
              </a>
            ))}
          </div>
        );

      case 'video':
        return (
          <div style={{ position: 'relative', textAlign: 'center' }}>
            <img 
              src={block.content.thumbnail}
              alt={block.content.title}
              style={{ 
                maxWidth: '100%', 
                height: 'auto',
                borderRadius: '8px'
              }}
            />
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              backgroundColor: 'rgba(0,0,0,0.7)',
              borderRadius: '50%',
              width: '60px',
              height: '60px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '24px'
            }}>
              ▶
            </div>
            {block.content.title && (
              <h3 style={{ margin: '10px 0 0 0', fontSize: '18px', color: '#333' }}>
                {block.content.title}
              </h3>
            )}
          </div>
        );

      case 'product':
        return (
          <div style={{ 
            border: '1px solid #e5e7eb', 
            borderRadius: '8px', 
            padding: '20px',
            backgroundColor: '#ffffff'
          }}>
            <img 
              src={block.content.image}
              alt={block.content.name}
              style={{ 
                width: '100%', 
                maxWidth: '200px',
                height: 'auto',
                borderRadius: '8px',
                marginBottom: '15px'
              }}
            />
            <h3 style={{ margin: '0 0 10px 0', fontSize: '20px', fontWeight: 'bold', color: '#333' }}>
              {block.content.name}
            </h3>
            <p style={{ margin: '0 0 10px 0', fontSize: '24px', fontWeight: 'bold', color: '#3B82F6' }}>
              {block.content.price}
            </p>
            <p style={{ margin: '0 0 15px 0', fontSize: '14px', color: '#666' }}>
              {block.content.description}
            </p>
            <a
              href={block.content.url}
              style={{
                display: 'inline-block',
                backgroundColor: '#3B82F6',
                color: '#ffffff',
                padding: '10px 20px',
                textDecoration: 'none',
                borderRadius: '6px',
                fontSize: '14px',
                fontWeight: 'bold'
              }}
            >
              Shop Now
            </a>
          </div>
        );

      case 'quote':
        return (
          <div style={{ 
            backgroundColor: '#f8f9fa',
            border: '1px solid #e5e7eb',
            borderRadius: '8px',
            padding: '20px',
            fontStyle: 'italic'
          }}>
            <p style={{ 
              margin: '0 0 15px 0', 
              fontSize: '18px', 
              color: '#333',
              lineHeight: '1.6'
            }}>
              "{block.content.quote}"
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              {block.content.avatar && (
                <img 
                  src={block.content.avatar}
                  alt={block.content.author}
                  style={{ 
                    width: '40px', 
                    height: '40px',
                    borderRadius: '50%'
                  }}
                />
              )}
              <div>
                <p style={{ margin: '0', fontSize: '14px', fontWeight: 'bold', color: '#333' }}>
                  {block.content.author}
                </p>
                <p style={{ margin: '0', fontSize: '12px', color: '#666' }}>
                  {block.content.company}
                </p>
              </div>
            </div>
          </div>
        );

      case 'columns':
        return (
          <div style={{ 
            display: 'flex', 
            gap: '20px',
            flexWrap: 'wrap'
          }}>
            {block.content.columns.map((column: any, index: number) => (
              <div 
                key={index}
                style={{ 
                  flex: '1',
                  minWidth: '200px',
                  padding: '15px',
                  backgroundColor: '#f8f9fa',
                  borderRadius: '8px'
                }}
              >
                <div dangerouslySetInnerHTML={{ __html: column.content }} />
              </div>
            ))}
          </div>
        );

      case 'footer':
        return (
          <div style={{ 
            backgroundColor: '#f8f9fa',
            color: '#666666',
            fontSize: '12px',
            lineHeight: '1.5'
          }}>
            <p style={{ margin: '0 0 10px 0', fontWeight: 'bold' }}>
              {block.content.companyName}
            </p>
            <p style={{ margin: '0 0 15px 0' }}>
              {block.content.address}
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginBottom: '15px' }}>
              {block.content.links.map((link: any, index: number) => (
                <a
                  key={index}
                  href={link.url}
                  style={{ color: '#3B82F6', textDecoration: 'none' }}
                >
                  {link.text}
                </a>
              ))}
            </div>
            <p style={{ margin: '0', fontSize: '11px', color: '#999' }}>
              <a href="#" style={{ color: '#999', textDecoration: 'underline' }}>
                {block.content.unsubscribeText}
              </a>
            </p>
          </div>
        );

      default:
        return <div>Unknown block type</div>;
    }
  };

  const generateEmailHTML = () => {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${emailContent.subject}</title>
      </head>
      <body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff;">
          ${emailContent.blocks.map(block => `
            <div style="${Object.entries(block.styles).map(([key, value]) => `${key.replace(/([A-Z])/g, '-$1').toLowerCase()}: ${value}`).join('; ')}">
              ${renderBlockToHTML(block)}
            </div>
          `).join('')}
        </div>
      </body>
      </html>
    `;
  };

  const renderBlockToHTML = (block: EmailBlock) => {
    // Convert block content to HTML string for email
    switch (block.type) {
      case 'header':
        return `
          <div style="background-color: ${block.content.backgroundColor}; color: ${block.styles.color};">
            ${block.content.logo ? `<img src="${block.content.logo}" alt="Logo" style="height: 40px; margin-bottom: 10px;">` : ''}
            <h1 style="margin: 0 0 10px 0; font-size: 28px; font-weight: bold;">${block.content.title}</h1>
            ${block.content.subtitle ? `<p style="margin: 0; font-size: 16px; opacity: 0.9;">${block.content.subtitle}</p>` : ''}
          </div>
        `;
      case 'text':
        return block.content.text;
      case 'button':
        return `
          <a href="${block.content.url}" style="display: inline-block; background-color: ${block.content.buttonColor}; color: ${block.content.textColor}; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-size: 16px; font-weight: bold;">
            ${block.content.text}
          </a>
        `;
      default:
        return '';
    }
  };

  const handleContentChange = (field: string, value: string) => {
    const updated = { ...emailContent, [field]: value };
    setEmailContent(updated);
    onChange({ ...data, ...updated });
  };

  const generateWithAI = async (type: string) => {
    setAiGenerating(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      switch(type) {
        case 'subject':
          handleContentChange('subject', '🚀 Boost Your Marketing ROI by 40% with AI Automation');
          break;
        case 'content':
          // Add AI-generated blocks
          const aiBlocks = [
            {
              id: `header-ai-${Date.now()}`,
              type: 'header',
              content: {
                title: 'Transform Your Marketing with AI',
                subtitle: 'Discover the power of automation',
                backgroundColor: '#8B5CF6'
              },
              styles: {
                textAlign: 'center',
                padding: '40px 20px',
                color: '#ffffff'
              },
              position: 0
            },
            {
              id: `text-ai-${Date.now()}`,
              type: 'text',
              content: {
                text: 'Discover how RetentionPro\'s AI-powered automation can increase your customer retention by 40% and boost your marketing ROI.'
              },
              styles: {
                textAlign: 'center',
                padding: '20px',
                fontSize: '16px',
                color: '#666666'
              },
              position: 1
            },
            {
              id: `button-ai-${Date.now()}`,
              type: 'button',
              content: {
                text: 'Start Your Free Trial',
                url: '#',
                buttonColor: '#8B5CF6',
                textColor: '#ffffff'
              },
              styles: {
                textAlign: 'center',
                padding: '20px'
              },
              position: 2
            }
          ];
          
          const updatedContent = { ...emailContent, blocks: aiBlocks };
          setEmailContent(updatedContent);
          onChange({ ...data, ...updatedContent });
          break;
      }
    } catch (error) {
      console.error('AI generation failed:', error);
    }
    setAiGenerating(false);
  };

  const handleTestEmail = async () => {
    try {
      const testData = {
        message_type: 'email' as const,
        content: {
          subject: emailContent.subject,
          html: generateEmailHTML(),
          from_name: emailContent.fromName,
          from_email: emailContent.fromEmail
        },
        recipients: ['test@example.com'], // Default test email
        test_type: 'manual'
      };

      // In a real implementation, this would call the API
      console.log('Sending test email:', testData);
      alert('✅ Test email sent successfully! Check your inbox.');
    } catch (error) {
      console.error('Test email failed:', error);
      alert('❌ Test email failed. Please try again.');
    }
  };

  return (
    <div className={`${isFullScreen ? 'h-screen' : 'h-full'} flex bg-gray-50`}>
      {/* Left Sidebar - Block Palette */}
      <div className="w-80 bg-white border-r border-gray-200 overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Email Builder</h2>
            <Mail className="h-6 w-6 text-blue-600" />
          </div>

          {/* Email Settings */}
          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Subject Line</label>
              <div className="relative">
                <input
                  type="text"
                  value={emailContent.subject}
                  onChange={(e) => handleContentChange('subject', e.target.value)}
                  className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter email subject"
                />
                <button
                  onClick={() => generateWithAI('subject')}
                  disabled={aiGenerating}
                  className="absolute right-2 top-2 text-purple-600 hover:text-purple-800"
                  title="Generate with AI"
                >
                  <Bot className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Preheader Text</label>
              <input
                type="text"
                value={emailContent.preheader}
                onChange={(e) => handleContentChange('preheader', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Preview text"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">From Name</label>
                <input
                  type="text"
                  value={emailContent.fromName}
                  onChange={(e) => handleContentChange('fromName', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">From Email</label>
                <input
                  type="email"
                  value={emailContent.fromEmail}
                  onChange={(e) => handleContentChange('fromEmail', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="you@company.com"
                />
              </div>
            </div>
          </div>

          {/* AI Generation */}
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-4 mb-6">
            <h3 className="text-sm font-medium text-gray-900 mb-3 flex items-center">
              <Bot className="h-4 w-4 mr-2 text-purple-600" />
              AI Assistant
            </h3>
            <button
              onClick={() => generateWithAI('content')}
              disabled={aiGenerating}
              className="w-full flex items-center justify-center px-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 text-sm"
            >
              <Bot className="h-4 w-4 mr-2" />
              {aiGenerating ? 'Generating...' : 'Generate Email with AI'}
            </button>
          </div>

          {/* Test Email */}
          <div className="mb-6">
            <button
              onClick={handleTestEmail}
              className="w-full flex items-center justify-center px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm"
            >
              <TestTube className="h-4 w-4 mr-2" />
              Send Test Email
            </button>
          </div>

          {/* Block Palette */}
          <div>
            <h3 className="text-sm font-medium text-gray-900 mb-4">Email Blocks</h3>
            {blockTypes.map((category) => (
              <div key={category.category} className="mb-6">
                <h4 className="text-xs font-medium text-gray-600 mb-3 uppercase tracking-wider">
                  {category.category}
                </h4>
                <div className="space-y-2">
                  {category.blocks.map((blockType) => (
                    <div
                      key={blockType.type}
                      className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:border-blue-300 hover:bg-blue-50 transition-all group"
                      onClick={() => addBlock(blockType)}
                    >
                      <div className="h-8 w-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3 group-hover:scale-110 transition-transform">
                        <blockType.icon className="h-4 w-4 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{blockType.name}</p>
                        <p className="text-xs text-gray-500">{blockType.description}</p>
                      </div>
                      <Plus className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Toolbar */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setPreviewMode('desktop')}
                  className={`px-3 py-1 rounded text-sm ${
                    previewMode === 'desktop' ? 'bg-white shadow-sm' : 'text-gray-600'
                  }`}
                >
                  <Monitor className="h-4 w-4 mr-1 inline" />
                  Desktop
                </button>
                <button
                  onClick={() => setPreviewMode('mobile')}
                  className={`px-3 py-1 rounded text-sm ${
                    previewMode === 'mobile' ? 'bg-white shadow-sm' : 'text-gray-600'
                  }`}
                >
                  <Smartphone className="h-4 w-4 mr-1 inline" />
                  Mobile
                </button>
              </div>
              
              <button
                onClick={() => setShowCode(!showCode)}
                className={`px-3 py-1 rounded text-sm border ${
                  showCode ? 'bg-gray-100 border-gray-300' : 'border-gray-300 hover:bg-gray-50'
                }`}
              >
                <Code className="h-4 w-4 mr-1 inline" />
                {showCode ? 'Visual' : 'HTML'}
              </button>
            </div>
            
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Users className="h-4 w-4" />
              <span>Preview as: John Doe</span>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-hidden flex">
          {/* Email Canvas */}
          <div className="flex-1 p-6 overflow-y-auto">
            {showCode ? (
              <div className="h-full bg-gray-900 rounded-lg overflow-hidden">
                <div className="bg-gray-800 px-4 py-2 border-b border-gray-700 flex items-center justify-between">
                  <span className="text-green-400 text-sm font-mono">HTML Source</span>
                  <button
                    onClick={() => navigator.clipboard.writeText(generateEmailHTML())}
                    className="text-green-400 hover:text-green-300 text-sm"
                  >
                    Copy HTML
                  </button>
                </div>
                <pre className="p-4 text-green-400 text-sm overflow-auto h-full">
                  <code>{generateEmailHTML()}</code>
                </pre>
              </div>
            ) : (
              <div className={`mx-auto bg-white rounded-lg shadow-lg overflow-hidden ${
                previewMode === 'mobile' ? 'max-w-sm' : 'max-w-2xl'
              }`}>
                {/* Email Header Preview */}
                <div className="bg-gray-100 px-4 py-3 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {emailContent.fromName} <span className="text-gray-500">&lt;{emailContent.fromEmail}&gt;</span>
                      </p>
                      <p className="text-sm text-gray-600">{emailContent.subject}</p>
                      {emailContent.preheader && (
                        <p className="text-xs text-gray-500">{emailContent.preheader}</p>
                      )}
                    </div>
                    <div className="text-xs text-gray-500">
                      {new Date().toLocaleTimeString()}
                    </div>
                  </div>
                </div>

                {/* Email Body */}
                <div className="overflow-y-auto" style={{ maxHeight: '600px' }}>
                  {emailContent.blocks.length === 0 ? (
                    <div className="p-12 text-center text-gray-500">
                      <Layout className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                      <p className="text-lg font-medium">Start Building Your Email</p>
                      <p className="text-sm">Drag blocks from the left panel to create your email</p>
                    </div>
                  ) : (
                    emailContent.blocks
                      .sort((a, b) => a.position - b.position)
                      .map(renderBlock)
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Block Properties Panel */}
          {selectedBlock && (
            <div className="w-80 bg-white border-l border-gray-200 overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Block Settings</h3>
                  <button
                    onClick={() => setSelectedBlock(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                
                {(() => {
                  const block = emailContent.blocks.find(b => b.id === selectedBlock);
                  if (!block) return null;
                  
                  return (
                    <div className="space-y-4">
                      {/* Alignment Controls */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Text Alignment</label>
                        <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
                          {alignmentOptions.map((option) => (
                            <button
                              key={option.value}
                              onClick={() => updateBlock(block.id, {
                                styles: { ...block.styles, textAlign: option.value }
                              })}
                              className={`flex-1 flex items-center justify-center px-2 py-1 rounded text-sm transition-colors ${
                                block.styles.textAlign === option.value
                                  ? 'bg-white text-blue-600 shadow-sm'
                                  : 'text-gray-600 hover:text-gray-900'
                              }`}
                              title={option.label}
                            >
                              <option.icon className="h-4 w-4" />
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Block-specific settings */}
                      {block.type === 'text' && (
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Text Content</label>
                          <textarea
                            value={block.content.text}
                            onChange={(e) => updateBlock(block.id, {
                              content: { ...block.content, text: e.target.value }
                            })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            rows={4}
                          />
                        </div>
                      )}

                      {block.type === 'header' && (
                        <div className="space-y-3">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                            <input
                              type="text"
                              value={block.content.title}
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
                              value={block.content.subtitle}
                              onChange={(e) => updateBlock(block.id, {
                                content: { ...block.content, subtitle: e.target.value }
                              })}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Background Color</label>
                            <input
                              type="color"
                              value={block.content.backgroundColor}
                              onChange={(e) => updateBlock(block.id, {
                                content: { ...block.content, backgroundColor: e.target.value }
                              })}
                              className="w-full h-10 border border-gray-300 rounded-lg cursor-pointer"
                            />
                          </div>
                        </div>
                      )}

                      {block.type === 'button' && (
                        <div className="space-y-3">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Button Text</label>
                            <input
                              type="text"
                              value={block.content.text}
                              onChange={(e) => updateBlock(block.id, {
                                content: { ...block.content, text: e.target.value }
                              })}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Button URL</label>
                            <input
                              type="url"
                              value={block.content.url}
                              onChange={(e) => updateBlock(block.id, {
                                content: { ...block.content, url: e.target.value }
                              })}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">Button Color</label>
                              <input
                                type="color"
                                value={block.content.buttonColor}
                                onChange={(e) => updateBlock(block.id, {
                                  content: { ...block.content, buttonColor: e.target.value }
                                })}
                                className="w-full h-10 border border-gray-300 rounded-lg cursor-pointer"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">Text Color</label>
                              <input
                                type="color"
                                value={block.content.textColor}
                                onChange={(e) => updateBlock(block.id, {
                                  content: { ...block.content, textColor: e.target.value }
                                })}
                                className="w-full h-10 border border-gray-300 rounded-lg cursor-pointer"
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      {block.type === 'image' && (
                        <div className="space-y-3">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Image URL</label>
                            <input
                              type="url"
                              value={block.content.src}
                              onChange={(e) => updateBlock(block.id, {
                                content: { ...block.content, src: e.target.value }
                              })}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Alt Text</label>
                            <input
                              type="text"
                              value={block.content.alt}
                              onChange={(e) => updateBlock(block.id, {
                                content: { ...block.content, alt: e.target.value }
                              })}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Caption</label>
                            <input
                              type="text"
                              value={block.content.caption}
                              onChange={(e) => updateBlock(block.id, {
                                content: { ...block.content, caption: e.target.value }
                              })}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                          </div>
                        </div>
                      )}

                      {/* Common Style Settings */}
                      <div className="pt-4 border-t border-gray-200">
                        <h4 className="text-sm font-medium text-gray-700 mb-3">Styling</h4>
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="block text-xs font-medium text-gray-600 mb-1">Font Size</label>
                            <select
                              value={block.styles.fontSize || '16px'}
                              onChange={(e) => updateBlock(block.id, {
                                styles: { ...block.styles, fontSize: e.target.value }
                              })}
                              className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                            >
                              <option value="12px">12px</option>
                              <option value="14px">14px</option>
                              <option value="16px">16px</option>
                              <option value="18px">18px</option>
                              <option value="20px">20px</option>
                              <option value="24px">24px</option>
                              <option value="28px">28px</option>
                              <option value="32px">32px</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-gray-600 mb-1">Text Color</label>
                            <input
                              type="color"
                              value={block.styles.color || '#333333'}
                              onChange={(e) => updateBlock(block.id, {
                                styles: { ...block.styles, color: e.target.value }
                              })}
                              className="w-full h-8 border border-gray-300 rounded cursor-pointer"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default EmailBuilder;