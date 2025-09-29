import React from 'react';
import { Layout, FileText, BookOpen, SendHorizontal, CreditCard, Users } from 'lucide-react';
import { TabButton } from '../TabButton';

const tabs = [
  { id: 'license', label: 'License & Registration', icon: Layout, count: 24 },
  { id: 'announcement', label: 'Abstract & Notices', icon: FileText, count: 12 },
  { id: 'register', label: 'Register & Records', icon: BookOpen, count: 18 },
  { id: 'return', label: 'Return', icon: SendHorizontal, count: 8 },
  { id: 'remittance', label: 'Remittance', icon: CreditCard, count: 15 },
  { id: 'employee', label: 'Employee Status', icon: Users, count: 156 },
];

interface DashboardTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const DashboardTabs: React.FC<DashboardTabsProps> = ({ activeTab, onTabChange }) => (
  <div className="bg-white border-b">
    <div className="px-6">
      <div className="flex space-x-4 overflow-x-auto pb-2">
        {tabs.map((tab) => (
          <TabButton
            key={tab.id}
            active={activeTab === tab.id}
            onClick={() => onTabChange(tab.id)}
            icon={tab.icon}
            label={tab.label}
            count={tab.count}
          />
        ))}
      </div>
    </div>
  </div>
);