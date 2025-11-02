import React, {useCallback, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import TrendChart from '../components/TrendChart';
import {theme} from '../constants/theme';
import {getTodayLogs} from '../utils/storage';
import {ActivityLog, TimeRange} from '../types';
import {
  logsToChartData,
  generateGoalLineData,
  interpolateData,
  ChartDataPoint,
} from '../utils/chartData';

const {width} = Dimensions.get('window');
const CHART_HEIGHT = 350;
const CHART_WIDTH_OFFSET = 40; // y-axis label column width

export const TrendScreen: React.FC = () => {
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [selectedRange, setSelectedRange] = useState<TimeRange>('1DAY');
  const [refreshing, setRefreshing] = useState(false);

  const loadData = useCallback(async () => {
    const todayLogs = await getTodayLogs();
    setLogs(todayLogs);
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  }, [loadData]);

  // Convert logs to chart data
  const currentDayData = interpolateData(logsToChartData(logs));
  const goalData = generateGoalLineData();

  const currentSeries =
    currentDayData.length > 0 ? currentDayData : [{x: 0, y: 50}];

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={theme.colors.primary}
          />
        }>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.icon}>📊</Text>
          <Text style={styles.title}>DOPAMINE TREND</Text>
          <Text style={styles.subtitle}>% SOS: 0.0 (All week)</Text>
        </View>

        {/* Chart Container */}
        <View style={styles.chartContainer}>
          <View style={styles.chartWrapper}>
            {/* Y-axis labels */}
            <View style={styles.yAxisLabels}>
              <Text style={styles.axisLabel}>1.0E</Text>
              <Text style={styles.axisLabel}>0.5E</Text>
              <Text style={styles.axisLabel}>0</Text>
            </View>

            {/* Chart */}
            <View style={styles.chart}>
              <TrendChart
                width={width - CHART_WIDTH_OFFSET - theme.spacing.md * 2}
                height={CHART_HEIGHT}
                goal={goalData}
                current={currentSeries}
              />
            </View>
          </View>

          {/* X-axis labels */}
          <View style={styles.xAxisLabels}>
            <Text style={styles.axisLabel}>MAR 0</Text>
            <Text style={styles.axisLabel}>MAR 6</Text>
            <Text style={styles.axisLabel}>MAR 12</Text>
            <Text style={styles.axisLabel}>MAR 18</Text>
            <Text style={styles.axisLabel}>MAR 24</Text>
          </View>
        </View>

        {/* Time Range Selector */}
        <View style={styles.timeRangeContainer}>
          <TouchableOpacity
            style={[
              styles.timeRangeButton,
              selectedRange === '1DAY' && styles.timeRangeButtonActive,
            ]}
            onPress={() => setSelectedRange('1DAY')}>
            <Text
              style={[
                styles.timeRangeText,
                selectedRange === '1DAY' && styles.timeRangeTextActive,
              ]}>
              1 DAY
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.timeRangeButton,
              selectedRange === '1WEEK' && styles.timeRangeButtonActive,
            ]}
            onPress={() => setSelectedRange('1WEEK')}>
            <Text
              style={[
                styles.timeRangeText,
                selectedRange === '1WEEK' && styles.timeRangeTextActive,
              ]}>
              1 WEEK
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.timeRangeButton,
              selectedRange === '1MONTH' && styles.timeRangeButtonActive,
            ]}
            onPress={() => setSelectedRange('1MONTH')}>
            <Text
              style={[
                styles.timeRangeText,
                selectedRange === '1MONTH' && styles.timeRangeTextActive,
              ]}>
              1 MONTH
            </Text>
          </TouchableOpacity>
        </View>

        {/* Info Icon */}
        <View style={styles.infoContainer}>
          <Text style={styles.infoIcon}>ⓘ</Text>
        </View>

        {/* Legend */}
        <View style={styles.legendContainer}>
          <View style={styles.legendItem}>
            <View
              style={[styles.legendLine, {backgroundColor: theme.colors.primary}]}
            />
            <Text style={styles.legendText}>WHITE TREND IS CURRENT DAY DOPAMINE TREND</Text>
          </View>
          <View style={styles.legendItem}>
            <View
              style={[styles.legendLine, {backgroundColor: theme.colors.goal}]}
            />
            <Text style={styles.legendText}>YELLOW TREND IS DOPAMINE TREND GOAL</Text>
          </View>
        </View>

        {/* Activity Log Summary */}
        {logs.length > 0 && (
          <View style={styles.logSummary}>
            <Text style={styles.logSummaryTitle}>
              Today's Activities: {logs.length}
            </Text>
            {logs.slice(-3).reverse().map((log, index) => {
              const time = new Date(log.timestamp).toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
              });
              return (
                <Text key={index} style={styles.logItem}>
                  {time} - {log.activity} (Level: {log.dopamineLevel})
                </Text>
              );
            })}
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    paddingTop: theme.spacing.xl,
    paddingBottom: theme.spacing.lg,
  },
  icon: {
    fontSize: 32,
    marginBottom: theme.spacing.sm,
  },
  title: {
    fontSize: theme.fontSize.xl,
    fontWeight: 'bold',
    color: theme.colors.primary,
    letterSpacing: 2,
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.secondary,
  },
  chartContainer: {
    paddingHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  chartWrapper: {
    flexDirection: 'row',
  },
  yAxisLabels: {
    width: 40,
    justifyContent: 'space-between',
    paddingVertical: 20,
    marginRight: theme.spacing.xs,
  },
  chart: {
    flex: 1,
  },
  xAxisLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginLeft: 40,
    marginTop: theme.spacing.xs,
  },
  axisLabel: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.secondary,
  },
  timeRangeContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: theme.spacing.md,
    paddingVertical: theme.spacing.lg,
  },
  timeRangeButton: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
  },
  timeRangeButtonActive: {
    borderBottomWidth: 2,
    borderBottomColor: theme.colors.accent,
  },
  timeRangeText: {
    fontSize: theme.fontSize.md,
    color: theme.colors.secondary,
    fontWeight: '600',
  },
  timeRangeTextActive: {
    color: theme.colors.primary,
  },
  infoContainer: {
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  infoIcon: {
    fontSize: 24,
    color: theme.colors.accent,
  },
  legendContainer: {
    paddingHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.xl,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  legendLine: {
    width: 30,
    height: 3,
    marginRight: theme.spacing.sm,
  },
  legendText: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.primary,
    letterSpacing: 1,
  },
  logSummary: {
    paddingHorizontal: theme.spacing.md,
    paddingBottom: theme.spacing.xl,
  },
  logSummaryTitle: {
    fontSize: theme.fontSize.md,
    color: theme.colors.primary,
    fontWeight: 'bold',
    marginBottom: theme.spacing.sm,
  },
  logItem: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.secondary,
    marginBottom: theme.spacing.xs,
  },
});

