# Quick Start Guide - Dopamine Trend Tracker

Get up and running in 5 minutes!

## Prerequisites Check

Before starting, ensure you have:
- [ ] Node.js installed (version 18+)
- [ ] Android Studio installed
- [ ] Android SDK configured
- [ ] USB debugging enabled (if using physical device) or emulator running

## 3-Step Installation

### Step 1: Install Dependencies

**Windows:**
```bash
package-install.bat
```

**macOS/Linux:**
```bash
chmod +x package-install.sh
./package-install.sh
```

**Or manually:**
```bash
npm install
```

### Step 2: Start Metro Bundler

```bash
npm start
```

Leave this terminal window open!

### Step 3: Run the App

Open a **NEW terminal window** and run:

```bash
npm run android
```

The app will install and launch on your device/emulator.

## First Time Using the App

### 1. Add Your First Activity

1. Open the app
2. Tap the **➕ ADD** tab at the bottom
3. Select a time (e.g., current hour)
4. Choose an activity from the list (e.g., "Drinking Coffee (Caffeine)")
5. Tap **ADD ACTIVITY**
6. You'll see a success message!

### 2. View Your Trend

1. Tap the **📊 TRENDS** tab at the bottom
2. You'll see your dopamine level plotted on the chart
3. The **white line** shows your actual levels
4. The **yellow line** shows the healthy goal baseline
5. Pull down to refresh the chart

### 3. Add More Activities

Add 2-3 more activities throughout your day to see a real trend:

**Morning:**
- Sunlight Exposure (Morning) - Level 45
- Drinking Coffee (Caffeine) - Level 35
- Deep Work/Focus Task - Level 55

**Afternoon:**
- Eating (Pleasurable/Treat) - Level 50
- Walking/Nature - Level 50

**Evening:**
- Socializing (in-person) - Level 65
- Reading (Leisure) - Level 40
- Sleeping (Deep Rest) - Level 10

## Understanding the App

### Dopamine Levels Explained

| Range | Category | Examples |
|-------|----------|----------|
| 70-90 | High | Social media, video games, nicotine |
| 50-70 | Medium | Exercise, learning, music |
| 30-50 | Low-Medium | Walking, reading, coffee |
| 10-30 | Baseline | Sleep, meditation, mindfulness |

### The Goal

Keep your dopamine trend close to the **yellow baseline** (~45 level) throughout the day for a stable, healthy pattern. Avoid too many spikes from high-dopamine activities.

## Navigation Tabs

| Icon | Tab | Purpose |
|------|-----|---------|
| 📊 | TRENDS | View your dopamine chart (main screen) |
| ➕ | ADD | Log new activities |
| 📅 | HISTORY | Coming soon - view past days |
| ⚙️ | SETTINGS | Coming soon - app settings |
| 🏠 | HOME | Coming soon - dashboard |

## Common Issues & Quick Fixes

### "Metro bundler not found"
```bash
npm start -- --reset-cache
```

### "App won't install"
```bash
adb uninstall com.dopaminetrend
npm run android
```

### "Can't connect to device"
```bash
adb devices
adb reverse tcp:8081 tcp:8081
```

### "Build failed"
```bash
cd android
./gradlew clean
cd ..
npm run android
```

## Daily Usage Tips

### Morning Routine
1. Open app
2. Log your morning activities:
   - Waking up time
   - Morning sunlight exposure
   - Coffee/breakfast
   - Exercise or commute

### Throughout the Day
- Log activities as they happen
- Or set aside 2-3 times per day to batch-log
- Be honest about high-dopamine activities

### Evening Review
1. Check your trend chart
2. See how your day's pattern looks
3. Compare to the yellow goal line
4. Plan for tomorrow

## Sample Day Log

Here's an example of a balanced day:

