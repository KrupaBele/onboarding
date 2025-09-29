import React from 'react';
import type { ComplianceData } from '../../types';

interface ComplianceTableProps {
  data: ComplianceData[];
}

export const ComplianceTable: React.FC<ComplianceTableProps> = ({ data }) => {
  const columns = [
    'Details',
    'Status',
    'Registration Number',
    'Valid Till',
    'Documents Verified',
    'Compliance Status',
    'Remarks'
  ];

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            {columns.map(column => (
              <th
                key={column}
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {data.map((record, index) => (
            <tr key={index} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {record.Details}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {record.Status}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {record['Registration Number'] || '-'}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {record['Valid till'] || '-'}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 py-1 text-xs rounded-full ${
                  record['Documents Verified'] === 'Yes'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {record['Documents Verified'] || 'No'}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 py-1 text-xs rounded-full ${
                  record['Compliance Status'] === 'Compliance'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-red-100 text-red-800'
                }`}>
                  {record['Compliance Status']}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {record.Remarks || '-'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};