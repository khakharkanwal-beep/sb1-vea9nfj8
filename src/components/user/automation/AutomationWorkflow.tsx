import React, { useState, useRef, useCallback } from 'react';
import { 
  Plus, Save, Play, Pause, Settings, Trash2, Copy, Eye, 
  Mail, MessageSquare, Bell, Phone, Clock, Users, Target, 
  Bot, Zap, GitBranch, Filter, Calendar, Database, 
  CheckCircle, XCircle, ArrowRight, Move, Edit, X,
  Workflow, Code, Globe, ShoppingCart, User, Tag,
  AlertCircle, Info, HelpCircle, RotateCcw, ZoomIn, ZoomOut,
  FileText, Send, List as ListIcon, Layers, TestTube
} from 'lucide-react';

interface WorkflowNode {
  id: string;
  type: 'trigger' | 'action' | 'condition' | 'delay';
  position: { x: number; y: number };
  data: any;
  connections: { [key: string]: string[] }; // Handle -> target node IDs
}

interface Connection {
  id: string;
  sourceId: string;
  targetId: string;
  sourceHandle: string;
  targetHandle: string;
  type: 'default' | 'yes' | 'no';
  path: string;
}

const AutomationWorkflow = () => {
  const [nodes, setNodes] = useState<WorkflowNode[]>([
    {
      id: 'trigger-1',
      type: 'trigger',
      position: { x: 100, y: 100 },
      data: {
        triggerType: 'contact_added',
        name: 'Contact Added',
        configured: true,
        description: 'When a new contact is added to the system',
        icon: Users
      },
      connections: { output: [] }
    }
  ]);

  const [connections, setConnections] = useState<Connection[]>([]);
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [connectingFrom, setConnectingFrom] = useState<{ nodeId: string; handle: string } | null>(null);
  const [draggedNode, setDraggedNode] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [workflowName, setWorkflowName] = useState('My Automation Workflow');
  const [workflowStatus, setWorkflowStatus] = useState<'draft' | 'active' | 'paused'>('draft');
  const [showTemplateSelector, setShowTemplateSelector] = useState(false);
  const [selectedActionType, setSelectedActionType] = useState<string>('');
  const [pendingNodeId, setPendingNodeId] = useState<string>('');
  const [showTestModal, setShowTestModal] = useState(false);
  const [testResults, setTestResults] = useState<any[]>([]);
  const canvasRef = useRef<HTMLDivElement>(null);

  const nodeTypes = [
    {
      category: 'Triggers',
      nodes: [
        { type: 'trigger', subtype: 'contact_added', name: 'Contact Added', icon: Users, description: 'When a new contact is added' },
        { type: 'trigger', subtype: 'email_opened', name: 'Email Opened', icon: Mail, description: 'When an email is opened' },
        { type: 'trigger', subtype: 'link_clicked', name: 'Link Clicked', icon: Target, description: 'When a link is clicked' },
        { type: 'trigger', subtype: 'purchase_made', name: 'Purchase Made', icon: ShoppingCart, description: 'When a purchase is completed' },
        { type: 'trigger', subtype: 'form_submitted', name: 'Form Submitted', icon: Database, description: 'When a form is submitted' },
        { type: 'trigger', subtype: 'tag_added', name: 'Tag Added', icon: Tag, description: 'When a tag is added to contact' }
      ]
    },
    {
      category: 'Actions',
      nodes: [
        { type: 'action', subtype: 'send_email', name: 'Send Email', icon: Mail, description: 'Send an email message' },
        { type: 'action', subtype: 'send_sms', name: 'Send SMS', icon: MessageSquare, description: 'Send an SMS message' },
        { type: 'action', subtype: 'send_push', name: 'Send Push', icon: Bell, description: 'Send push notification' },
        { type: 'action', subtype: 'send_whatsapp', name: 'Send WhatsApp', icon: Phone, description: 'Send WhatsApp message' },
        { type: 'action', subtype: 'add_tag', name: 'Add Tag', icon: Tag, description: 'Add tag to contact' },
        { type: 'action', subtype: 'update_contact', name: 'Update Contact', icon: User, description: 'Update contact information' },
        { type: 'action', subtype: 'webhook', name: 'Webhook', icon: Globe, description: 'Send data to external URL' }
      ]
    },
    {
      category: 'Logic',
      nodes: [
        { type: 'condition', subtype: 'if_then', name: 'Condition', icon: GitBranch, description: 'Branch based on conditions' },
        { type: 'delay', subtype: 'wait', name: 'Delay', icon: Clock, description: 'Wait before next step' }
      ]
    }
  ];

  const availableTemplates = [
    {
      id: 'welcome-email',
      name: 'Welcome Email',
      type: 'email',
      subject: 'Welcome to {{company_name}}!',
      content: 'Welcome {{first_name}}! Thank you for joining us.',
      category: 'Welcome'
    },
    {
      id: 'promotional-email',
      name: 'Promotional Email',
      type: 'email',
      subject: 'Special Offer: {{discount}}% Off!',
      content: 'Limited time offer - get {{discount}}% off your next purchase!',
      category: 'Promotional'
    },
    {
      id: 'welcome-sms',
      name: 'Welcome SMS',
      type: 'sms',
      content: 'Welcome to {{company_name}}! Reply STOP to opt out.',
      category: 'Welcome'
    },
    {
      id: 'flash-sale-sms',
      name: 'Flash Sale SMS',
      type: 'sms',
      content: '⚡ FLASH SALE: 50% off everything! Use code FLASH50. Valid 24hrs.',
      category: 'Promotional'
    },
    {
      id: 'welcome-push',
      name: 'Welcome Push',
      type: 'push',
      title: 'Welcome to {{company_name}}! 🎉',
      content: 'Start your journey with us today.',
      category: 'Welcome'
    },
    {
      id: 'new-feature-push',
      name: 'New Feature Push',
      type: 'push',
      title: 'New Feature Available! 🚀',
      content: 'Check out our latest updates.',
      category: 'Product'
    },
    {
      id: 'welcome-whatsapp',
      name: 'Welcome WhatsApp',
      type: 'whatsapp',
      content: 'Hi {{first_name}}! 👋 Welcome to {{company_name}}. How can we help you today?',
      category: 'Welcome'
    },
    {
      id: 'order-update-whatsapp',
      name: 'Order Update WhatsApp',
      type: 'whatsapp',
      content: 'Your order #{{order_id}} has been shipped! 📦 Track: {{tracking_link}}',
      category: 'Transactional'
    }
  ];

  // Connection handles for each side of the node
  const getConnectionHandles = (nodeType: string) => {
    const baseHandles = [
      { id: 'top', position: { x: 0.5, y: 0 }, type: 'target' },
      { id: 'right', position: { x: 1, y: 0.5 }, type: 'source' },
      { id: 'bottom', position: { x: 0.5, y: 1 }, type: 'target' },
      { id: 'left', position: { x: 0, y: 0.5 }, type: 'target' }
    ];

    if (nodeType === 'condition') {
      return [
        ...baseHandles.filter(h => h.type === 'target'),
        { id: 'yes', position: { x: 1, y: 0.33 }, type: 'source' },
        { id: 'no', position: { x: 1, y: 0.66 }, type: 'source' }
      ];
    }

    return baseHandles;
  };

  const addNode = (nodeType: any, position?: { x: number; y: number }) => {
    const newNode: WorkflowNode = {
      id: `${nodeType.type}-${Date.now()}`,
      type: nodeType.type,
      position: position || { x: 200 + Math.random() * 100, y: 100 + nodes.length * 150 },
      data: {
        ...nodeType,
        configured: false
      },
      connections: nodeType.type === 'condition' ? { yes: [], no: [] } : { output: [] }
    };

    // For action nodes that send messages, show template selector
    if (nodeType.type === 'action' && ['send_email', 'send_sms', 'send_push', 'send_whatsapp'].includes(nodeType.subtype)) {
      setSelectedActionType(nodeType.subtype);
      setPendingNodeId(newNode.id);
      setNodes([...nodes, newNode]);
      setShowTemplateSelector(true);
    } else {
      setNodes([...nodes, newNode]);
    }
  };

  const updateNode = (nodeId: string, updates: Partial<WorkflowNode>) => {
    setNodes(nodes.map(node => 
      node.id === nodeId ? { ...node, ...updates } : node
    ));
  };

  const deleteNode = (nodeId: string) => {
    setNodes(nodes.filter(node => node.id !== nodeId));
    setConnections(connections.filter(conn => 
      conn.sourceId !== nodeId && conn.targetId !== nodeId
    ));
    if (selectedNode === nodeId) {
      setSelectedNode(null);
    }
  };

  const connectNodes = (sourceId: string, targetId: string, sourceHandle: string, targetHandle: string) => {
    if (sourceId === targetId) return;
    
    // Check if connection already exists
    const existingConnection = connections.find(conn => 
      conn.sourceId === sourceId && conn.targetId === targetId &&
      conn.sourceHandle === sourceHandle && conn.targetHandle === targetHandle
    );
    
    if (existingConnection) return;

    const sourceNode = nodes.find(n => n.id === sourceId);
    const targetNode = nodes.find(n => n.id === targetId);
    
    if (!sourceNode || !targetNode) return;

    // Calculate connection path
    const path = calculateConnectionPath(sourceNode, targetNode, sourceHandle, targetHandle);

    const newConnection: Connection = {
      id: `conn-${Date.now()}`,
      sourceId,
      targetId,
      sourceHandle,
      targetHandle,
      type: sourceHandle === 'yes' ? 'yes' : sourceHandle === 'no' ? 'no' : 'default',
      path
    };

    setConnections([...connections, newConnection]);
    
    // Update source node connections
    setNodes(nodes.map(node => {
      if (node.id === sourceId) {
        return {
          ...node,
          connections: {
            ...node.connections,
            [sourceHandle]: [...(node.connections[sourceHandle] || []), targetId]
          }
        };
      }
      return node;
    }));
  };

  const calculateConnectionPath = (sourceNode: WorkflowNode, targetNode: WorkflowNode, sourceHandle: string, targetHandle: string) => {
    const nodeWidth = 280;
    const nodeHeight = 120;
    
    // Get handle positions
    const sourceHandles = getConnectionHandles(sourceNode.type);
    const targetHandles = getConnectionHandles(targetNode.type);
    
    const sourceHandleData = sourceHandles.find(h => h.id === sourceHandle);
    const targetHandleData = targetHandles.find(h => h.id === targetHandle);
    
    if (!sourceHandleData || !targetHandleData) return '';

    // Calculate actual positions
    const startX = sourceNode.position.x + (sourceHandleData.position.x * nodeWidth);
    const startY = sourceNode.position.y + (sourceHandleData.position.y * nodeHeight);
    const endX = targetNode.position.x + (targetHandleData.position.x * nodeWidth);
    const endY = targetNode.position.y + (targetHandleData.position.y * nodeHeight);

    // Determine if we need L-shaped or straight line
    const deltaX = Math.abs(endX - startX);
    const deltaY = Math.abs(endY - startY);
    
    // Use straight line if nodes are aligned
    if (deltaX < 20 || deltaY < 20) {
      return `M ${startX} ${startY} L ${endX} ${endY}`;
    }
    
    // Use L-shaped path
    let midX, midY;
    
    if (sourceHandle === 'right' && targetHandle === 'left') {
      midX = startX + (endX - startX) * 0.5;
      return `M ${startX} ${startY} L ${midX} ${startY} L ${midX} ${endY} L ${endX} ${endY}`;
    } else if (sourceHandle === 'bottom' && targetHandle === 'top') {
      midY = startY + (endY - startY) * 0.5;
      return `M ${startX} ${startY} L ${startX} ${midY} L ${endX} ${midY} L ${endX} ${endY}`;
    } else {
      // Default L-shaped path
      midX = startX + (endX - startX) * 0.5;
      return `M ${startX} ${startY} L ${midX} ${startY} L ${midX} ${endY} L ${endX} ${endY}`;
    }
  };

  const handleConnectionStart = (nodeId: string, handle: string, event: React.MouseEvent) => {
    event.stopPropagation();
    setConnectingFrom({ nodeId, handle });
  };

  const handleConnectionEnd = (nodeId: string, handle: string, event: React.MouseEvent) => {
    event.stopPropagation();
    if (connectingFrom && connectingFrom.nodeId !== nodeId) {
      connectNodes(connectingFrom.nodeId, nodeId, connectingFrom.handle, handle);
    }
    setConnectingFrom(null);
  };

  const isConnected = (nodeId: string, handle: string) => {
    return connections.some(conn => 
      (conn.sourceId === nodeId && conn.sourceHandle === handle) ||
      (conn.targetId === nodeId && conn.targetHandle === handle)
    );
  };

  const testWorkflow = async () => {
    setShowTestModal(true);
    setTestResults([]);
    
    // Simulate testing each node
    const testData = [
      { nodeId: 'trigger-1', type: 'trigger', status: 'success', message: 'Trigger activated successfully' },
      { nodeId: 'action-1', type: 'action', status: 'success', message: 'Email sent successfully' },
      { nodeId: 'delay-1', type: 'delay', status: 'success', message: 'Delay configured: 1 day' }
    ];
    
    for (const test of testData) {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setTestResults(prev => [...prev, test]);
    }
  };

  const renderConnectionHandle = (node: WorkflowNode, handle: any) => {
    const nodeWidth = 280;
    const nodeHeight = 120;
    const handleSize = 16;
    
    const x = handle.position.x * nodeWidth - handleSize / 2;
    const y = handle.position.y * nodeHeight - handleSize / 2;
    
    const connected = isConnected(node.id, handle.id);
    const isConnectingHandle = connectingFrom?.nodeId === node.id && connectingFrom?.handle === handle.id;
    
    return (
      <div
        key={handle.id}
        className={`absolute w-4 h-4 rounded-full border-2 border-white shadow-sm cursor-pointer transition-all ${
          isConnectingHandle ? 'bg-orange-500 scale-125' :
          connected ? 'bg-green-500' :
          handle.type === 'source' ? 'bg-blue-500 hover:bg-blue-600' : 'bg-gray-400 hover:bg-blue-500'
        }`}
        style={{ left: x, top: y }}
        onClick={(e) => {
          if (handle.type === 'source') {
            handleConnectionStart(node.id, handle.id, e);
          } else {
            handleConnectionEnd(node.id, handle.id, e);
          }
        }}
        title={`${handle.type === 'source' ? 'Connect from' : 'Connect to'} ${handle.id}`}
      >
        {connected && (
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-600 rounded-full flex items-center justify-center">
            <CheckCircle className="h-2 w-2 text-white" />
          </div>
        )}
        
        {handle.id === 'yes' && (
          <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs font-medium text-green-600">
            YES
          </div>
        )}
        
        {handle.id === 'no' && (
          <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs font-medium text-red-600">
            NO
          </div>
        )}
      </div>
    );
  };

  const renderNode = (node: WorkflowNode) => {
    const IconComponent = node.data.icon;
    const isSelected = selectedNode === node.id;
    const isConnecting = connectingFrom?.nodeId === node.id;
    const handles = getConnectionHandles(node.type);

    return (
      <div
        key={node.id}
        className={`absolute bg-white rounded-xl shadow-lg border-2 transition-all duration-200 cursor-pointer select-none ${
          isSelected ? 'border-blue-500 shadow-xl z-20' : 
          isConnecting ? 'border-orange-500 shadow-lg z-20' :
          'border-gray-200 hover:border-gray-300 z-10'
        }`}
        style={{
          left: node.position.x * zoom + pan.x,
          top: node.position.y * zoom + pan.y,
          width: '280px',
          minHeight: '120px',
          transform: `scale(${zoom})`,
          transformOrigin: 'top left'
        }}
        onClick={() => setSelectedNode(node.id)}
        onMouseDown={(e) => {
          e.stopPropagation();
          handleMouseDown(e, node.id);
        }}
      >
        {/* Connection Handles */}
        {handles.map(handle => renderConnectionHandle(node, handle))}

        <div className="p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-3">
              <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${
                node.type === 'trigger' ? 'bg-blue-100' :
                node.type === 'action' ? 'bg-purple-100' :
                node.type === 'condition' ? 'bg-orange-100' :
                'bg-gray-100'
              }`}>
                <IconComponent className={`h-5 w-5 ${
                  node.type === 'trigger' ? 'text-blue-600' :
                  node.type === 'action' ? 'text-purple-600' :
                  node.type === 'condition' ? 'text-orange-600' :
                  'text-gray-600'
                }`} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-900">{node.data.name}</h3>
                <p className="text-xs text-gray-500 capitalize">{node.type}</p>
              </div>
            </div>
            
            <button
              onClick={(e) => {
                e.stopPropagation();
                deleteNode(node.id);
              }}
              className="text-gray-400 hover:text-red-600 p-1"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>

          {/* Node Configuration */}
          <div className="space-y-2">
            {node.type === 'trigger' && (
              <select 
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                value={node.data.triggerType}
                onChange={(e) => updateNode(node.id, {
                  data: { ...node.data, triggerType: e.target.value }
                })}
              >
                <option value="contact_added">Contact Added</option>
                <option value="email_opened">Email Opened</option>
                <option value="link_clicked">Link Clicked</option>
                <option value="purchase_made">Purchase Made</option>
                <option value="form_submitted">Form Submitted</option>
                <option value="tag_added">Tag Added</option>
              </select>
            )}

            {node.type === 'action' && (
              <div className="space-y-2">
                <select 
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  value={node.data.subtype}
                  onChange={(e) => {
                    const newSubtype = e.target.value;
                    updateNode(node.id, {
                      data: { ...node.data, subtype: newSubtype }
                    });
                    
                    // Show template selector for message actions
                    if (['send_email', 'send_sms', 'send_push', 'send_whatsapp'].includes(newSubtype)) {
                      setSelectedActionType(newSubtype);
                      setPendingNodeId(node.id);
                      setShowTemplateSelector(true);
                    }
                  }}
                >
                  <option value="send_email">Send Email</option>
                  <option value="send_sms">Send SMS</option>
                  <option value="send_push">Send Push</option>
                  <option value="send_whatsapp">Send WhatsApp</option>
                  <option value="add_tag">Add Tag</option>
                  <option value="update_contact">Update Contact</option>
                  <option value="webhook">Webhook</option>
                </select>
                
                {node.data.templateName && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-2">
                    <p className="text-xs text-green-800">
                      <FileText className="h-3 w-3 inline mr-1" />
                      Template: {node.data.templateName}
                    </p>
                  </div>
                )}
                
                {node.data.subtype === 'add_tag' && (
                  <input
                    type="text"
                    placeholder="Tag name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    value={node.data.tagName || ''}
                    onChange={(e) => updateNode(node.id, {
                      data: { ...node.data, tagName: e.target.value, configured: !!e.target.value }
                    })}
                  />
                )}
                
                {node.data.subtype === 'webhook' && (
                  <input
                    type="url"
                    placeholder="Webhook URL"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    value={node.data.webhookUrl || ''}
                    onChange={(e) => updateNode(node.id, {
                      data: { ...node.data, webhookUrl: e.target.value, configured: !!e.target.value }
                    })}
                  />
                )}
              </div>
            )}

            {node.type === 'condition' && (
              <div className="space-y-2">
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
                  <option>Contact has tag</option>
                  <option>Email was opened</option>
                  <option>Purchase amount greater than</option>
                  <option>Time since last activity</option>
                  <option>Custom field equals</option>
                </select>
                <input
                  type="text"
                  placeholder="Condition value"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
              </div>
            )}

            {node.type === 'delay' && (
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  placeholder="Amount"
                  className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  defaultValue="1"
                />
                <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm">
                  <option>Minutes</option>
                  <option>Hours</option>
                  <option>Days</option>
                </select>
              </div>
            )}

            {node.data.configured && (
              <div className="flex items-center space-x-1 text-green-600">
                <CheckCircle className="h-3 w-3" />
                <span className="text-xs">Configured</span>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const handleMouseDown = (e: React.MouseEvent, nodeId: string) => {
    if (e.button !== 0) return; // Only left click
    
    const node = nodes.find(n => n.id === nodeId);
    if (!node) return;

    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    const offsetX = e.clientX - rect.left - node.position.x * zoom - pan.x;
    const offsetY = e.clientY - rect.top - node.position.y * zoom - pan.y;

    setDraggedNode(nodeId);
    setDragOffset({ x: offsetX, y: offsetY });
  };

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!draggedNode || !canvasRef.current) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const newX = (e.clientX - rect.left - dragOffset.x - pan.x) / zoom;
    const newY = (e.clientY - rect.top - dragOffset.y - pan.y) / zoom;

    updateNode(draggedNode, {
      position: { x: Math.max(0, newX), y: Math.max(0, newY) }
    });

    // Update connection paths for this node
    setConnections(connections.map(conn => {
      if (conn.sourceId === draggedNode || conn.targetId === draggedNode) {
        const sourceNode = nodes.find(n => n.id === conn.sourceId);
        const targetNode = nodes.find(n => n.id === conn.targetId);
        if (sourceNode && targetNode) {
          return {
            ...conn,
            path: calculateConnectionPath(sourceNode, targetNode, conn.sourceHandle, conn.targetHandle)
          };
        }
      }
      return conn;
    }));
  }, [draggedNode, dragOffset, pan, zoom, nodes, connections]);

  const handleMouseUp = useCallback(() => {
    setDraggedNode(null);
    setDragOffset({ x: 0, y: 0 });
  }, []);

  React.useEffect(() => {
    if (draggedNode) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [draggedNode, handleMouseMove, handleMouseUp]);

  const handleTemplateSelect = (template: any) => {
    if (pendingNodeId) {
      updateNode(pendingNodeId, {
        data: { 
          ...nodes.find(n => n.id === pendingNodeId)?.data,
          templateId: template.id,
          templateName: template.name,
          templateContent: template.content,
          configured: true
        }
      });
    }
    setShowTemplateSelector(false);
    setPendingNodeId('');
    setSelectedActionType('');
  };

  const createNewTemplate = () => {
    setShowTemplateSelector(false);
    // Scroll to top when opening builder
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
    
    // Navigate to appropriate builder based on action type
    const builderRoutes = {
      send_email: '/dashboard/templates?type=email',
      send_sms: '/dashboard/templates?type=sms', 
      send_push: '/dashboard/templates?type=push',
      send_whatsapp: '/dashboard/templates?type=whatsapp'
    };
    
    const route = builderRoutes[selectedActionType as keyof typeof builderRoutes];
    if (route) {
      window.open(route, '_blank');
    }
  };

  return (
    <div className="h-full min-h-screen flex flex-col bg-gray-50 overflow-hidden">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Workflow className="h-8 w-8 text-blue-600" />
              <div>
                <input
                  type="text"
                  value={workflowName}
                  onChange={(e) => setWorkflowName(e.target.value)}
                  className="text-2xl font-bold text-gray-900 bg-transparent border-none focus:outline-none focus:ring-2 focus:ring-blue-500 rounded px-2"
                />
                <p className="text-sm text-gray-500">Drag and drop to build your automation</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                workflowStatus === 'active' ? 'bg-green-100 text-green-800' :
                workflowStatus === 'paused' ? 'bg-yellow-100 text-yellow-800' :
                'bg-gray-100 text-gray-800'
              }`}>
                {workflowStatus.charAt(0).toUpperCase() + workflowStatus.slice(1)}
              </span>
              <button
                onClick={() => setWorkflowStatus(workflowStatus === 'active' ? 'paused' : 'active')}
                className={`p-2 rounded-lg ${
                  workflowStatus === 'active' ? 'text-yellow-600 hover:bg-yellow-100' : 'text-green-600 hover:bg-green-100'
                }`}
                title={workflowStatus === 'active' ? 'Pause Workflow' : 'Activate Workflow'}
              >
                {workflowStatus === 'active' ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </button>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setZoom(Math.max(0.5, zoom - 0.1))}
                className="p-2 hover:bg-white rounded"
                title="Zoom Out"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <span className="text-sm text-gray-600 px-2">{Math.round(zoom * 100)}%</span>
              <button
                onClick={() => setZoom(Math.min(2, zoom + 0.1))}
                className="p-2 hover:bg-white rounded"
                title="Zoom In"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
              <button
                onClick={() => {
                  setZoom(1);
                  setPan({ x: 0, y: 0 });
                }}
                className="p-2 hover:bg-white rounded"
                title="Reset View"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>
            
            <button
              onClick={testWorkflow}
              className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
            >
              <TestTube className="h-4 w-4 mr-2" />
              Test Workflow
            </button>
            <button
              onClick={() => {
                const workflowData = {
                  name: workflowName,
                  status: workflowStatus,
                  nodes,
                  connections
                };
                console.log('Saving workflow:', workflowData);
                alert('✅ Workflow saved successfully!');
              }}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Save className="h-4 w-4 mr-2" />
              Save
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Node Palette */}
        <div className="w-80 bg-white border-r border-gray-200 overflow-y-auto flex-shrink-0">
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Workflow Elements</h2>
            
            {connectingFrom && (
              <div className="mb-4 p-3 bg-orange-50 border border-orange-200 rounded-lg">
                <p className="text-sm text-orange-800 font-medium">
                  🔗 Click on a connection point to connect nodes
                </p>
                <button
                  onClick={() => setConnectingFrom(null)}
                  className="text-xs text-orange-600 hover:text-orange-800 mt-1"
                >
                  Cancel connection
                </button>
              </div>
            )}

            {nodeTypes.map((category) => (
              <div key={category.category} className="mb-6">
                <h3 className="text-sm font-medium text-gray-700 mb-3">{category.category}</h3>
                <div className="space-y-2">
                  {category.nodes.map((nodeType) => (
                    <div
                      key={`${nodeType.type}-${nodeType.subtype}`}
                      className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:border-blue-300 hover:bg-blue-50 transition-all group"
                      onClick={() => addNode(nodeType)}
                    >
                      <div className={`h-10 w-10 rounded-xl flex items-center justify-center mr-3 group-hover:scale-110 transition-transform ${
                        nodeType.type === 'trigger' ? 'bg-blue-100' :
                        nodeType.type === 'action' ? 'bg-purple-100' :
                        nodeType.type === 'condition' ? 'bg-orange-100' :
                        'bg-gray-100'
                      }`}>
                        <nodeType.icon className={`h-5 w-5 ${
                          nodeType.type === 'trigger' ? 'text-blue-600' :
                          nodeType.type === 'action' ? 'text-purple-600' :
                          nodeType.type === 'condition' ? 'text-orange-600' :
                          'text-gray-600'
                        }`} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{nodeType.name}</p>
                        <p className="text-xs text-gray-500">{nodeType.description}</p>
                      </div>
                      <Plus className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Workflow Statistics */}
            <div className="mt-8 bg-blue-50 rounded-lg p-4">
              <h4 className="text-sm font-medium text-blue-900 mb-3">Workflow Stats</h4>
              <div className="space-y-2 text-xs text-blue-800">
                <div className="flex justify-between">
                  <span>Triggers:</span>
                  <span>{nodes.filter(n => n.type === 'trigger').length}</span>
                </div>
                <div className="flex justify-between">
                  <span>Actions:</span>
                  <span>{nodes.filter(n => n.type === 'action').length}</span>
                </div>
                <div className="flex justify-between">
                  <span>Conditions:</span>
                  <span>{nodes.filter(n => n.type === 'condition').length}</span>
                </div>
                <div className="flex justify-between">
                  <span>Connections:</span>
                  <span>{connections.length}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Canvas */}
        <div className="flex-1 relative bg-gray-100 overflow-hidden">
          <div 
            ref={canvasRef}
            className="absolute inset-0 cursor-move"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) {
                const startPan = { ...pan };
                const startMouse = { x: e.clientX, y: e.clientY };
                
                const handlePanMove = (e: MouseEvent) => {
                  setPan({
                    x: startPan.x + (e.clientX - startMouse.x),
                    y: startPan.y + (e.clientY - startMouse.y)
                  });
                };
                
                const handlePanEnd = () => {
                  document.removeEventListener('mousemove', handlePanMove);
                  document.removeEventListener('mouseup', handlePanEnd);
                };
                
                document.addEventListener('mousemove', handlePanMove);
                document.addEventListener('mouseup', handlePanEnd);
              }
            }}
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setSelectedNode(null);
                setConnectingFrom(null);
              }
            }}
          >
            {nodes.length === 0 ? (
              <div className="h-full flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <Workflow className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                  <p className="text-lg font-medium">Build Your Automation</p>
                  <p className="text-sm">Drag elements from the left panel to get started</p>
                  <div className="mt-6 space-y-2">
                    <button
                      onClick={() => addNode({ type: 'trigger', subtype: 'contact_added', name: 'Contact Added', icon: Users, description: 'When a new contact is added' })}
                      className="block mx-auto px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"
                    >
                      Add Your First Trigger
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="relative h-full">
                {nodes.map(renderNode)}
                
                {/* Connection Lines */}
                <svg className="absolute inset-0 pointer-events-none" style={{ zIndex: 5 }}>
                  {connections.map((connection) => (
                    <g key={connection.id}>
                      <path
                        d={connection.path}
                        stroke={
                          connection.type === 'yes' ? '#10B981' :
                          connection.type === 'no' ? '#EF4444' :
                          '#6B7280'
                        }
                        strokeWidth="2"
                        fill="none"
                        markerEnd="url(#arrowhead)"
                        className="cursor-pointer"
                      />
                      
                      {/* Connection label */}
                      {(connection.type === 'yes' || connection.type === 'no') && (
                        <text
                          x="50%"
                          y="50%"
                          textAnchor="middle"
                          className="text-xs font-medium fill-current pointer-events-none"
                          fill={connection.type === 'yes' ? '#10B981' : '#EF4444'}
                        >
                          {connection.type.toUpperCase()}
                        </text>
                      )}
                    </g>
                  ))}
                  <defs>
                    <marker
                      id="arrowhead"
                      markerWidth="10"
                      markerHeight="7"
                      refX="9"
                      refY="3.5"
                      orient="auto"
                    >
                      <polygon points="0 0, 10 3.5, 0 7" fill="#6B7280" />
                    </marker>
                  </defs>
                </svg>
              </div>
            )}
          </div>
        </div>

        {/* Properties Panel */}
        {selectedNode && (
          <div className="w-80 bg-white border-l border-gray-200 overflow-y-auto flex-shrink-0">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Node Properties</h3>
                <button
                  onClick={() => setSelectedNode(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              
              {(() => {
                const node = nodes.find(n => n.id === selectedNode);
                if (!node) return null;
                
                return (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Node Name</label>
                      <input
                        type="text"
                        value={node.data.name}
                        onChange={(e) => updateNode(node.id, {
                          data: { ...node.data, name: e.target.value }
                        })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                      <textarea
                        value={node.data.description || ''}
                        onChange={(e) => updateNode(node.id, {
                          data: { ...node.data, description: e.target.value }
                        })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        rows={3}
                      />
                    </div>

                    {node.type === 'action' && ['send_email', 'send_sms', 'send_push', 'send_whatsapp'].includes(node.data.subtype) && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Template</label>
                        {node.data.templateName ? (
                          <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="text-sm font-medium text-green-900">{node.data.templateName}</p>
                                <p className="text-xs text-green-700">Template configured</p>
                              </div>
                              <button
                                onClick={() => {
                                  setSelectedActionType(node.data.subtype);
                                  setPendingNodeId(node.id);
                                  setShowTemplateSelector(true);
                                }}
                                className="text-green-600 hover:text-green-800"
                              >
                                <Edit className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        ) : (
                          <button
                            onClick={() => {
                              setSelectedActionType(node.data.subtype);
                              setPendingNodeId(node.id);
                              setShowTemplateSelector(true);
                            }}
                            className="w-full px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                          >
                            Select Template
                          </button>
                        )}
                      </div>
                    )}

                    <div className="bg-blue-50 rounded-lg p-3">
                      <h4 className="text-sm font-medium text-blue-900 mb-2">Node Info</h4>
                      <div className="text-xs text-blue-800 space-y-1">
                        <div>Type: <span className="capitalize">{node.type}</span></div>
                        <div>ID: {node.id}</div>
                        <div>Position: ({Math.round(node.position.x)}, {Math.round(node.position.y)})</div>
                        <div>Outgoing: {Object.values(node.connections).flat().length} connections</div>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        )}
      </div>

      {/* Template Selector Modal */}
      {showTemplateSelector && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl max-w-4xl w-full mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">
                Select {selectedActionType?.replace('send_', '').toUpperCase()} Template
              </h2>
              <button
                onClick={() => setShowTemplateSelector(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                {availableTemplates
                  .filter(template => template.type === selectedActionType?.replace('send_', ''))
                  .map((template) => (
                    <div
                      key={template.id}
                      className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 hover:bg-blue-50 cursor-pointer transition-all group"
                      onClick={() => handleTemplateSelect(template)}
                    >
                      <h3 className="font-medium text-gray-900 group-hover:text-blue-900 mb-2">
                        {template.name}
                      </h3>
                      <p className="text-sm text-gray-600 mb-2">
                        {template.subject || template.content}
                      </p>
                      <span className="text-xs text-blue-600">{template.category}</span>
                    </div>
                  ))}
              </div>

              <div className="border-t border-gray-200 pt-4">
                <button
                  onClick={createNewTemplate}
                  className="w-full flex items-center justify-center px-4 py-3 border-2 border-dashed border-gray-300 text-gray-600 rounded-lg hover:border-blue-300 hover:text-blue-600 transition-all"
                >
                  <Plus className="h-5 w-5 mr-2" />
                  Create New Template
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Test Results Modal */}
      {showTestModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full mx-4">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Workflow Test Results</h2>
              <button
                onClick={() => setShowTestModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>

            <div className="p-6">
              <div className="space-y-4">
                {testResults.map((result, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      result.status === 'success' ? 'bg-green-100' : 'bg-red-100'
                    }`}>
                      {result.status === 'success' ? (
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      ) : (
                        <XCircle className="h-4 w-4 text-red-600" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900 capitalize">{result.type} Node</p>
                      <p className="text-xs text-gray-500">{result.message}</p>
                    </div>
                  </div>
                ))}
                
                {testResults.length === 0 && (
                  <div className="text-center py-8">
                    <TestTube className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">Running workflow tests...</p>
                  </div>
                )}
              </div>
            </div>

            <div className="flex justify-end p-6 border-t border-gray-200">
              <button
                onClick={() => setShowTestModal(false)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AutomationWorkflow;