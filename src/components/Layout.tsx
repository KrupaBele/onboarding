import React from 'react';
import { Sidebar } from './Sidebar';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => (
  <div className="flex h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/30 to-orange-50/20">
    <Sidebar />
    <main className="flex-1 overflow-auto lg:ml-0">
      {children}
    </main>
  </div>
);