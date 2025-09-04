import React from 'react';
import { Workflow } from 'lucide-react';
import AutomationWorkflow from '../user/automation/AutomationWorkflow';

const AdminAutomation = () => {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Admin Automation</h1>
        <p className="mt-2 text-gray-600">Create and manage platform-wide automation workflows</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden" style={{ height: 'calc(100vh - 200px)' }}>
        <AutomationWorkflow />
      </div>
    </div>
  );
};

export default AdminAutomation;