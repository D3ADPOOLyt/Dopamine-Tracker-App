# Dopamine Trend Tracker

A minimalist, dark-themed React Native Android app for tracking and visualizing daily dopamine trends based on user-entered activities.

![App Screenshot](Screenshot%202025-11-01%20232950.png)

## Features

- **Dark Theme UI**: Sleek black background with white text for comfortable viewing
- **Activity Logging**: Track 29 predefined activities with their dopamine impact levels
- **Real-time Visualization**: View your dopamine trends throughout the day with interactive charts
- **Goal Tracking**: Compare your actual dopamine levels against a healthy baseline
- **Time-based Tracking**: Log activities at specific times throughout the day
- **Custom Activities**: Add your own activities with custom dopamine levels
- **Local Storage**: All data is stored locally on your device using AsyncStorage

## Installation

### Prerequisites

- Node.js (>= 18)
- React Native development environment set up
- Android SDK
- Android emulator or physical Android device

### Setup

1. **Install dependencies:**

```bash
npm install
```

2. **Install iOS Pods (if developing for iOS):**

```bash
cd ios && pod install && cd ..
```

3. **Run on Android:**

```bash
npm run android
```

4. **Run on iOS:**

```bash
npm run ios
```

## Project Structure

```
DopamineTrend/
├── android/                  # Android native code
├── src/
│   ├── App.tsx              # Main app component with navigation
│   ├── constants/
│   │   ├── activities.ts    # Predefined activities dataset
│   │   └── theme.ts         # App theme configuration
│   ├── screens/
│   │   ├── TrendScreen.tsx      # Main trend visualization screen
│   │   └── AddActivityScreen.tsx # Activity logging screen
│   ├── types/
│   │   └── index.ts         # TypeScript type definitions
│   └── utils/
│       ├── storage.ts       # AsyncStorage helper functions
│       └── chartData.ts     # Chart data processing utilities
├── package.json
└── README.md
```

## Usage

### Logging Activities

1. Navigate to the **ADD** tab in the bottom navigation
2. Select the time when the activity occurred
3. Choose an activity from the predefined list (or select "Custom/Manual Entry")
4. For custom activities, enter a name and dopamine level (0-100)
5. Tap **ADD ACTIVITY** to save

### Viewing Trends

1. The **TRENDS** tab shows your daily dopamine pattern
2. **White line**: Your current day's dopamine trend
3. **Yellow line**: The healthy dopamine baseline goal
4. Pull down to refresh the chart
5. Switch between 1 DAY, 1 WEEK, and 1 MONTH views (currently only 1 DAY is implemented)

## Dopamine Levels

Activities are rated on a scale of 0-100, representing their dopamine impact:

- **High (70-90)**: Social media, video games, nicotine, alcohol
- **Medium (50-70)**: Exercise, socializing, learning, music
- **Low (20-50)**: Walking, reading, healthy eating
- **Baseline (10-30)**: Sleep, meditation, mindfulness

## Tech Stack

- **React Native** (0.73.2) - Mobile app framework
- **TypeScript** - Type safety
- **React Navigation** - Screen navigation
- **AsyncStorage** - Local data persistence
- **react-native-svg-charts** - Chart visualization
- **d3-shape** - Curve interpolation for smooth lines

## Development

### Available Scripts

- `npm start` - Start Metro bundler
- `npm run android` - Run on Android
- `npm run ios` - Run on iOS
- `npm run lint` - Run ESLint
- `npm test` - Run tests

### Building for Production

**Android:**

```bash
cd android
./gradlew assembleRelease
```

The APK will be available at `android/app/build/outputs/apk/release/app-release.apk`

## Data Storage

All activity logs are stored locally using AsyncStorage with the following structure:

```typescript
{
  "YYYY-MM-DD": {
    "date": "YYYY-MM-DD",
    "logs": [
      {
        "timestamp": 1234567890000,
        "activity": "Activity Name",
        "dopamineLevel": 75
      }
    ]
  }
}
```

## Future Enhancements

- [ ] 1 WEEK and 1 MONTH view implementations
- [ ] History screen to view past days
- [ ] Data export functionality
- [ ] Push notifications for activity reminders
- [ ] Statistics and insights
- [ ] Goal setting and achievements
- [ ] Cloud backup and sync

## License

MIT License

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For issues and questions, please open an issue on the GitHub repository.

