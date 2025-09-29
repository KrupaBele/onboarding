import React from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { 
  Users, Settings, Calendar, Link, History, Scale, 
  Mail, Database, Sliders, Shield, Palette, Activity 
} from 'lucide-react';
import { useAuthContext } from '../../hooks/useAuth';

const menuItems = [
  { id: 'users', label: 'User Management', icon: Users },
  { id: 'preferences', label: 'System Preferences', icon: Settings },
  { id: 'calendar', label: 'Compliance Calendar', icon: Calendar },
  { id: 'integration', label: 'Integration', icon: Link },
  { id: 'audit', label: 'Audit Logs', icon: History },
  { id: 'legal', label: 'Legal Framework', icon: Scale },
  { id: 'email', label: 'Email Settings', icon: Mail },
  { id: 'backup', label: 'Backup & Restore', icon: Database },
  { id: 'customization', label: 'Customization', icon: Sliders },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'theme', label: 'Theme & UI', icon: Palette },
  { id: 'health', label: 'System Health', icon: Activity }
];

export const SettingsLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { authState } = useAuthContext();
  const currentSection = location.pathname.split('/').pop() || 'users';

  const handleSectionChange = (section: string) => {
    navigate(`/settings/${section}`);
  };

  // Filter menu items based on user role
  const getAccessibleMenuItems = () => {
    if (authState.user?.role === 'system_admin') {
      return menuItems;
    }
    
    if (authState.user?.role === 'compliance_officer') {
      // Compliance officers only get limited settings access
      return menuItems.filter(item => 
        ['preferences', 'calendar', 'email', 'legal'].includes(item.id)
      );
    }
    
    return [];
  };

  const accessibleMenuItems = getAccessibleMenuItems();
  return (
    <div className="h-full bg-gray-50">
      <div className="bg-white border-b">
        <div className="px-6 py-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Settings</h2>
          <div className="flex space-x-2 overflow-x-auto pb-2">
            {accessibleMenuItems.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => handleSectionChange(id)}
                className={`flex items-center whitespace-nowrap px-4 py-2 rounded-lg transition-colors ${
                  currentSection === id
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Icon className="w-5 h-5 mr-2" />
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="p-6 overflow-auto">
        <Outlet />
      </div>
    </div>
  );
};