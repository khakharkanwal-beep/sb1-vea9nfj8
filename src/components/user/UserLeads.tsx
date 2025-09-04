import React, { useState } from 'react';
import { useIntegrations } from '../../context/IntegrationContext';
import { useAuth } from '../../context/AuthContext';
import { 
  Users, Phone, Mail, Star, TrendingUp, Clock, Filter, Search, 
  Plus, Edit, Trash2, PhoneCall, MessageSquare, Calendar, 
  User, Building, MapPin, DollarSign, Target, Zap, Bot,
  CheckCircle, XCircle, AlertCircle, MoreHorizontal
} from 'lucide-react';

const UserLeads = () => {
  const { trackEvent } = useIntegrations();
  const { user, hasPermission } = useAuth();
  const [leads] = useState([
    {
      id: 1,
      name: 'John Smith',
      email: 'john.smith@techcorp.com',
      phone: '+1 (555) 123-4567',
      company: 'TechCorp Inc.',
      position: 'CTO',
      location: 'San Francisco, CA',
      source: 'Website Form',
      score: 92,
      status: 'Hot',
      value: 25000,
      lastActivity: '2 hours ago',
      assignedTo: 'Sarah Johnson',
      tags: ['Enterprise', 'Decision Maker'],
      notes: 'Interested in enterprise plan, scheduled demo for next week',
      created: '2024-01-15'
    },
    {
      id: 2,
      name: 'Emily Davis',
      email: 'emily@startupxyz.com',
      phone: '+1 (555) 987-6543',
      company: 'StartupXYZ',
      position: 'Marketing Director',
      location: 'Austin, TX',
      source: 'LinkedIn',
      score: 78,
      status: 'Warm',
      value: 12000,
      lastActivity: '1 day ago',
      assignedTo: 'Mike Wilson',
      tags: ['SMB', 'Marketing'],
      notes: 'Needs pricing information for team of 20',
      created: '2024-01-14'
    },
    {
      id: 3,
      name: 'Robert Chen',
      email: 'r.chen@globaltech.com',
      phone: '+1 (555) 456-7890',
      company: 'GlobalTech Solutions',
      position: 'VP Sales',
      location: 'New York, NY',
      source: 'Referral',
      score: 85,
      status: 'Hot',
      value: 45000,
      lastActivity: '30 minutes ago',
      assignedTo: 'Sarah Johnson',
      tags: ['Enterprise', 'Referral'],
      notes: 'Referred by existing customer, very interested',
      created: '2024-01-13'
    },
    {
      id: 4,
      name: 'Lisa Anderson',
      email: 'lisa@innovateco.com',
      phone: '+1 (555) 321-0987',
      company: 'InnovateCo',
      position: 'CEO',
      location: 'Seattle, WA',
      source: 'Trade Show',
      score: 65,
      status: 'Cold',
      value: 8000,
      lastActivity: '3 days ago',
      assignedTo: 'Unassigned',
      tags: ['Startup', 'CEO'],
      notes: 'Met at trade show, follow up needed',
      created: '2024-01-12'
    }
  ]);

  const [salesTeam] = useState([
    { id: 1, name: 'Sarah Johnson', role: 'Senior Sales Rep', leads: 15, calls: 45 },
    { id: 2, name: 'Mike Wilson', role: 'Sales Rep', leads: 12, calls: 38 },
    { id: 3, name: 'David Brown', role: 'Sales Manager', leads: 8, calls: 25 }
  ]);

  const [selectedLeads, setSelectedLeads] = useState([]);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [showCallModal, setShowCallModal] = useState(false);
  const [selectedLead, setSelectedLead] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredLeads = leads.filter(lead => {
    const matchesSearch = lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lead.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lead.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || lead.status.toLowerCase() === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600 bg-green-100';
    if (score >= 60) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'hot': return 'bg-red-100 text-red-800';
      case 'warm': return 'bg-yellow-100 text-yellow-800';
      case 'cold': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleLeadSelect = (leadId) => {
    setSelectedLeads(prev => 
      prev.includes(leadId) 
        ? prev.filter(id => id !== leadId)
        : [...prev, leadId]
    );
  };

  const handleBulkAssign = (salesRepId) => {
    console.log('Assigning leads', selectedLeads, 'to', salesRepId);
    setSelectedLeads([]);
    setShowAssignModal(false);
  };

  const handleCall = (lead) => {
    setSelectedLead(lead);
    setShowCallModal(true);
  };

  const initiateCall = (platform) => {
    console.log(`Initiating ${platform} call to ${selectedLead?.name}`);
    setShowCallModal(false);
  };

  const generateAIScore = async (leadId) => {
    // Simulate AI scoring
    console.log('Generating AI score for lead', leadId);
    
    // Track AI scoring event
    trackEvent('ai_lead_scoring', {
      lead_id: leadId,
      previous_score: leads.find(l => l.id === leadId)?.score,
      new_score: Math.floor(Math.random() * 100)
    });
    
    await new Promise(resolve => setTimeout(resolve, 1000));
  };

  return (
    <div>
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Leads</h1>
            <p className="mt-2 text-gray-600">Manage and track your sales leads with AI-powered scoring</p>
          </div>
          <div className="flex space-x-2">
            {selectedLeads.length > 0 && (
              hasPermission('leads.edit') && (
                <button
                  onClick={() => setShowAssignModal(true)}
                  className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  <User className="h-4 w-4 mr-2" />
                  Assign ({selectedLeads.length})
                </button>
              )
            )}
            {hasPermission('leads.create') && (
              <button className="flex items-center px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all duration-200">
                <Plus className="h-4 w-4 mr-2" />
                Add Lead
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Lead Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Total Leads</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{leads.length}</p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-blue-100">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Hot Leads</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {leads.filter(l => l.status === 'Hot').length}
              </p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-red-100">
              <TrendingUp className="h-6 w-6 text-red-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Avg. Score</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {Math.round(leads.reduce((sum, l) => sum + l.score, 0) / leads.length)}
              </p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-green-100">
              <Star className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Pipeline Value</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                ${(leads.reduce((sum, l) => sum + l.value, 0) / 1000).toFixed(0)}K
              </p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-purple-100">
              <DollarSign className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Unassigned</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {leads.filter(l => l.assignedTo === 'Unassigned').length}
              </p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-orange-100">
              <AlertCircle className="h-6 w-6 text-orange-600" />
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
                placeholder="Search leads..."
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
              <option value="hot">Hot</option>
              <option value="warm">Warm</option>
              <option value="cold">Cold</option>
            </select>
            
            <button className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <Filter className="h-4 w-4 mr-2" />
              More Filters
            </button>
          </div>
        </div>
      </div>

      {/* Leads Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left">
                  <input
                    type="checkbox"
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedLeads(filteredLeads.map(l => l.id));
                      } else {
                        setSelectedLeads([]);
                      }
                    }}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Lead
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Company
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Score
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Value
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Assigned To
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredLeads.map((lead) => (
                <tr key={lead.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input
                      type="checkbox"
                      checked={selectedLeads.includes(lead.id)}
                      onChange={() => handleLeadSelect(lead.id)}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 bg-gray-300 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-gray-600">
                          {lead.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{lead.name}</div>
                        <div className="text-sm text-gray-500">{lead.email}</div>
                        <div className="text-sm text-gray-500">{lead.phone}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{lead.company}</div>
                    <div className="text-sm text-gray-500">{lead.position}</div>
                    <div className="text-sm text-gray-500 flex items-center">
                      <MapPin className="h-3 w-3 mr-1" />
                      {lead.location}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getScoreColor(lead.score)}`}>
                        {lead.score}
                      </span>
                      <button
                        onClick={() => generateAIScore(lead.id)}
                        className="text-purple-600 hover:text-purple-800"
                        title="Regenerate AI Score"
                      >
                        <Bot className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(lead.status)}`}>
                      {lead.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    ${lead.value.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {lead.assignedTo === 'Unassigned' ? (
                        <span className="text-orange-600 font-medium">Unassigned</span>
                      ) : (
                        lead.assignedTo
                      )}
                    </div>
                    <div className="text-sm text-gray-500">{lead.lastActivity}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleCall(lead)}
                        className="text-green-600 hover:text-green-900"
                        title="Call Lead"
                      >
                        <PhoneCall className="h-4 w-4" />
                      </button>
                      <button className="text-blue-600 hover:text-blue-900" title="Send Email">
                        <Mail className="h-4 w-4" />
                      </button>
                      <button className="text-purple-600 hover:text-purple-900" title="Send SMS">
                        <MessageSquare className="h-4 w-4" />
                      </button>
                      <button className="text-gray-600 hover:text-gray-900" title="Schedule Meeting">
                        <Calendar className="h-4 w-4" />
                      </button>
                      <button className="text-gray-600 hover:text-gray-900" title="More Actions">
                        <MoreHorizontal className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Assign Modal */}
      {showAssignModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl max-w-md w-full mx-4">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Assign Leads</h2>
              <button
                onClick={() => setShowAssignModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>

            <div className="p-6">
              <p className="text-gray-600 mb-4">
                Assign {selectedLeads.length} selected lead{selectedLeads.length > 1 ? 's' : ''} to:
              </p>
              
              <div className="space-y-3">
                {salesTeam.map((rep) => (
                  <button
                    key={rep.id}
                    onClick={() => handleBulkAssign(rep.id)}
                    className="w-full p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-all text-left"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-gray-900">{rep.name}</div>
                        <div className="text-sm text-gray-500">{rep.role}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-900">{rep.leads} leads</div>
                        <div className="text-sm text-gray-500">{rep.calls} calls</div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Call Modal */}
      {showCallModal && selectedLead && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl max-w-md w-full mx-4">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Call {selectedLead.name}</h2>
              <button
                onClick={() => setShowCallModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>

            <div className="p-6">
              <div className="mb-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="h-12 w-12 bg-gray-300 rounded-full flex items-center justify-center">
                    <span className="text-lg font-medium text-gray-600">
                      {selectedLead.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{selectedLead.name}</div>
                    <div className="text-sm text-gray-500">{selectedLead.company}</div>
                    <div className="text-sm text-gray-500">{selectedLead.phone}</div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-medium text-gray-900 mb-3">Choose calling platform:</h3>
                
                <button
                  onClick={() => initiateCall('voiso')}
                  className="w-full p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-all text-left"
                >
                  <div className="flex items-center space-x-3">
                    <PhoneCall className="h-6 w-6 text-blue-600" />
                    <div>
                      <div className="font-medium text-gray-900">Voiso</div>
                      <div className="text-sm text-gray-500">Cloud-based calling platform</div>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => initiateCall('twilio')}
                  className="w-full p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-all text-left"
                >
                  <div className="flex items-center space-x-3">
                    <Phone className="h-6 w-6 text-red-600" />
                    <div>
                      <div className="font-medium text-gray-900">Twilio Voice</div>
                      <div className="text-sm text-gray-500">Programmable voice calls</div>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => initiateCall('system')}
                  className="w-full p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-all text-left"
                >
                  <div className="flex items-center space-x-3">
                    <PhoneCall className="h-6 w-6 text-green-600" />
                    <div>
                      <div className="font-medium text-gray-900">System Dialer</div>
                      <div className="text-sm text-gray-500">Use default system dialer</div>
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserLeads;