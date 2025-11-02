import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {theme} from '../constants/theme';
import {ACTIVITIES} from '../constants/activities';
import {addActivityLog} from '../utils/storage';

interface AddActivityScreenProps {
  onActivityAdded?: () => void;
}

export const AddActivityScreen: React.FC<AddActivityScreenProps> = ({
  onActivityAdded,
}) => {
  const [selectedActivity, setSelectedActivity] = useState<string>('');
  const [customActivity, setCustomActivity] = useState<string>('');
  const [customLevel, setCustomLevel] = useState<string>('50');
  const [selectedTime, setSelectedTime] = useState<Date>(new Date());

  const handleAddActivity = async () => {
    let activityName = selectedActivity;
    let dopamineLevel = 50;

    // If custom activity is selected or entered
    if (selectedActivity === 'Custom/Manual Entry') {
      if (!customActivity.trim()) {
        Alert.alert('Error', 'Please enter a custom activity name');
        return;
      }
      activityName = customActivity.trim();
      const level = parseInt(customLevel, 10);
      if (isNaN(level) || level < 0 || level > 100) {
        Alert.alert('Error', 'Please enter a dopamine level between 0 and 100');
        return;
      }
      dopamineLevel = level;
    } else {
      // Find the dopamine level from predefined activities
      const activity = ACTIVITIES.find(a => a.activity === selectedActivity);
      if (!activity) {
        Alert.alert('Error', 'Please select an activity');
        return;
      }
      dopamineLevel = activity.level;
    }

    try {
      await addActivityLog(activityName, dopamineLevel, selectedTime.getTime());
      Alert.alert('Success', 'Activity logged successfully!');
      
      // Reset form
      setSelectedActivity('');
      setCustomActivity('');
      setCustomLevel('50');
      setSelectedTime(new Date());
      
      // Notify parent component
      onActivityAdded?.();
    } catch (error) {
      Alert.alert('Error', 'Failed to save activity');
      console.error('Error saving activity:', error);
    }
  };

  const handleTimeChange = (hours: number) => {
    const newTime = new Date();
    newTime.setHours(hours);
    newTime.setMinutes(0);
    setSelectedTime(newTime);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView style={styles.scrollView}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.icon}>➕</Text>
          <Text style={styles.title}>LOG ACTIVITY</Text>
          <Text style={styles.subtitle}>Track your dopamine activities</Text>
        </View>

        {/* Time Selector */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>TIME OF ACTIVITY</Text>
          <View style={styles.timeSelector}>
            <Text style={styles.timeDisplay}>
              {selectedTime.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </Text>
            <View style={styles.timePicker}>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.timeScroll}>
                {Array.from({length: 24}, (_, i) => i).map(hour => (
                  <TouchableOpacity
                    key={hour}
                    style={[
                      styles.timeButton,
                      selectedTime.getHours() === hour &&
                        styles.timeButtonActive,
                    ]}
                    onPress={() => handleTimeChange(hour)}>
                    <Text
                      style={[
                        styles.timeButtonText,
                        selectedTime.getHours() === hour &&
                          styles.timeButtonTextActive,
                      ]}>
                      {hour}:00
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </View>
        </View>

        {/* Activity Selector */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>SELECT ACTIVITY</Text>
          <View style={styles.activityList}>
            {ACTIVITIES.map((activity, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.activityButton,
                  selectedActivity === activity.activity &&
                    styles.activityButtonActive,
                ]}
                onPress={() => setSelectedActivity(activity.activity)}>
                <View style={styles.activityContent}>
                  <Text
                    style={[
                      styles.activityText,
                      selectedActivity === activity.activity &&
                        styles.activityTextActive,
                    ]}>
                    {activity.activity}
                  </Text>
                  <View style={styles.levelBadge}>
                    <Text style={styles.levelText}>{activity.level}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Custom Activity Input */}
        {selectedActivity === 'Custom/Manual Entry' && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>CUSTOM ACTIVITY</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter activity name"
              placeholderTextColor={theme.colors.secondary}
              value={customActivity}
              onChangeText={setCustomActivity}
            />
            <Text style={[styles.sectionTitle, {marginTop: theme.spacing.md}]}>
              DOPAMINE LEVEL (0-100)
            </Text>
            <TextInput
              style={styles.input}
              placeholder="50"
              placeholderTextColor={theme.colors.secondary}
              value={customLevel}
              onChangeText={setCustomLevel}
              keyboardType="numeric"
            />
          </View>
        )}

        {/* Add Button */}
        <TouchableOpacity
          style={[
            styles.addButton,
            !selectedActivity && styles.addButtonDisabled,
          ]}
          onPress={handleAddActivity}
          disabled={!selectedActivity}>
          <Text style={styles.addButtonText}>ADD ACTIVITY</Text>
        </TouchableOpacity>

        <View style={{height: theme.spacing.xl}} />
      </ScrollView>
    </KeyboardAvoidingView>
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
  section: {
    paddingHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.primary,
    fontWeight: 'bold',
    marginBottom: theme.spacing.sm,
    letterSpacing: 1,
  },
  timeSelector: {
    backgroundColor: theme.colors.cardBackground,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
  },
  timeDisplay: {
    fontSize: theme.fontSize.xl,
    color: theme.colors.primary,
    textAlign: 'center',
    marginBottom: theme.spacing.md,
    fontWeight: 'bold',
  },
  timePicker: {
    height: 50,
  },
  timeScroll: {
    flexGrow: 0,
  },
  timeButton: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    marginRight: theme.spacing.sm,
    backgroundColor: theme.colors.buttonBackground,
    borderRadius: theme.borderRadius.sm,
  },
  timeButtonActive: {
    backgroundColor: theme.colors.accent,
  },
  timeButtonText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.secondary,
  },
  timeButtonTextActive: {
    color: theme.colors.background,
    fontWeight: 'bold',
  },
  activityList: {
    gap: theme.spacing.sm,
  },
  activityButton: {
    backgroundColor: theme.colors.cardBackground,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  activityButtonActive: {
    borderColor: theme.colors.accent,
  },
  activityContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  activityText: {
    fontSize: theme.fontSize.md,
    color: theme.colors.secondary,
    flex: 1,
  },
  activityTextActive: {
    color: theme.colors.primary,
    fontWeight: 'bold',
  },
  levelBadge: {
    backgroundColor: theme.colors.buttonBackground,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.sm,
  },
  levelText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.accent,
    fontWeight: 'bold',
  },
  input: {
    backgroundColor: theme.colors.inputBackground,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    fontSize: theme.fontSize.md,
    color: theme.colors.primary,
    borderWidth: 1,
    borderColor: theme.colors.cardBackground,
  },
  addButton: {
    backgroundColor: theme.colors.accent,
    marginHorizontal: theme.spacing.md,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
  },
  addButtonDisabled: {
    backgroundColor: theme.colors.buttonBackground,
    opacity: 0.5,
  },
  addButtonText: {
    fontSize: theme.fontSize.lg,
    color: theme.colors.background,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});

