import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  Zap, BarChart3, Users, Mail, Workflow, Plug, ChevronLeft, ChevronRight,
  LogOut, Menu, X, Target, List, UserCheck, FileText, 
  GitBranch, Bell, MessageSquare, Phone
} from 'lucide-react';

interface UserSidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean) => void;
}

const UserSidebar: React.FC<UserSidebarProps> = ({ sidebarOpen, setSidebarOpen, sidebarCollapsed, setSidebarCollapsed }) => {
  const location = useLocation();
  const { logout, user, canAccessSection } = useAuth();

  const navigation = [
    { name: 'Overview', href: '/dashboard', icon: BarChart3, section: 'dashboard' },
    { name: 'Campaigns', href: '/dashboard/campaigns', icon: Mail, section: 'campaigns' },
    { name: 'Sequences', href: '/dashboard/sequences', icon: GitBranch, section: 'sequences' },
    { name: 'Lists', href: '/dashboard/lists', icon: List, section: 'lists' },
    { name: 'Templates', href: '/dashboard/templates', icon: FileText, section: 'templates' },
    { name: 'Contacts', href: '/dashboard/contacts', icon: Users, section: 'contacts' },
    { name: 'Leads', href: '/dashboard/leads', icon: UserCheck, section: 'leads' },
    { name: 'Automation', href: '/dashboard/automation', icon: Workflow, section: 'automation' },
    { name: 'Integrations', href: '/dashboard/integrations', icon: Plug, section: 'integrations' },
    { name: 'Analytics', href: '/dashboard/analytics', icon: Target, section: 'analytics' },
  ].filter(item => canAccessSection(item.section));

  const isActive = (path: string) => {
    if (path === '/dashboard') {
      return location.pathname === '/dashboard' || location.pathname === '/dashboard/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 flex z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        >
          <div className="fixed inset-0 bg-gray-600 bg-opacity-75" />
        </div>
      )}

      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } fixed inset-y-0 left-0 z-50 ${sidebarCollapsed ? 'w-16' : 'w-64'} bg-white shadow-lg transform transition-all duration-300 ease-in-out md:translate-x-0 md:static md:inset-0`}
      >
        <div className="flex items-center justify-between h-16 px-6 bg-gradient-to-r from-blue-600 to-purple-600">
          <div className={`flex items-center space-x-2 ${sidebarCollapsed ? 'justify-center' : ''}`}>
            <Zap className="h-8 w-8 text-white" />
            {!sidebarCollapsed && (
              <span className="text-xl font-bold text-white">RetentionPro</span>
            )}
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="md:hidden text-white hover:bg-white/10 p-1 rounded"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Collapse/Expand Button - Desktop Only */}
        <div className="hidden md:block absolute -right-3 top-20 z-10">
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="bg-white border border-gray-200 rounded-full p-1.5 shadow-md hover:shadow-lg transition-all duration-200"
          >
            {sidebarCollapsed ? (
              <ChevronRight className="h-4 w-4 text-gray-600" />
            ) : (
              <ChevronLeft className="h-4 w-4 text-gray-600" />
            )}
          </button>
        </div>
        {/* User Info */}
        <div className={`px-6 py-4 border-b border-gray-200 ${sidebarCollapsed ? 'px-2' : ''}`}>
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 bg-gray-300 rounded-full flex items-center justify-center">
              <span className="text-sm font-medium text-gray-600">
                {user?.name?.split(' ').map(n => n[0]).join('') || 'U'}
              </span>
            </div>
            {!sidebarCollapsed && (
            <div>
              <p className="text-sm font-medium text-gray-900">{user?.name || 'User'}</p>
              <p className="text-xs text-gray-500">{user?.email}</p>
              {user?.teamRole && (
                <p className="text-xs text-blue-600 capitalize">
                  {user.teamRole.level} - {user.teamRole.department}
                </p>
              )}
              {user?.role !== 'user' && (
                <span className="inline-flex px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full capitalize">
                  {user.role.replace('_', ' ')}
                </span>
              )}
            </div>
            )}
          </div>
        </div>

        <nav className="mt-8 px-4">
          <div className="space-y-2">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`${
                  isActive(item.href)
                    ? 'bg-blue-50 text-blue-600 border-blue-200'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 border-transparent'
                } group flex items-center ${sidebarCollapsed ? 'justify-center px-2' : 'px-3'} py-2 text-sm font-medium rounded-lg border transition-colors duration-200`}
                onClick={() => setSidebarOpen(false)}
                title={sidebarCollapsed ? item.name : ''}
              >
                <item.icon
                  className={`${
                    isActive(item.href) ? 'text-blue-500' : 'text-gray-400 group-hover:text-gray-500'
                  } ${sidebarCollapsed ? '' : 'mr-3'} h-5 w-5`}
                />
                {!sidebarCollapsed && item.name}
              </Link>
            ))}
          </div>
        </nav>

        <div className={`absolute bottom-4 ${sidebarCollapsed ? 'left-2 right-2' : 'left-4 right-4'}`}>
          <button
            onClick={logout}
            className={`w-full flex items-center ${sidebarCollapsed ? 'justify-center px-2' : 'px-3'} py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-lg transition-colors duration-200`}
            title={sidebarCollapsed ? 'Sign Out' : ''}
          >
            <LogOut className={`${sidebarCollapsed ? '' : 'mr-3'} h-5 w-5 text-gray-400`} />
            {!sidebarCollapsed && 'Sign Out'}
          </button>
        </div>
      </div>

      {/* Mobile menu button */}
      <div className="md:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setSidebarOpen(true)}
          className="bg-white p-2 rounded-lg shadow-lg text-gray-600 hover:text-gray-900"
        >
          <Menu className="h-6 w-6" />
        </button>
      </div>
    </>
  );
};

export default UserSidebar;