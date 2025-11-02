# Setup Guide for Dopamine Trend Tracker

This guide will help you set up and run the Dopamine Trend Tracker app on your Android device.

## Prerequisites

Before you begin, ensure you have the following installed:

1. **Node.js** (version 18 or higher)
   - Download from [nodejs.org](https://nodejs.org/)

2. **React Native development environment**
   - Follow the [React Native Environment Setup](https://reactnative.dev/docs/environment-setup)
   - Choose "React Native CLI Quickstart" (not Expo)
   - Select your development OS and "Android" as target OS

3. **Android Studio**
   - Download from [developer.android.com](https://developer.android.com/studio)
   - Install Android SDK (API 34 recommended)
   - Set up Android emulator or connect a physical device

4. **Java Development Kit (JDK)**
   - JDK 17 or higher is recommended
   - Can be installed via Android Studio or separately

## Step-by-Step Setup

### 1. Install Dependencies

Open a terminal/command prompt in the project directory and run:

```bash
npm install
```

This will install all required Node.js packages.

### 2. Configure Android Environment Variables

#### Windows:
```powershell
# Add to System Environment Variables:
ANDROID_HOME=C:\Users\YourUsername\AppData\Local\Android\Sdk
```

Add to PATH:
```
%ANDROID_HOME%\platform-tools
%ANDROID_HOME%\emulator
%ANDROID_HOME%\tools
%ANDROID_HOME%\tools\bin
```

#### macOS/Linux:
Add to `~/.bash_profile` or `~/.zshrc`:
```bash
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

Then run:
```bash
source ~/.bash_profile  # or source ~/.zshrc
```

### 3. Generate Debug Keystore (if needed)

The project includes a debug keystore configuration. If you need to generate it:

```bash
cd android/app
keytool -genkey -v -keystore debug.keystore -storepass android -alias androiddebugkey -keypass android -keyalg RSA -keysize 2048 -validity 10000
```

### 4. Start Metro Bundler

In the project root directory:

```bash
npm start
```

Keep this terminal window open.

### 5. Run on Android

#### Option A: Using Android Emulator

1. Open Android Studio
2. Go to **Tools > Device Manager**
3. Create or start an Android Virtual Device (AVD)
4. In a new terminal, run:

```bash
npm run android
```

#### Option B: Using Physical Device

1. Enable **Developer Options** on your Android device:
   - Go to **Settings > About Phone**
   - Tap **Build Number** 7 times

2. Enable **USB Debugging**:
   - Go to **Settings > Developer Options**
   - Enable **USB Debugging**

3. Connect your device via USB

4. Verify device connection:
```bash
adb devices
```

5. Run the app:
```bash
npm run android
```

## Troubleshooting

### Metro Bundler Issues

If you encounter caching issues:
```bash
npm start -- --reset-cache
```

### Gradle Build Failures

Clear Gradle cache:
```bash
cd android
./gradlew clean
cd ..
```

### Port Already in Use

Kill the process using port 8081:

**Windows:**
```powershell
netstat -ano | findstr :8081
taskkill /PID <PID> /F
```

**macOS/Linux:**
```bash
lsof -ti:8081 | xargs kill -9
```

### App Not Installing

Uninstall previous version:
```bash
adb uninstall com.dopaminetrend
```

Then reinstall:
```bash
npm run android
```

### TypeScript Errors

Ensure TypeScript is properly configured:
```bash
npx tsc --noEmit
```

## Project Structure

```
DopamineTrend/
├── android/              # Android native code
├── src/
│   ├── App.tsx          # Main app component
│   ├── constants/       # App constants (theme, activities)
│   ├── screens/         # Screen components
│   ├── types/           # TypeScript types
│   └── utils/           # Utility functions
├── package.json         # Dependencies
└── tsconfig.json        # TypeScript configuration
```

## Development Tips

### Hot Reload

- **Fast Refresh**: Automatically enabled (saves trigger reload)
- **Manual Reload**: Shake device or press `R` twice in terminal
- **Debug Menu**: Shake device or `Cmd+M` (Mac) / `Ctrl+M` (Windows)

### Debugging

1. Open Debug Menu on device
2. Select "Debug"
3. Chrome DevTools will open at `http://localhost:8081/debugger-ui`

### Viewing Logs

```bash
# Android logs
npx react-native log-android

# Or use adb directly
adb logcat
```

### Building Release APK

```bash
cd android
./gradlew assembleRelease
```

APK location: `android/app/build/outputs/apk/release/app-release.apk`

## Common Commands

| Command | Description |
|---------|-------------|
| `npm start` | Start Metro bundler |
| `npm run android` | Run on Android |
| `npm run lint` | Run ESLint |
| `npm test` | Run tests |
| `adb devices` | List connected devices |
| `adb reverse tcp:8081 tcp:8081` | Reverse port for physical device |

## Next Steps

After successful installation:

1. Open the app on your device
2. Navigate to the **ADD** tab to log your first activity
3. View your dopamine trend on the **TRENDS** tab
4. Explore different activities and track your daily patterns

## Support

If you encounter issues:

1. Check this guide's Troubleshooting section
2. Review [React Native documentation](https://reactnative.dev/docs/getting-started)
3. Open an issue on the project repository

## Additional Resources

- [React Native Docs](https://reactnative.dev/)
- [Android Developer Guide](https://developer.android.com/guide)
- [React Navigation Docs](https://reactnavigation.org/)
- [AsyncStorage Docs](https://react-native-async-storage.github.io/async-storage/)

