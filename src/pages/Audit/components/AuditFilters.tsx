import React from 'react';
import { Search } from 'lucide-react';
import { sampleCompanies } from '../data/sampleData';
import type { AuditFilters as FilterType } from '../types';

const states = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Delhi', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya',
  'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
];

interface AuditFiltersProps {
  filters: FilterType;
  onFilterChange: (key: keyof FilterType, value: string) => void;
}

export const AuditFilters: React.FC<AuditFiltersProps> = ({
  filters,
  onFilterChange,
}) => {
  return (
    <div className="bg-white rounded-lg shadow p-4">
      <div className="flex space-x-4">
        {/* Company Selection */}
        <div className="flex-1">
          <select
            value={filters.companyName}
            onChange={(e) => onFilterChange('companyName', e.target.value)}
            className="w-full rounded-lg border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
          >
            <option value="">Select Company</option>
            {sampleCompanies.map(company => (
              <option key={company.id} value={company.name}>{company.name}</option>
            ))}
          </select>
        </div>

        {/* CLRA/S&E/Factory Filter */}
        <div className="flex-1">
          <select
            value={filters.actType}
            onChange={(e) => onFilterChange('actType', e.target.value)}
            className="w-full rounded-lg border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
          >
            <option value="">Select CLRA/S&E/Factory</option>
            <option value="clra">CLRA</option>
            <option value="se">S&E</option>
            <option value="factory">Factory</option>
          </select>
        </div>

        {/* State Filter */}
        <div className="flex-1">
          <select
            value={filters.state}
            onChange={(e) => onFilterChange('state', e.target.value)}
            className="w-full rounded-lg border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
          >
            <option value="">Select State</option>
            {states.map(state => (
              <option key={state} value={state}>{state}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};