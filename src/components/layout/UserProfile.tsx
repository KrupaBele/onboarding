import React, { useState } from 'react';
import { useAuthContext } from '../../hooks/useAuth';
import { User, LogOut, Settings, Shield, ChevronDown } from 'lucide-react';
import type { UserRole } from '../../types/auth';

export const UserProfile: React.FC = () => {
  const { authState, logout, switchRole } = useAuthContext();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [showRoleSwitcher, setShowRoleSwitcher] = useState(false);

  if (!authState.user) return null;

  const getRoleColor = (role: UserRole) => {
    switch (role) {
      case 'system_admin': return 'bg-blue-100 text-blue-800';
      case 'compliance_officer': return 'bg-indigo-100 text-indigo-800';
      case 'risk_analyst': return 'bg-cyan-100 text-cyan-800';
      case 'client_user': return 'bg-sky-100 text-sky-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRoleLabel = (role: UserRole) => {
    switch (role) {
      case 'system_admin': return 'System Administrator';
      case 'compliance_officer': return 'Compliance Officer';
      case 'risk_analyst': return 'Risk Analyst';
      case 'client_user': return 'Client User';
      default: return role;
    }
  };

  const roles: UserRole[] = ['system_admin', 'compliance_officer', 'risk_analyst', 'client_user'];

  return (
    <div className="relative">
      <button
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        className="flex items-center space-x-3 p-2 rounded-lg hover:bg-slate-800 transition-colors w-full group"
      >
        <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
          <User className="w-4 h-4 text-white" />
        </div>
        <div className="text-left flex-1">
          <div className="text-sm font-medium text-white truncate">{authState.user.name}</div>
          <div className={`text-xs px-2 py-0.5 rounded-full ${getRoleColor(authState.user.role)} inline-block mt-1`}>
            {getRoleLabel(authState.user.role)}
          </div>
        </div>
        <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
      </button>

      {isDropdownOpen && (
        <div className="absolute bottom-full left-0 mb-2 w-64 bg-slate-800 rounded-lg shadow-lg border border-slate-700 py-2 z-50">
          <div className="px-4 py-3 border-b border-slate-700">
            <div className="text-sm font-medium text-white">{authState.user.name}</div>
            <div className="text-sm text-slate-300">{authState.user.email}</div>
            <div className="text-xs text-slate-400 mt-1">
              {authState.user.department}
            </div>
            {authState.user.contractorInfo && (
              <div className="text-xs text-orange-300 mt-1">
                Contract: {authState.user.contractorInfo.company}
              </div>
            )}
          </div>

          <div className="py-2">
            <button
              onClick={() => setShowRoleSwitcher(!showRoleSwitcher)}
              className="w-full px-4 py-2 text-left text-sm text-white hover:bg-slate-700 flex items-center transition-colors"
            >
              <Shield className="w-4 h-4 mr-3 text-orange-400" />
              Switch Role (Demo)
            </button>

            {showRoleSwitcher && (
              <div className="ml-4 mt-2 space-y-1">
                {roles.map(role => (
                  <button
                    key={role}
                    onClick={() => {
                      switchRole(role);
                      setIsDropdownOpen(false);
                      setShowRoleSwitcher(false);
                    }}
                    className={`block w-full text-left px-4 py-1 text-xs rounded transition-colors ${
                      authState.user?.role === role 
                        ? 'bg-orange-500 text-white' 
                        : 'text-slate-300 hover:bg-slate-600'
                    }`}
                  >
                    {getRoleLabel(role)}
                  </button>
                ))}
              </div>
            )}

            <button
              className="w-full px-4 py-2 text-left text-sm text-white hover:bg-slate-700 flex items-center transition-colors"
            >
              <Settings className="w-4 h-4 mr-3 text-slate-400" />
              Profile Settings
            </button>

            <button
              onClick={() => {
                logout();
                setIsDropdownOpen(false);
              }}
              className="w-full px-4 py-2 text-left text-sm text-red-400 hover:bg-red-900/20 flex items-center transition-colors"
            >
              <LogOut className="w-4 h-4 mr-3" />
              Sign Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
};