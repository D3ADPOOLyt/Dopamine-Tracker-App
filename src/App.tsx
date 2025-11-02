import React, {useEffect, useState} from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {theme} from './constants/theme';
import {TrendScreen} from './screens/TrendScreen';
import {AddActivityScreen} from './screens/AddActivityScreen';

const Tab = createBottomTabNavigator();

const App = () => {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleActivityAdded = () => {
    // Trigger a refresh in the TrendScreen
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={theme.colors.background}
      />
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            headerShown: false,
            tabBarStyle: {
              backgroundColor: theme.colors.background,
              borderTopColor: theme.colors.cardBackground,
              borderTopWidth: 1,
            },
            tabBarActiveTintColor: theme.colors.accent,
            tabBarInactiveTintColor: theme.colors.secondary,
            tabBarLabelStyle: {
              fontSize: 12,
              fontWeight: 'bold',
            },
          }}>
          <Tab.Screen
            name="Trend"
            options={{
              tabBarLabel: 'TRENDS',
              tabBarIcon: ({color}) => (
                <View style={styles.tabIcon}>
                  <TabIcon icon="📊" color={color} />
                </View>
              ),
            }}>
            {() => <TrendScreen key={refreshTrigger} />}
          </Tab.Screen>
          <Tab.Screen
            name="AddActivity"
            options={{
              tabBarLabel: 'ADD',
              tabBarIcon: ({color}) => (
                <View style={styles.tabIcon}>
                  <TabIcon icon="➕" color={color} />
                </View>
              ),
            }}>
            {() => <AddActivityScreen onActivityAdded={handleActivityAdded} />}
          </Tab.Screen>
          <Tab.Screen
            name="History"
            component={HistoryPlaceholder}
            options={{
              tabBarLabel: 'HISTORY',
              tabBarIcon: ({color}) => (
                <View style={styles.tabIcon}>
                  <TabIcon icon="📅" color={color} />
                </View>
              ),
            }}
          />
          <Tab.Screen
            name="Settings"
            component={SettingsPlaceholder}
            options={{
              tabBarLabel: 'SETTINGS',
              tabBarIcon: ({color}) => (
                <View style={styles.tabIcon}>
                  <TabIcon icon="⚙️" color={color} />
                </View>
              ),
            }}
          />
          <Tab.Screen
            name="Home"
            component={HomePlaceholder}
            options={{
              tabBarLabel: 'HOME',
              tabBarIcon: ({color}) => (
                <View style={styles.tabIcon}>
                  <TabIcon icon="🏠" color={color} />
                </View>
              ),
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaView>
  );
};

// Simple tab icon component
const TabIcon: React.FC<{icon: string; color: string}> = ({icon}) => {
  return <View style={styles.iconContainer}><Text style={styles.icon}>{icon}</Text></View>;
};

// Placeholder components for future screens
const HistoryPlaceholder = () => (
  <View style={styles.placeholder}>
    <Text style={styles.placeholderText}>📅</Text>
    <Text style={styles.placeholderTitle}>History</Text>
    <Text style={styles.placeholderSubtitle}>Coming Soon</Text>
  </View>
);

const SettingsPlaceholder = () => (
  <View style={styles.placeholder}>
    <Text style={styles.placeholderText}>⚙️</Text>
    <Text style={styles.placeholderTitle}>Settings</Text>
    <Text style={styles.placeholderSubtitle}>Coming Soon</Text>
  </View>
);

const HomePlaceholder = () => (
  <View style={styles.placeholder}>
    <Text style={styles.placeholderText}>🏠</Text>
    <Text style={styles.placeholderTitle}>Home</Text>
    <Text style={styles.placeholderSubtitle}>Coming Soon</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  tabIcon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 20,
  },
  placeholder: {
    flex: 1,
    backgroundColor: theme.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    fontSize: 64,
    marginBottom: theme.spacing.md,
  },
  placeholderTitle: {
    fontSize: theme.fontSize.xl,
    fontWeight: 'bold',
    color: theme.colors.primary,
    marginBottom: theme.spacing.sm,
  },
  placeholderSubtitle: {
    fontSize: theme.fontSize.md,
    color: theme.colors.secondary,
  },
});

// Import Text from react-native
import {Text} from 'react-native';

export default App;

