import React from 'react';
import { Search, Filter } from 'lucide-react';
import type { ComplianceLevel } from '../types';

interface CalendarFiltersProps {
  selectedLevel: ComplianceLevel | '';
  onLevelChange: (level: ComplianceLevel | '') => void;
}

export const CalendarFilters: React.FC<CalendarFiltersProps> = ({
  selectedLevel,
  onLevelChange,
}) => {
  return (
    <div className="bg-white rounded-lg shadow p-4">
      <div className="grid grid-cols-5 gap-4">
        <div className="col-span-2">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search events..."
              className="pl-10 w-full rounded-lg border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
            />
          </div>
        </div>

        <select
          value={selectedLevel}
          onChange={(e) => onLevelChange(e.target.value as ComplianceLevel | '')}
          className="rounded-lg border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
        >
          <option value="">All Levels</option>
          <option value="federal">Federal</option>
          <option value="state">State</option>
        </select>

        <select
          className="rounded-lg border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
        >
          <option value="">All States</option>
          <option value="CA">California</option>
          <option value="NY">New York</option>
          <option value="TX">Texas</option>
        </select>

        <select
          className="rounded-lg border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
        >
          <option value="">All Status</option>
          <option value="upcoming">Upcoming</option>
          <option value="completed">Completed</option>
          <option value="overdue">Overdue</option>
        </select>
      </div>
    </div>
  );
};