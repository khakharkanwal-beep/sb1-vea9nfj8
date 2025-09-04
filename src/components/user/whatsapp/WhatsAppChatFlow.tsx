import React, { useState } from 'react';
import { 
  ArrowLeft, Save, Play, Plus, Trash2, Edit, Bot, MessageCircle,
  Clock, GitBranch, Target, Users, Settings, Zap, CheckCircle,
  X, Move, Copy, Eye, Phone, Mail, ShoppingCart, Star, Heart,
  ThumbsUp, Calendar, Package, CreditCard, Gift, Crown, AlertCircle
} from 'lucide-react';

interface ChatFlowNode {
  id: string;
  type: 'trigger' | 'message' | 'condition' | 'action' | 'delay';
  position: { x: number; y: number };
  data: any;
  connections: string[];
}

interface WhatsAppChatFlowProps {
  onBack: () => void;
  onSave: (flowData: any) => void;
  existingFlow?: any;
}

const WhatsAppChatFlow: React.FC<WhatsAppChatFlowProps> = ({ onBack, onSave, existingFlow }) => {
  const [flowName, setFlowName] = useState(existingFlow?.name || '');
  const [flowDescription, setFlowDescription] = useState(existingFlow?.description || '');
  const [nodes, setNodes] = useState<ChatFlowNode[]>([
    {
      id: 'trigger-1',
      type: 'trigger',
      position: { x: 100, y: 100 },
      data: {
        triggerType: 'keyword',
        keywords: ['help', 'support'],
        name: 'Help Keywords',
        configured: true
      },
      connections: []
    }
  ]);

  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [connectingFrom, setConnectingFrom] = useState<string | null>(null);

  const nodeTypes = [
    {
      category: 'Triggers',
      nodes: [
        { type: 'trigger', subtype: 'keyword', name: 'Keyword Trigger', icon: Target, description: 'Trigger on specific keywords' },
        { type: 'trigger', subtype: 'welcome', name: 'Welcome Message', icon: Users, description: 'First message to new contacts' },
        { type: 'trigger', subtype: 'button_click', name: 'Button Click', icon: Target, description: 'When user clicks a button' }
      ]
    },
    {
      category: 'Messages',
      nodes: [
        { type: 'message', subtype: 'text', name: 'Text Message', icon: MessageCircle, description: 'Send text message' },
        { type: 'message', subtype: 'media', name: 'Media Message', icon: Package, description: 'Send image/video/document' },
        { type: 'message', subtype: 'interactive', name: 'Interactive Message', icon: Target, description: 'Message with buttons/lists' },
        { type: 'message', subtype: 'template', name: 'Template Message', icon: Star, description: 'Use approved template' }
      ]
    },
    {
      category: 'Logic',
      nodes: [
        { type: 'condition', subtype: 'if_then', name: 'Condition', icon: GitBranch, description: 'Branch based on conditions' },
        { type: 'delay', subtype: 'wait', name: 'Delay', icon: Clock, description: 'Wait before next step' }
      ]
    },
    {
      category: 'Actions',
      nodes: [
        { type: 'action', subtype: 'add_tag', name: 'Add Tag', icon: Target, description: 'Tag the contact' },
        { type: 'action', subtype: 'transfer_human', name: 'Transfer to Human', icon: Users, description: 'Hand over to human agent' },
        { type: 'action', subtype: 'end_flow', name: 'End Flow', icon: CheckCircle, description: 'End the conversation flow' }
      ]
    }
  ];

  const addNode = (nodeType: any, position?: { x: number; y: number }) => {
    const newNode: ChatFlowNode = {
      id: `${nodeType.type}-${Date.now()}`,
      type: nodeType.type,
      position: position || { x: 200, y: nodes.length * 150 + 100 },
      data: {
        ...nodeType,
        configured: false
      },
      connections: []
    };

    setNodes([...nodes, newNode]);
  };

  const updateNode = (nodeId: string, updates: Partial<ChatFlowNode>) => {
    setNodes(nodes.map(node => 
      node.id === nodeId ? { ...node, ...updates } : node
    ));
  };

  const deleteNode = (nodeId: string) => {
    setNodes(nodes.filter(node => node.id !== nodeId));
  };

  const connectNodes = (sourceId: string, targetId: string) => {
    if (sourceId === targetId) return;
    
    updateNode(sourceId, {
      connections: [...(nodes.find(n => n.id === sourceId)?.connections || []), targetId]
    });
  };

  const handleNodeClick = (nodeId: string) => {
    if (connectingFrom && connectingFrom !== nodeId) {
      connectNodes(connectingFrom, nodeId);
      setConnectingFrom(null);
    } else {
      setSelectedNode(nodeId);
    }
  };

  const renderNode = (node: ChatFlowNode) => {
    const IconComponent = node.data.icon;
    const isSelected = selectedNode === node.id;
    const isConnecting = connectingFrom === node.id;

    return (
      <div
        key={node.id}
        className={`absolute bg-white rounded-xl shadow-lg border-2 transition-all duration-200 cursor-pointer ${
          isSelected ? 'border-green-500 shadow-xl' : 
          isConnecting ? 'border-orange-500 shadow-lg' :
          'border-gray-200 hover:border-gray-300'
        }`}
        style={{
          left: node.position.x,
          top: node.position.y,
          width: '280px',
          minHeight: '120px'
        }}
        onClick={() => handleNodeClick(node.id)}
      >
        {/* Connection Points */}
        {node.type !== 'trigger' && (
          <div className="absolute -left-2 top-1/2 transform -translate-y-1/2">
            <div className="w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow-sm"></div>
          </div>
        )}
        
        <div className="absolute -right-2 top-1/2 transform -translate-y-1/2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setConnectingFrom(connectingFrom === node.id ? null : node.id);
            }}
            className={`w-4 h-4 rounded-full border-2 border-white shadow-sm ${
              isConnecting ? 'bg-orange-500' : 'bg-gray-400 hover:bg-green-500'
            }`}
          />
        </div>

        <div className="p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 bg-green-100 rounded-lg flex items-center justify-center">
                <IconComponent className="h-5 w-5 text-green-600" />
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
            {node.type === 'trigger' && node.data.subtype === 'keyword' && (
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Keywords</label>
                <input
                  type="text"
                  placeholder="help, support, question"
                  className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                  defaultValue={node.data.keywords?.join(', ') || ''}
                  onChange={(e) => updateNode(node.id, {
                    data: { ...node.data, keywords: e.target.value.split(',').map(k => k.trim()) }
                  })}
                />
              </div>
            )}

            {node.type === 'message' && (
              <div className="space-y-2">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Message Text</label>
                  <textarea
                    placeholder="Enter your WhatsApp message..."
                    className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                    rows={3}
                    defaultValue={node.data.text || ''}
                    onChange={(e) => updateNode(node.id, {
                      data: { ...node.data, text: e.target.value, configured: !!e.target.value }
                    })}
                  />
                </div>
                
                {node.data.subtype === 'interactive' && (
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Button Text</label>
                    <input
                      type="text"
                      placeholder="Button text"
                      className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                      defaultValue={node.data.buttonText || ''}
                      onChange={(e) => updateNode(node.id, {
                        data: { ...node.data, buttonText: e.target.value }
                      })}
                    />
                  </div>
                )}
              </div>
            )}

            {node.type === 'condition' && (
              <div className="space-y-2">
                <select className="w-full px-2 py-1 border border-gray-300 rounded text-sm">
                  <option>User replied with keyword</option>
                  <option>Button clicked</option>
                  <option>Time of day</option>
                  <option>User has tag</option>
                  <option>Custom field equals</option>
                </select>
                <input
                  type="text"
                  placeholder="Condition value"
                  className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                />
              </div>
            )}

            {node.type === 'delay' && (
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  placeholder="Amount"
                  className="px-2 py-1 border border-gray-300 rounded text-sm"
                  defaultValue="1"
                />
                <select className="px-2 py-1 border border-gray-300 rounded text-sm">
                  <option>Minutes</option>
                  <option>Hours</option>
                  <option>Days</option>
                </select>
              </div>
            )}

            {node.type === 'action' && node.data.subtype === 'add_tag' && (
              <input
                type="text"
                placeholder="Tag name"
                className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
              />
            )}
          </div>

          {node.data.configured && (
            <div className="mt-2 flex items-center space-x-1 text-green-600">
              <CheckCircle className="h-3 w-3" />
              <span className="text-xs">Configured</span>
            </div>
          )}
        </div>
      </div>
    );
  };

  const saveFlow = () => {
    const flowData = {
      name: flowName,
      description: flowDescription,
      nodes,
      triggers: nodes.filter(n => n.type === 'trigger').map(n => n.data.keywords || []).flat(),
      steps: nodes.length,
      status: 'draft'
    };
    onSave(flowData);
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={onBack}
              className="flex items-center text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to WhatsApp Marketing
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">WhatsApp Chat Flow Builder</h1>
              <p className="text-sm text-gray-500">Create automated conversation flows</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
              <Eye className="h-4 w-4 mr-2" />
              Preview
            </button>
            <button
              onClick={saveFlow}
              className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              <Save className="h-4 w-4 mr-2" />
              Save Flow
            </button>
          </div>
        </div>
      </div>

      {/* Flow Settings */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Flow Name</label>
            <input
              type="text"
              value={flowName}
              onChange={(e) => setFlowName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              placeholder="Enter flow name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <input
              type="text"
              value={flowDescription}
              onChange={(e) => setFlowDescription(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              placeholder="Describe this chat flow"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-1">
        {/* Node Palette */}
        <div className="w-80 bg-white border-r border-gray-200 overflow-y-auto">
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Chat Flow Elements</h2>
            
            {connectingFrom && (
              <div className="mb-4 p-3 bg-orange-50 border border-orange-200 rounded-lg">
                <p className="text-sm text-orange-800 font-medium">
                  🔗 Click on another node to connect them
                </p>
              </div>
            )}

            {nodeTypes.map((category) => (
              <div key={category.category} className="mb-6">
                <h3 className="text-sm font-medium text-gray-700 mb-3">{category.category}</h3>
                <div className="space-y-2">
                  {category.nodes.map((nodeType) => (
                    <div
                      key={`${nodeType.type}-${nodeType.subtype}`}
                      className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:border-green-300 hover:bg-green-50 transition-all group"
                      onClick={() => addNode(nodeType)}
                    >
                      <div className="h-10 w-10 bg-green-100 rounded-xl flex items-center justify-center mr-3 group-hover:scale-110 transition-transform">
                        <nodeType.icon className="h-5 w-5 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{nodeType.name}</p>
                        <p className="text-xs text-gray-500">{nodeType.description}</p>
                      </div>
                      <Plus className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* WhatsApp Message Examples */}
            <div className="mt-8 p-4 bg-green-50 rounded-lg">
              <h4 className="text-sm font-medium text-green-900 mb-3">💡 Chat Flow Ideas</h4>
              <ul className="text-sm text-green-800 space-y-2">
                <li>• Customer support with FAQ responses</li>
                <li>• Product recommendation based on preferences</li>
                <li>• Order status updates and tracking</li>
                <li>• Appointment booking and reminders</li>
                <li>• Lead qualification and scoring</li>
                <li>• Feedback collection and surveys</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Canvas */}
        <div className="flex-1 relative bg-gray-100 overflow-hidden">
          <div className="absolute inset-0 p-6">
            {nodes.length === 0 ? (
              <div className="h-full flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <Bot className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                  <p className="text-lg font-medium">Build Your Chat Flow</p>
                  <p className="text-sm">Drag elements from the left panel to get started</p>
                </div>
              </div>
            ) : (
              <div className="relative h-full">
                {nodes.map(renderNode)}
                
                {/* Connection Lines */}
                <svg className="absolute inset-0 pointer-events-none" style={{ zIndex: 1 }}>
                  {nodes.map(node => 
                    node.connections.map(targetId => {
                      const targetNode = nodes.find(n => n.id === targetId);
                      if (!targetNode) return null;
                      
                      const startX = node.position.x + 280;
                      const startY = node.position.y + 60;
                      const endX = targetNode.position.x;
                      const endY = targetNode.position.y + 60;
                      
                      return (
                        <line
                          key={`${node.id}-${targetId}`}
                          x1={startX}
                          y1={startY}
                          x2={endX}
                          y2={endY}
                          stroke="#10B981"
                          strokeWidth="2"
                          markerEnd="url(#arrowhead)"
                        />
                      );
                    })
                  )}
                  <defs>
                    <marker
                      id="arrowhead"
                      markerWidth="10"
                      markerHeight="7"
                      refX="9"
                      refY="3.5"
                      orient="auto"
                    >
                      <polygon points="0 0, 10 3.5, 0 7" fill="#10B981" />
                    </marker>
                  </defs>
                </svg>
              </div>
            )}
          </div>
        </div>

        {/* Node Settings Panel */}
        {selectedNode && (
          <div className="w-80 bg-white border-l border-gray-200 overflow-y-auto">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Node Settings</h3>
              {/* Node-specific settings would go here */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Node Name</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    defaultValue={nodes.find(n => n.id === selectedNode)?.data.name || ''}
                  />
                </div>
                
                <div className="bg-green-50 rounded-lg p-4">
                  <h4 className="text-sm font-medium text-green-900 mb-2">WhatsApp Guidelines</h4>
                  <ul className="text-xs text-green-800 space-y-1">
                    <li>• Keep messages under 1600 characters</li>
                    <li>• Use approved templates for marketing</li>
                    <li>• Include opt-out instructions</li>
                    <li>• Respect user preferences and timing</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WhatsAppChatFlow;