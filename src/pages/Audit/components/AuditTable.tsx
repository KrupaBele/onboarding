import React, { useState } from 'react';
import { complianceData } from '../data/sampleData';
import { CheckCircle, XCircle, ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';

interface AuditTableProps {
  selectedState: string;
  selectedType: string;
}

type SortConfig = {
  key: string;
  direction: 'asc' | 'desc' | null;
};

export const AuditTable: React.FC<AuditTableProps> = ({
  selectedState,
  selectedType
}) => {
  const [sortConfig, setSortConfig] = useState<SortConfig>({
    key: '',
    direction: null
  });

  if (!selectedState || !selectedType) {
    return (
      <div className="bg-white rounded-lg shadow p-6 text-center text-gray-500">
        Please select a state and compliance type to view requirements
      </div>
    );
  }

  const sortData = (data: typeof complianceData, key: string, direction: 'asc' | 'desc' | null) => {
    if (!direction) return data;

    return [...data].sort((a, b) => {
      const aValue = a[key as keyof typeof a] || '';
      const bValue = b[key as keyof typeof b] || '';

      if (direction === 'asc') {
        return aValue.localeCompare(bValue);
      } else {
        return bValue.localeCompare(aValue);
      }
    });
  };

  const handleSort = (key: string) => {
    setSortConfig(current => ({
      key,
      direction: 
        current.key === key && current.direction === 'asc' ? 'desc' :
        current.key === key && current.direction === 'desc' ? null : 'asc'
    }));
  };

  const getSortIcon = (key: string) => {
    if (sortConfig.key !== key) {
      return <ArrowUpDown className="w-4 h-4 opacity-50" />;
    }
    return sortConfig.direction === 'asc' ? 
      <ArrowUp className="w-4 h-4 text-indigo-600" /> : 
      <ArrowDown className="w-4 h-4 text-indigo-600" />;
  };

  const sortedData = sortData(complianceData, sortConfig.key, sortConfig.direction);

  const sortableHeaders = [
    { key: 'act', label: 'Act/Rule' },
    { key: 'document', label: 'Supporting Document' },
    { key: 'section', label: 'Compliance Code' },
    { key: 'frequency', label: 'Frequency' },
    { key: 'penalProvision', label: 'Penal Provisions' }
  ];

  return (
    <div className="bg-white rounded-lg shadow overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            {sortableHeaders.map(header => (
              <th
                key={header.key}
                onClick={() => handleSort(header.key)}
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
              >
                <div className="flex items-center space-x-1">
                  <span>{header.label}</span>
                  {getSortIcon(header.key)}
                </div>
              </th>
            ))}
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Compliance Status
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {sortedData.map((record, index) => (
            <tr key={index} className="hover:bg-gray-50">
              <td className="px-6 py-4 text-sm text-gray-900 align-top whitespace-normal">
                {record.act}
              </td>
              <td className="px-6 py-4 text-sm text-gray-900 align-top whitespace-normal">
                {record.document}
              </td>
              <td className="px-6 py-4 text-sm text-gray-900 align-top whitespace-normal">
                {record.section}
              </td>
              <td className="px-6 py-4 text-sm text-gray-900 align-top whitespace-normal">
                {record.frequency}
              </td>
              <td className="px-6 py-4 text-sm text-gray-900 align-top whitespace-normal">
                {record.penalProvision || '""'}
              </td>
              <td className="px-6 py-4 text-sm align-top whitespace-nowrap">
                <div className="flex items-center space-x-2">
                  {Math.random() > 0.5 ? (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      <CheckCircle className="w-4 h-4 mr-1" />
                      Compliant
                    </span>
                  ) : (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                      <XCircle className="w-4 h-4 mr-1" />
                      Non-Compliant
                    </span>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};