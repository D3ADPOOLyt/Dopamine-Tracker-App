export interface ActivityLog {
  timestamp: number;
  activity: string;
  dopamineLevel: number;
}

export interface DayData {
  date: string; // YYYY-MM-DD format
  logs: ActivityLog[];
}

export type TimeRange = '1DAY' | '1WEEK' | '1MONTH';

