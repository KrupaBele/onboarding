import { DivideIcon as LucideIcon } from 'lucide-react';

export type ViewMode = 'list' | 'grid';
export type TimeRange = 'week' | 'month' | 'year';
export type ComplianceLevel = 'state' | 'federal';

export interface CalendarEvent {
  id: string;
  title: string;
  date: Date;
  type: 'deadline' | 'audit' | 'review';
  level: ComplianceLevel;
  priority: 'high' | 'medium' | 'low';
  status: 'upcoming' | 'completed' | 'overdue';
  description?: string;
  state?: string;
  assignedTo?: string;
}

export interface CalendarFilters {
  search: string;
  type: string;
  level: ComplianceLevel | '';
  state: string;
  status: string;
  dateRange: {
    start: Date;
    end: Date;
  };
}

export interface CalendarViewProps {
  events: CalendarEvent[];
  viewMode: ViewMode;
  timeRange: TimeRange;
  onEventClick: (event: CalendarEvent) => void;
}