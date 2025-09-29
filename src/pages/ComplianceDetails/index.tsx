import React, { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { Download } from 'lucide-react';
import { ComplianceTable } from './ComplianceTable';
import { ComplianceStats } from './ComplianceStats';
import type { ComplianceData } from '../../types';

interface ComplianceDetailsProps {
  data: ComplianceData[];
}

export const ComplianceDetails: React.FC<ComplianceDetailsProps> = ({ data = [] }) => {
  const { actType } = useParams();

  const filteredData = useMemo(() => {
    if (!actType) return data;
    return data.filter(item => item.type === actType);
  }, [data, actType]);

  const getActTitle = () => {
    switch (actType) {
      case 'license':
        return 'License & Registration';
      case 'abstract':
        return 'Abstract & Notices';
      case 'register':
        return 'Register & Records';
      case 'return':
        return 'Return';
      case 'remittance':
        return 'Remittance';
      default:
        return 'Compliance Details';
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{getActTitle()}</h1>
          <p className="mt-1 text-sm text-gray-500">Detailed compliance records and status</p>
        </div>
        <button className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
          <Download className="w-4 h-4 mr-2" />
          Download Data
        </button>
      </div>

      <ComplianceStats data={filteredData} />
      
      <div className="bg-white rounded-lg shadow-sm">
        <div className="p-6">
          <h2 className="text-lg font-semibold mb-4">Compliance Records</h2>
          <ComplianceTable data={filteredData} />
        </div>
      </div>
    </div>
  );
};