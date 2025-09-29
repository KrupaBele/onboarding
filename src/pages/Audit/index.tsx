import React, { useState } from 'react';
import { AuditFilters } from './components/AuditFilters';
import { AuditTable } from './components/AuditTable';
import { AuditStats } from './components/AuditStats';
import { sampleAuditRecords } from './data/sampleData';
import type { AuditFilters as FilterType, AuditRecord } from './types';
import { useAuthContext } from '../../hooks/useAuth';
import { PermissionGate } from '../../components/auth/PermissionGate';

export const AuditPage = () => {
  const { authState } = useAuthContext();
  const [filters, setFilters] = useState<FilterType>({
    companyName: '',
    state: '',
    actType: '',
    actRules: ''
  });

  const handleFilterChange = (key: keyof FilterType, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const filteredData = sampleAuditRecords.filter(record => {
    if (filters.state && record.state !== filters.state) return false;
    if (filters.companyName && !record.companyName.toLowerCase().includes(filters.companyName.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Compliance Audit</h1>
        <p className="mt-1 text-gray-500">
          {authState.user?.role === 'client_user' 
            ? 'View compliance audit information' 
            : 'Monitor and track compliance across different acts and states'
          }
        </p>
      </div>

      <AuditStats data={filteredData} />
      
      <PermissionGate resource="audit" action="update">
        <AuditFilters 
          filters={filters}
          onFilterChange={handleFilterChange}
        />
      </PermissionGate>
      
      <AuditTable 
        data={filteredData}
        selectedState={filters.state}
        selectedType={filters.actType}
      />
    </div>
  );
};