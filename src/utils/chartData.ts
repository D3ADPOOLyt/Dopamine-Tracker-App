import {ActivityLog} from '../types';

export interface ChartDataPoint {
  x: number; // Hour of day (0-24)
  y: number; // Dopamine level (0-100)
}

/**
 * Convert activity logs to chart data points
 */
export const logsToChartData = (logs: ActivityLog[]): ChartDataPoint[] => {
  if (logs.length === 0) {
    return [];
  }

  return logs.map(log => {
    const date = new Date(log.timestamp);
    const hours = date.getHours() + date.getMinutes() / 60;
    return {
      x: hours,
      y: log.dopamineLevel,
    };
  });
};

/**
 * Generate goal line data (flat line at healthy dopamine level)
 */
export const generateGoalLineData = (): ChartDataPoint[] => {
  const goalLevel = 45; // Healthy baseline dopamine level
  const points: ChartDataPoint[] = [];
  
  // Create points every 2 hours for smooth line
  for (let hour = 0; hour <= 24; hour += 2) {
    points.push({
      x: hour,
      y: goalLevel,
    });
  }
  
  return points;
};

/**
 * Interpolate between data points for smoother trend line
 */
export const interpolateData = (
  data: ChartDataPoint[],
  steps: number = 24,
): ChartDataPoint[] => {
  if (data.length === 0) {
    return [];
  }
  
  if (data.length === 1) {
    return data;
  }

  const result: ChartDataPoint[] = [];
  
  for (let i = 0; i < data.length - 1; i++) {
    const start = data[i];
    const end = data[i + 1];
    const stepCount = Math.max(2, Math.ceil((end.x - start.x) * 4));
    
    for (let j = 0; j < stepCount; j++) {
      const t = j / stepCount;
      result.push({
        x: start.x + (end.x - start.x) * t,
        y: start.y + (end.y - start.y) * t,
      });
    }
  }
  
  // Add the last point
  result.push(data[data.length - 1]);
  
  return result;
};

/**
 * Format hour for display (e.g., "6:00", "12:00", "18:00")
 */
export const formatHour = (hour: number): string => {
  const h = Math.floor(hour);
  const m = Math.floor((hour - h) * 60);
  return `${h}:${m.toString().padStart(2, '0')}`;
};

/**
 * Get X-axis labels for 24-hour view
 */
export const getHourLabels = (): string[] => {
  return ['0', '6', '12', '18', '24'];
};

