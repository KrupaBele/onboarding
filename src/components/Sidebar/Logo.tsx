import React from 'react';
import { Shield } from 'lucide-react';

interface LogoProps {
  collapsed?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ collapsed = false }) => (
  <div className={`flex items-center p-6 border-b border-slate-700 ${collapsed ? 'justify-center' : ''}`}>
    <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
      <Shield className="w-5 h-5 text-white" />
    </div>
    {!collapsed && (
      <div className="ml-3">
        <h1 className="text-lg font-bold text-white">ComplianceHub</h1>
        <p className="text-xs text-slate-400">Compliance Management</p>
      </div>
    )}
  </div>
);