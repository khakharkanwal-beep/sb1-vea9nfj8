import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import AdminSidebar from './AdminSidebar';
import AdminOverview from './AdminOverview';
import AdminSettings from './AdminSettings';
import AdminUsers from './AdminUsers';
import AdminPricing from './AdminPricing';
import AdminIntegrations from './AdminIntegrations';
import AdminCMS from './AdminCMS';
import AdminPayments from './AdminPayments';
import AdminSequences from './AdminSequences';
import AdminAutomation from './AdminAutomation';
import AdminTemplates from './AdminTemplates';
import AdminContacts from './AdminContacts';
import HomepageEditor from './HomepageEditor';
import UserCampaigns from '../user/UserCampaigns';
import UserSequences from '../user/UserSequences';
import UserLeads from '../user/UserLeads';
import UserAnalytics from '../user/UserAnalytics';
import AutomationWorkflow from '../user/automation/AutomationWorkflow';

const AdminDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, isAdmin } = useAuth();

  console.log('AdminDashboard - User:', user);
  console.log('AdminDashboard - IsAdmin:', isAdmin);

  if (!user || !isAdmin) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Access Denied</h1>
          <p className="text-gray-600">You need admin privileges to access this area.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <AdminSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <main className="flex-1 relative overflow-y-auto focus:outline-none">
          <div className="py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <Routes>
                <Route path="/" element={<AdminOverview />} />
                <Route path="/users" element={<AdminUsers />} />
                <Route path="/contacts" element={<AdminContacts />} />
                <Route path="/campaigns" element={<UserCampaigns />} />
                <Route path="/sequences" element={<UserSequences />} />
                <Route path="/leads" element={<UserLeads />} />
                <Route path="/automation" element={<AutomationWorkflow />} />
                <Route path="/analytics" element={<UserAnalytics />} />
                <Route path="/pricing" element={<AdminPricing />} />
                <Route path="/sequences" element={<AdminSequences />} />
                <Route path="/automation" element={<AdminAutomation />} />
                <Route path="/templates" element={<AdminTemplates />} />
                <Route path="/integrations" element={<AdminIntegrations />} />
                <Route path="/settings" element={<AdminSettings />} />
                <Route path="/cms" element={<AdminCMS />} />
                <Route path="/payments" element={<AdminPayments />} />
                <Route path="/homepage" element={
                  <div className="h-full">
                    <HomepageEditor />
                  </div>
                } />
              </Routes>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;