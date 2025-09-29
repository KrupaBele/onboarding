import React, { useState } from 'react';
import { format } from 'date-fns';
import { 
  Calendar as CalendarIcon, 
  Grid, 
  List, 
  Filter,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { CalendarGrid } from './views/CalendarGrid';
import { CalendarList } from './views/CalendarList';
import { CalendarFilters } from './components/CalendarFilters';
import type { ViewMode, TimeRange, CalendarEvent, ComplianceLevel } from './types';

const dummyEvents: CalendarEvent[] = [
  {
    id: '1',
    title: 'Annual Labor Law Compliance Review',
    date: new Date(2024, 2, 15),
    type: 'audit',
    level: 'federal',
    priority: 'high',
    status: 'upcoming',
    description: 'Federal labor law compliance annual review',
  },
  {
    id: '2',
    title: 'State Tax Filing Deadline',
    date: new Date(2024, 2, 20),
    type: 'deadline',
    level: 'state',
    state: 'California',
    priority: 'high',
    status: 'upcoming',
    description: 'Q1 state tax filing deadline',
  }
];

export const CalendarPage = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [timeRange, setTimeRange] = useState<TimeRange>('month');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedLevel, setSelectedLevel] = useState<ComplianceLevel | ''>('');

  const handleEventClick = (event: CalendarEvent) => {
    console.log('Event clicked:', event);
  };

  const navigateDate = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    if (timeRange === 'week') {
      newDate.setDate(newDate.getDate() + (direction === 'next' ? 7 : -7));
    } else if (timeRange === 'month') {
      newDate.setMonth(newDate.getMonth() + (direction === 'next' ? 1 : -1));
    } else {
      newDate.setFullYear(newDate.getFullYear() + (direction === 'next' ? 1 : -1));
    }
    setCurrentDate(newDate);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Compliance Calendar</h1>
          <p className="text-gray-500 mt-1">Manage compliance deadlines and events</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 bg-white rounded-lg shadow p-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded ${viewMode === 'grid' ? 'bg-indigo-100 text-indigo-600' : 'text-gray-400 hover:text-gray-600'}`}
            >
              <Grid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded ${viewMode === 'list' ? 'bg-indigo-100 text-indigo-600' : 'text-gray-400 hover:text-gray-600'}`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center space-x-2 bg-white rounded-lg shadow p-2">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value as TimeRange)}
              className="border-0 bg-transparent focus:ring-0 text-sm"
            >
              <option value="week">Week</option>
              <option value="month">Month</option>
              <option value="year">Year</option>
            </select>
          </div>

          <div className="flex items-center space-x-2 bg-white rounded-lg shadow p-2">
            <button onClick={() => navigateDate('prev')} className="p-1 hover:bg-gray-100 rounded">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-sm font-medium px-2">
              {format(currentDate, timeRange === 'year' ? 'yyyy' : timeRange === 'month' ? 'MMMM yyyy' : 'MMM d, yyyy')}
            </span>
            <button onClick={() => navigateDate('next')} className="p-1 hover:bg-gray-100 rounded">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <CalendarFilters
        selectedLevel={selectedLevel}
        onLevelChange={setSelectedLevel}
      />

      <div className="bg-white rounded-lg shadow">
        {viewMode === 'grid' ? (
          <CalendarGrid
            events={dummyEvents}
            timeRange={timeRange}
            currentDate={currentDate}
            onEventClick={handleEventClick}
          />
        ) : (
          <CalendarList
            events={dummyEvents}
            timeRange={timeRange}
            currentDate={currentDate}
            onEventClick={handleEventClick}
          />
        )}
      </div>
    </div>
  );
};