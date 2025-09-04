import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import UserSidebar from './UserSidebar';
import UserOverview from './UserOverview';
import UserCampaigns from './UserCampaigns';
import UserContacts from './UserContacts';
import UserIntegrations from './UserIntegrations';
import UserAnalytics from './UserAnalytics';
import AutomationWorkflow from './automation/AutomationWorkflow';
import UserSequences from './UserSequences';
import UserLeads from './UserLeads';
import TemplateBuilder from './TemplateBuilder';
import UserLists from './UserLists';
import WhatsAppMarketing from './whatsapp/WhatsAppMarketing';

const UserDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      <UserSidebar 
        sidebarOpen={sidebarOpen} 
        setSidebarOpen={setSidebarOpen}
        sidebarCollapsed={sidebarCollapsed}
        setSidebarCollapsed={setSidebarCollapsed}
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <main className="flex-1 relative overflow-y-auto focus:outline-none">
          <div className="py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Routes>
            <Route path="/" element={
              <div className="py-6">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <UserOverview />
                </div>
              </div>
            } />
            <Route path="/campaigns" element={
              <div className="py-6">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <UserCampaigns />
                </div>
              </div>
            } />
            <Route path="/sequences" element={
              <div className="py-6">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <UserSequences />
                </div>
              </div>
            } />
            <Route path="/lists" element={
              <div className="py-6">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <UserLists />
                </div>
              </div>
            } />
            <Route path="/templates" element={
              <div className="py-6">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <TemplateBuilder />
                </div>
              </div>
            } />
            <Route path="/contacts" element={
              <div className="py-6">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <UserContacts />
                </div>
              </div>
            } />
            <Route path="/leads" element={
              <div className="py-6">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <UserLeads />
                </div>
              </div>
            } />
            <Route path="/automation" element={<AutomationWorkflow />} />
            <Route path="/integrations" element={
              <div className="py-6">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <UserIntegrations />
                </div>
              </div>
            } />
            <Route path="/analytics" element={
              <div className="py-6">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <UserAnalytics />
                </div>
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

export default UserDashboard;