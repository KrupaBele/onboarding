import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import type { DataState } from '../../types';

interface ComplianceOverviewProps {
  data: DataState;
}

// Random data for demonstration
const monthlyData = [
  { month: 'Jan', compliant: 85, nonCompliant: 15 },
  { month: 'Feb', compliant: 78, nonCompliant: 22 },
  { month: 'Mar', compliant: 82, nonCompliant: 18 },
  { month: 'Apr', compliant: 75, nonCompliant: 25 },
  { month: 'May', compliant: 72, nonCompliant: 28 },
];

export const ComplianceOverview: React.FC<ComplianceOverviewProps> = ({ data }) => {
  // Calculate overall compliance percentage
  const percentage = 72.5; // Using fixed percentage for consistent demo

  const pieData = [
    { name: 'Compliant', value: 72.5, color: '#41729f' },
    { name: 'Non-Compliant', value: 27.5, color: '#f87171' }
  ];

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold text-[#274472] mb-6">Overall Compliance</h2>
      <div className="flex items-center justify-center">
        <div className="relative w-64 h-64">
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={80}
                outerRadius={100}
                startAngle={90}
                endAngle={-270}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
            <div className="text-4xl font-bold text-[#274472]">{percentage}%</div>
            <div className="text-sm text-[#5885af]">Overall</div>
          </div>
        </div>
      </div>
      <div className="flex justify-center items-center mt-4 space-x-6 text-sm">
        <div className="flex items-center">
          <div className="w-3 h-3 rounded-full bg-[#41729f] mr-2" />
          <span className="text-[#274472]">Compliant ({pieData[0].value}%)</span>
        </div>
        <div className="flex items-center">
          <div className="w-3 h-3 rounded-full bg-red-400 mr-2" />
          <span className="text-[#274472]">Non-Compliant ({pieData[1].value}%)</span>
        </div>
      </div>
      <div className="mt-8">
        <h3 className="text-sm font-medium text-[#274472] mb-4">Monthly Trend</h3>
        <div className="space-y-3">
          {monthlyData.map((month) => (
            <div key={month.month} className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-[#5885af]">{month.month}</span>
                <span className="text-[#274472] font-medium">{month.compliant}%</span>
              </div>
              <div className="h-2 bg-[#c3e0e5]/30 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-[#41729f] to-[#5885af] rounded-full transition-all duration-500"
                  style={{ width: `${month.compliant}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="text-center text-sm text-[#5885af] mt-4">
        Last updated: May 22, 2025
      </div>
    </div>
  );
};