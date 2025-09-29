import React, { useState } from 'react';
import { FileText, Layout, FileCheck, AlertTriangle, ExternalLink } from 'lucide-react';
import { PieChart, Pie, Cell } from 'recharts';
import { Link } from 'react-router-dom';
import type { ComplianceData } from '../../types';

// Random data for demonstration
const actData = {
  license: {
    total: 45,
    compliant: 32,
    nonCompliant: 13,
    trend: 5.2
  },
  abstract: {
    total: 38,
    compliant: 25,
    nonCompliant: 13,
    trend: -2.1
  },
  register: {
    total: 52,
    compliant: 41,
    nonCompliant: 11,
    trend: 8.3
  },
  return: {
    total: 33,
    compliant: 28,
    nonCompliant: 5,
    trend: 3.7
  },
  remittance: {
    total: 41,
    compliant: 35,
    nonCompliant: 6,
    trend: 6.4
  }
};

interface ComplianceByActProps {
  data: ComplianceData[];
}

const tabs = [
  { id: 'license', label: 'License & Registration', icon: Layout },
  { id: 'abstract', label: 'Abstract & Notices', icon: FileText },
  { id: 'register', label: 'Register & Records', icon: FileText },
  { id: 'return', label: 'Return', icon: FileText },
  { id: 'remittance', label: 'Remittance', icon: FileText }
];

export const ComplianceByAct: React.FC<ComplianceByActProps> = () => {
  const [activeTab, setActiveTab] = useState('license');

  const currentData = actData[activeTab as keyof typeof actData];
  const percentage = Math.round((currentData.compliant / currentData.total) * 100);

  const pieData = [
    { name: 'Compliant', value: currentData.compliant },
    { name: 'Non-Compliant', value: currentData.nonCompliant }
  ];

  return (
    <div className="p-8">
      <div className="flex space-x-1 mb-8 border-b">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center px-6 py-4 text-sm border-b-2 transition-colors ${
              activeTab === tab.id
                ? 'border-[#41729f] text-[#274472]'
                : 'border-transparent text-[#5885af] hover:text-[#274472] hover:border-[#c3e0e5]'
            }`}
          >
            <tab.icon className="w-5 h-5 mr-2" />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="bg-white/90 backdrop-blur-sm rounded-lg shadow-sm p-6 border border-[#c3e0e5]/30 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-[#5885af]">Total Records</p>
                <p className="text-2xl font-semibold mt-2 text-[#274472]">{currentData.total}</p>
              </div>
              <div className="p-4 bg-[#c3e0e5]/30 rounded-lg">
                <FileText className="w-8 h-8 text-[#274472]" />
              </div>
            </div>
          </div>

          <div className="bg-white/90 backdrop-blur-sm rounded-lg shadow-sm p-6 border border-[#c3e0e5]/30 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-[#5885af]">Compliant</p>
                <p className="text-2xl font-semibold mt-2 text-[#274472]">{currentData.compliant}</p>
                <p className={`text-sm font-medium ${currentData.trend >= 0 ? 'text-[#41729f]' : 'text-red-600'} mt-1`}>
                  {currentData.trend >= 0 ? '↑' : '↓'} {Math.abs(currentData.trend)}% vs last month
                </p>
              </div>
              <div className="p-4 bg-[#c3e0e5]/30 rounded-lg">
                <FileCheck className="w-8 h-8 text-[#41729f]" />
              </div>
            </div>
          </div>

          <div className="bg-white/90 backdrop-blur-sm rounded-lg shadow-sm p-6 border border-[#c3e0e5]/30 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-[#5885af]">Non-Compliant</p>
                <p className="text-2xl font-semibold mt-2 text-[#274472]">{currentData.nonCompliant}</p>
              </div>
              <div className="p-4 bg-red-50 rounded-lg">
                <AlertTriangle className="w-8 h-8 text-red-600" />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-lg shadow-sm p-6 border border-[#c3e0e5]/30 hover:shadow-md transition-shadow">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-medium text-[#274472]">Compliance Status Distribution</h3>
            <Link 
              to={`/compliance/${activeTab}`}
              className="flex items-center text-sm text-[#41729f] hover:text-[#274472]"
            >
              View Details
              <ExternalLink className="w-4 h-4 ml-1" />
            </Link>
          </div>
          
          <div className="flex justify-center">
            <div className="relative w-56 h-56">
              <PieChart width={224} height={224}>
                <Pie
                  data={pieData}
                  cx={112}
                  cy={112}
                  innerRadius={70}
                  outerRadius={90}
                  fill="#8884d8"
                  dataKey="value"
                >
                  <Cell fill="#41729f" />
                  <Cell fill="#ef4444" />
                </Pie>
              </PieChart>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                <div className="text-4xl font-bold text-[#274472]">{percentage}%</div>
                <div className="text-sm text-[#5885af]">Compliant</div>
              </div>
            </div>
          </div>

          <div className="flex justify-center space-x-8 mt-8">
            <div className="text-center">
              <div className="flex items-center">
                <div className="w-4 h-4 rounded-full bg-[#41729f] mr-2" />
                <span className="text-sm text-[#274472]">Compliant ({percentage}%)</span>
              </div>
            </div>
            <div className="text-center">
              <div className="flex items-center">
                <div className="w-4 h-4 rounded-full bg-red-500 mr-2" />
                <span className="text-sm text-[#274472]">Non-Compliant ({100 - percentage}%)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};