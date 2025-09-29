import React from 'react';
import { CheckCircle, AlertTriangle, Clock, FileText } from 'lucide-react';
import type { AuditRecord } from '../types';

interface AuditStatsProps {
  data: AuditRecord[];
}

export const AuditStats: React.FC<AuditStatsProps> = ({ data }) => {
  const stats = [
    {
      title: 'Total Compliances',
      value: data.length,
      icon: FileText,
      color: 'text-blue-600 bg-blue-100'
    },
    {
      title: 'Compliant',
      value: data.filter(record => record.status === 'Compliant').length,
      icon: CheckCircle,
      color: 'text-green-600 bg-green-100'
    },
    {
      title: 'Non-Compliant',
      value: data.filter(record => record.status === 'Non-Compliant').length,
      icon: AlertTriangle,
      color: 'text-red-600 bg-red-100'
    },
    {
      title: 'Pending Review',
      value: data.filter(record => record.status === 'Pending').length,
      icon: Clock,
      color: 'text-yellow-600 bg-yellow-100'
    }
  ];

  return (
    <div className="grid grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div key={index} className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">{stat.title}</p>
              <p className="text-2xl font-semibold mt-1">{stat.value}</p>
            </div>
            <div className={`p-3 rounded-full ${stat.color}`}>
              <stat.icon className="w-6 h-6" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};