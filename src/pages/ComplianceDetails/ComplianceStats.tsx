import React from 'react';
import { FileText, CheckCircle, AlertTriangle } from 'lucide-react';
import type { ComplianceData } from '../../types';

interface ComplianceStatsProps {
  data: ComplianceData[];
}

export const ComplianceStats: React.FC<ComplianceStatsProps> = ({ data = [] }) => {
  const totalRecords = data.length;
  const compliantRecords = data.filter(record => record['Compliance Status'] === 'Compliance').length;
  const nonCompliantRecords = totalRecords - compliantRecords;

  const stats = [
    {
      title: 'Total Records',
      value: totalRecords,
      icon: FileText,
      color: 'text-blue-600 bg-blue-100'
    },
    {
      title: 'Compliant',
      value: compliantRecords,
      icon: CheckCircle,
      color: 'text-green-600 bg-green-100'
    },
    {
      title: 'Non-Compliant',
      value: nonCompliantRecords,
      icon: AlertTriangle,
      color: 'text-red-600 bg-red-100'
    }
  ];

  return (
    <div className="grid grid-cols-3 gap-6">
      {stats.map((stat, index) => (
        <div key={index} className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">{stat.title}</p>
              <p className="text-2xl font-semibold mt-2">{stat.value}</p>
            </div>
            <div className={`p-4 rounded-lg ${stat.color}`}>
              <stat.icon className="w-6 h-6" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};