| Time | Activity | Level |
|------|----------|-------|
| 07:00 | Sleeping (Deep Rest) | 10 |
| 08:00 | Sunlight Exposure (Morning) | 45 |
| 09:00 | Drinking Coffee (Caffeine) | 35 |
| 10:00 | Deep Work/Focus Task | 55 |
| 12:00 | Eating (Regular/Healthy) | 40 |
| 13:00 | Walking/Nature | 50 |
| 15:00 | Learning/New Skills | 60 |
| 18:00 | Gym/Exercise (Intense) | 65 |
| 19:00 | Eating (Pleasurable/Treat) | 50 |
| 20:00 | Socializing (in-person) | 65 |
| 21:00 | Reading (Leisure) | 40 |
| 22:00 | Meditation/Mindfulness | 30 |
| 23:00 | Sleeping (Deep Rest) | 10 |

This creates a nice, stable trend with moderate variations!

## Custom Activities

To log something not in the list:

1. Tap **➕ ADD**
2. Scroll to the bottom of activities
3. Select **"Custom/Manual Entry"**
4. Enter activity name (e.g., "Playing Guitar")
5. Enter dopamine level (0-100, estimate based on intensity)
6. Tap **ADD ACTIVITY**

### Custom Level Guidelines

- **10-30**: Very relaxing, restorative activities
- **30-50**: Moderate activities, daily tasks
- **50-70**: Engaging but balanced activities
- **70-90**: Highly stimulating activities (use sparingly)

## Pro Tips

### 1. Consistency is Key
Log activities at the same times each day for better pattern recognition.

### 2. Be Honest
Don't hide high-dopamine activities - tracking them helps you understand your patterns.

### 3. Look for Patterns
After a week, you'll see trends:
- Which activities spike your dopamine
- What times of day you're most balanced
- Which activities help you stay in the "goal zone"

### 4. Aim for the Yellow Line
The yellow baseline represents a healthy, sustainable dopamine level. Try to keep your trend close to it.

### 5. Avoid Roller Coasters
Big spikes and crashes in dopamine can affect your mood and energy. Aim for gentle curves.

## Data Privacy

All your data is stored **locally on your device** using AsyncStorage. Nothing is sent to the cloud or any server. Your dopamine tracking is completely private.

## Getting Help

### Need more detailed info?
- See `README.md` for full documentation
- See `SETUP.md` for detailed setup instructions
- See `FEATURES.md` for feature breakdown

### Technical issues?
1. Check the troubleshooting section in `SETUP.md`
2. Try restarting Metro bundler
3. Try cleaning and rebuilding: `cd android && ./gradlew clean`

### Questions about activities?
All 29 predefined activities are scientifically informed estimates of dopamine impact. Use them as guidelines, not absolute values.

## What's Next?

After you're comfortable with the basics:

1. **Track for a Week**: Log activities consistently for 7 days
2. **Review Patterns**: Look at your trends over time
3. **Adjust Habits**: Use insights to balance your dopamine
4. **Set Goals**: Try to keep your trend closer to the baseline
5. **Stay Consistent**: Make it part of your daily routine

## Keyboard Shortcuts (for Development)

| Key | Action |
|-----|--------|
| R (twice) | Reload app |
| D | Open debug menu |
| Cmd/Ctrl + M | Open dev menu |

## Building Your First Day's Trend

**Goal:** Create a visible trend line by logging 5+ activities

1. **Start with wake up** (8:00 AM):
   - Activity: "Sleeping (Deep Rest)" - Level 10

2. **Morning** (9:00 AM):
   - Activity: "Drinking Coffee (Caffeine)" - Level 35

3. **Midday** (12:00 PM):
   - Activity: "Eating (Regular/Healthy)" - Level 40

4. **Afternoon** (3:00 PM):
   - Activity: "Deep Work/Focus Task" - Level 55

5. **Evening** (6:00 PM):
   - Activity: "Gym/Exercise (Intense)" - Level 65

6. **Night** (10:00 PM):
   - Activity: "Reading (Leisure)" - Level 40

Now go to **TRENDS** tab and see your day's dopamine curve!

## Success!

You're now tracking your dopamine trends! 🎉

Remember:
- Log activities honestly
- Check your trends regularly
- Aim for stability over spikes
- Use insights to improve your habits

Happy tracking! 📊✨

