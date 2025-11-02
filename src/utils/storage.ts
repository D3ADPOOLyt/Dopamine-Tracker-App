import AsyncStorage from '@react-native-async-storage/async-storage';
import {ActivityLog, DayData} from '../types';

const STORAGE_KEY = '@dopamine_trend_data';

/**
 * Get the current date in YYYY-MM-DD format
 */
export const getTodayDateString = (): string => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/**
 * Get date string for a specific date
 */
export const getDateString = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/**
 * Load all stored data
 */
export const loadAllData = async (): Promise<Record<string, DayData>> => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : {};
  } catch (e) {
    console.error('Error loading data:', e);
    return {};
  }
};

/**
 * Save all data
 */
const saveAllData = async (data: Record<string, DayData>): Promise<void> => {
  try {
    const jsonValue = JSON.stringify(data);
    await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
  } catch (e) {
    console.error('Error saving data:', e);
  }
};

/**
 * Add a new activity log entry
 */
export const addActivityLog = async (
  activity: string,
  dopamineLevel: number,
  timestamp?: number,
): Promise<void> => {
  const allData = await loadAllData();
  const dateString = getTodayDateString();
  
  if (!allData[dateString]) {
    allData[dateString] = {
      date: dateString,
      logs: [],
    };
  }

  const newLog: ActivityLog = {
    timestamp: timestamp || Date.now(),
    activity,
    dopamineLevel,
  };

  allData[dateString].logs.push(newLog);
  
  // Sort logs by timestamp
  allData[dateString].logs.sort((a, b) => a.timestamp - b.timestamp);

  await saveAllData(allData);
};

/**
 * Get logs for a specific date
 */
export const getLogsForDate = async (dateString: string): Promise<ActivityLog[]> => {
  const allData = await loadAllData();
  return allData[dateString]?.logs || [];
};

/**
 * Get logs for today
 */
export const getTodayLogs = async (): Promise<ActivityLog[]> => {
  return getLogsForDate(getTodayDateString());
};

/**
 * Get logs for the past N days (including today)
 */
export const getLogsForPastDays = async (days: number): Promise<DayData[]> => {
  const allData = await loadAllData();
  const result: DayData[] = [];
  
  for (let i = 0; i < days; i++) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateString = getDateString(date);
    
    if (allData[dateString]) {
      result.push(allData[dateString]);
    } else {
      result.push({
        date: dateString,
        logs: [],
      });
    }
  }
  
  return result.reverse(); // Return in chronological order
};

/**
 * Delete a specific log entry
 */
export const deleteActivityLog = async (
  dateString: string,
  timestamp: number,
): Promise<void> => {
  const allData = await loadAllData();
  
  if (allData[dateString]) {
    allData[dateString].logs = allData[dateString].logs.filter(
      log => log.timestamp !== timestamp,
    );
    await saveAllData(allData);
  }
};

/**
 * Clear all data (for testing purposes)
 */
export const clearAllData = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.error('Error clearing data:', e);
  }
};

