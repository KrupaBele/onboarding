import React from 'react';
import {
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  format,
  isSameMonth,
  isSameDay
} from 'date-fns';
import { CalendarEvent, TimeRange } from '../types';

interface CalendarGridProps {
  events: CalendarEvent[];
  timeRange: TimeRange;
  currentDate: Date;
  onEventClick: (event: CalendarEvent) => void;
}

export const CalendarGrid: React.FC<CalendarGridProps> = ({
  events,
  timeRange,
  currentDate,
  onEventClick
}) => {
  const getDaysInRange = () => {
    if (timeRange === 'week') {
      return eachDayOfInterval({
        start: startOfWeek(currentDate),
        end: endOfWeek(currentDate)
      });
    }
    return eachDayOfInterval({
      start: startOfMonth(currentDate),
      end: endOfMonth(currentDate)
    });
  };

  const days = getDaysInRange();

  const getEventsForDay = (date: Date) => {
    return events.filter(event => isSameDay(new Date(event.date), date));
  };

  return (
    <div className="grid grid-cols-7 gap-px bg-gray-200">
      {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
        <div key={day} className="bg-gray-50 p-2 text-center text-sm font-medium text-gray-500">
          {day}
        </div>
      ))}
      
      {days.map((day, index) => {
        const dayEvents = getEventsForDay(day);
        const isCurrentMonth = isSameMonth(day, currentDate);
        
        return (
          <div
            key={index}
            className={`bg-white p-2 min-h-[120px] ${
              !isCurrentMonth ? 'bg-gray-50' : ''
            }`}
          >
            <div className="font-medium text-sm text-gray-900">
              {format(day, 'd')}
            </div>
            <div className="mt-1 space-y-1">
              {dayEvents.map(event => (
                <button
                  key={event.id}
                  onClick={() => onEventClick(event)}
                  className={`w-full text-left px-2 py-1 text-xs rounded-md ${
                    event.priority === 'high'
                      ? 'bg-red-100 text-red-800'
                      : event.priority === 'medium'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}
                >
                  <div className="truncate">{event.title}</div>
                  <div className="text-xs opacity-75">
                    {event.level === 'federal' ? 'Federal' : event.state}
                  </div>
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};