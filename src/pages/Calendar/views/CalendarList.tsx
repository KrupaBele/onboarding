import React from 'react';
import { format } from 'date-fns';
import { AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { CalendarEvent, TimeRange } from '../types';

interface CalendarListProps {
  events: CalendarEvent[];
  timeRange: TimeRange;
  currentDate: Date;
  onEventClick: (event: CalendarEvent) => void;
}

export const CalendarList: React.FC<CalendarListProps> = ({
  events,
  onEventClick
}) => {
  const sortedEvents = [...events].sort((a, b) => a.date.getTime() - b.date.getTime());

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'overdue':
        return <AlertTriangle className="w-5 h-5 text-red-500" />;
      default:
        return <Clock className="w-5 h-5 text-blue-500" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-blue-100 text-blue-800';
    }
  };

  return (
    <div className="divide-y divide-gray-200">
      {sortedEvents.map(event => (
        <div
          key={event.id}
          onClick={() => onEventClick(event)}
          className="p-4 hover:bg-gray-50 cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              {getStatusIcon(event.status)}
              <div>
                <h3 className="text-sm font-medium text-gray-900">{event.title}</h3>
                <div className="flex items-center space-x-2 mt-1">
                  <span className="text-sm text-gray-500">
                    {format(new Date(event.date), 'MMM d, yyyy')}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(event.priority)}`}>
                    {event.priority.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>
            <div className="text-sm text-gray-500">
              {event.level === 'federal' ? 'Federal' : `State - ${event.state}`}
            </div>
          </div>
          {event.description && (
            <p className="mt-2 text-sm text-gray-600">{event.description}</p>
          )}
        </div>
      ))}
    </div>
  );
};