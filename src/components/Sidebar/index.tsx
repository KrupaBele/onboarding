import React, { useState } from 'react';
import { LayoutDashboard, Users, FileText, Bell, Settings, Calendar, BarChart2, HelpCircle, ChevronLeft, ClipboardList, Bot, File as FileEdit, LayoutGrid as Layout, FileCheck, SendHorizontal, CreditCard, Download, UserPlus } from 'lucide-react';
import { Logo } from './Logo';
import { MenuItem } from './MenuItem';
import { UserProfile } from '../layout/UserProfile';
import { useAuthContext } from '../../hooks/useAuth';
import type { UserRole } from '../../types/auth';
import { hasFeatureAccess } from '../../types/auth';

export const Sidebar: React.FC = () => {
  const [collapsed, setCollapsed] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const { authState } = useAuthContext();

  // Define which menu items each role can access
  const getAccessibleMenuItems = (role: UserRole) => {
    const baseItems = [
      ...(role ? [
        { component: MenuItem, props: { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard", collapsed } }
      ] : [])
    ];

    const managementItems = [
      ...(role ? [
        { component: MenuItem, props: { icon: UserPlus, label: "Onboarding", path: "/onboarding", collapsed } }
      ] : []),
      ...((role === 'system_admin' || role === 'compliance_manager' || role === 'compliance_officer') ? [
        { component: MenuItem, props: { icon: Users, label: "Client Management", path: "/clients", collapsed } }
      ] : []),
      ...(role === 'system_admin' ? [
        { component: MenuItem, props: { icon: Users, label: "User Management", path: "/users", collapsed } }
      ] : [])
    ];

    const complianceItems = [
      ...(role ? [
        { component: MenuItem, props: { icon: Layout, label: "License & Registration", path: "/compliance/license", collapsed } }
      ] : []),
      ...(role ? [
        { component: MenuItem, props: { icon: FileText, label: "Abstract & Notices", path: "/compliance/abstract", collapsed } }
      ] : []),
      ...(role ? [
        { component: MenuItem, props: { icon: FileCheck, label: "Register & Records", path: "/compliance/register", collapsed } }
      ] : []),
      ...(role ? [
        { component: MenuItem, props: { icon: SendHorizontal, label: "Return", path: "/compliance/return", collapsed } }
      ] : []),
      ...(role ? [
        { component: MenuItem, props: { icon: CreditCard, label: "Remittance", path: "/compliance/remittance", collapsed } }
      ] : [])
    ];

    const analyticsItems = [
      ...(role === 'system_admin' ? [
        { component: MenuItem, props: { icon: BarChart2, label: "Analytics", path: "/analytics", collapsed } }
      ] : []),
      ...(role ? [
        { component: MenuItem, props: { icon: ClipboardList, label: "Audit", path: "/audit", collapsed } }
      ] : [])
    ];

    const notificationItems = [
      ...(role === 'system_admin' ? [
        { component: MenuItem, props: { icon: Bell, label: "Notifications", path: "/notifications", collapsed } }
      ] : []),
      ...(role ? [
        { component: MenuItem, props: { icon: Calendar, label: "Compliance Calendar", path: "/calendar", collapsed } }
      ] : [])
    ];

    const toolsItems = [
      ...(role ? [
        { component: MenuItem, props: { icon: Bot, label: "AI Legal Assistant", path: "/legal-assistant", collapsed } }
      ] : []),
      ...(role ? [
        { component: MenuItem, props: { icon: Download, label: "Download Forms", path: "/download-forms", collapsed } }
      ] : []),
      ...(role === 'system_admin' ? [
        { component: MenuItem, props: { icon: FileEdit, label: "Legal Draft", path: "/legal-draft", collapsed } }
      ] : [])
    ];

    const systemItems = [
      ...(role === 'system_admin' ? [
        { component: MenuItem, props: { icon: Settings, label: "Settings", path: "/settings", collapsed } }
      ] : []),
      ...(role ? [
        { component: MenuItem, props: { icon: HelpCircle, label: "Help & Support", path: "/help", collapsed } }
      ] : [])
    ];

    // Return all accessible items for the role
    return [
      ...baseItems,
      ...managementItems,
      ...complianceItems,
      ...analyticsItems,
      ...notificationItems,
      ...toolsItems,
      ...systemItems
    ];
  };

  const accessibleItems = authState.user ? getAccessibleMenuItems(authState.user.role) : [];

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center text-white shadow-lg"
      >
        <div className="space-y-1">
          <div className={`w-5 h-0.5 bg-white transition-all ${isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></div>
          <div className={`w-5 h-0.5 bg-white transition-all ${isMobileMenuOpen ? 'opacity-0' : ''}`}></div>
          <div className={`w-5 h-0.5 bg-white transition-all ${isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></div>
        </div>
      </button>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div 
        className={`bg-slate-900 text-white flex flex-col transition-all duration-300 ease-in-out relative border-r border-slate-700 z-40
          ${collapsed ? 'w-[68px]' : 'w-72'}
          lg:relative lg:translate-x-0
          ${isMobileMenuOpen ? 'fixed inset-y-0 left-0 translate-x-0' : 'fixed inset-y-0 left-0 -translate-x-full lg:translate-x-0'}`}
      >
        <Logo collapsed={collapsed} />
        
        <div className="flex-1 py-6 overflow-y-auto">
          <div className="space-y-1 px-3">
            {accessibleItems.map((item, index) => (
              <item.component 
                key={index} 
                {...item.props} 
                onClick={() => {
                  item.props.onClick?.();
                  setIsMobileMenuOpen(false);
                }}
              />
            ))}
          </div>
        </div>

        <div className="p-4 border-t border-slate-700">
          <UserProfile />
        </div>

        {/* Desktop Collapse Button */}
        <button 
          onClick={() => setCollapsed(!collapsed)}
          className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-orange-500 rounded-full items-center justify-center hover:bg-orange-600 transition-colors duration-200 shadow-lg group"
        >
          <ChevronLeft 
            className={`w-3 h-3 text-white transition-transform duration-200 ${
              collapsed ? 'rotate-180' : ''
            }`} 
          />
        </button>
      </div>
    </>
  );
};