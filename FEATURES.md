# Dopamine Trend Tracker - Features & Implementation Details

## Core Features

### 1. Activity Tracking System

#### Predefined Activities Dataset
The app includes 29 scientifically-informed activities categorized by their dopamine impact:

**High Dopamine Activities (70-90)**
- Porn (90) - Highest dopamine spike
- Smoking/Nicotine (85)
- Sexual Activity (85)
- Playing Video Games (80)
- Social Media (75)
- Drinking Alcohol (70)
- Using Mobile Phone (70)
- Party/Event (70)
- Travelling (70)

**Medium Dopamine Activities (50-70)**
- Gym/Exercise Intense (65)
- Socializing in-person (65)
- Learning/New Skills (60)
- Listening to Music (60)
- Shopping/Acquisition (60)
- Working on Hobbies (55)
- Calling Friends/Family (55)
- Deep Work/Focus Task (55)

**Low Dopamine Activities (20-50)**
- Eating (Pleasurable/Treat) (50)
- Walking/Nature (50)
- Watching TV/Movies (45)
- Sunlight Exposure (45)
- Eating (Regular/Healthy) (40)
- Reading (Leisure) (40)
- Drinking Coffee (35)
- Meditation/Mindfulness (30)
- Cleaning/Chores (30)
- Napping (20)
- Sleeping (Deep Rest) (10)

**Custom Activities**
- Custom/Manual Entry (user-defined level)

### 2. Trend Visualization

#### Main Chart Features
- **Real-time Line Graph**: Displays dopamine levels throughout the day
- **Dual Line System**:
  - **White Line**: Current day's actual dopamine trend
  - **Yellow Line**: Healthy baseline goal (flat at ~45 level)
- **Smooth Interpolation**: Uses D3 curve algorithms for natural-looking trends
- **24-Hour X-Axis**: Shows time of day from 0:00 to 24:00
- **Dopamine Level Y-Axis**: Scale from 0 to 100

#### Time Range Options
- **1 DAY**: Current day's detailed view (implemented)
- **1 WEEK**: Weekly pattern view (placeholder)
- **1 MONTH**: Monthly trend view (placeholder)

### 3. Data Management

#### Local Storage Implementation
- **Technology**: AsyncStorage (React Native's persistent key-value storage)
- **Data Structure**: JSON-based daily logs
- **Features**:
  - Automatic date organization
  - Chronological sorting by timestamp
  - Efficient retrieval by date
  - Delete functionality
  - Data persistence across app restarts

#### Storage Format
```typescript
{
  "2025-11-02": {
    "date": "2025-11-02",
    "logs": [
      {
        "timestamp": 1730556000000,
        "activity": "Morning Coffee",
        "dopamineLevel": 35
      },
      // ... more logs
    ]
  }
}
```

### 4. User Interface

#### Design Philosophy
- **Minimalist Dark Theme**: Reduces eye strain, matches modern app design
- **High Contrast**: White text on black background for readability
- **Accent Color**: Orange (#FFA500) for interactive elements
- **Goal Color**: Yellow/Gold (#FFD700) for baseline visualization

#### Navigation Structure
- **Bottom Tab Navigation**: 5 tabs for easy access
  1. **Trends**: Main visualization screen (home)
  2. **Add**: Activity logging screen
  3. **History**: Past days view (placeholder)
  4. **Settings**: App configuration (placeholder)
  5. **Home**: Dashboard (placeholder)

#### Screens

##### Trend Screen (Main)
- Chart visualization
- Pull-to-refresh functionality
- Time range selector
- Recent activity summary
- Legend explaining line colors
- Real-time data updates

##### Add Activity Screen
- **Time Picker**: Horizontal scroll for hour selection
- **Activity List**: Scrollable list of predefined activities
- **Activity Cards**: Show activity name and dopamine level
- **Visual Selection**: Active selection highlighted with accent color
- **Custom Input**: Text fields for custom activities
- **Validation**: Ensures valid input before saving
- **Success Feedback**: Alert confirmation on successful save

### 5. Data Visualization Technology

#### Chart Library Stack
- **react-native-svg-charts**: Primary charting library
- **react-native-svg**: SVG rendering engine
- **d3-shape**: Curve interpolation algorithms
- **Grid Component**: For reference lines

#### Chart Customization
- Custom grid styling (dark theme compatible)
- Configurable stroke widths
- Color-coded data series
- Smooth curve rendering (curveMonotoneX)
- Dynamic data point interpolation

### 6. Type Safety

#### TypeScript Implementation
- Fully typed codebase
- Interface definitions for all data structures
- Type-safe storage operations
- Compile-time error checking
- IntelliSense support for development

### 7. Performance Optimizations

#### React Optimizations
- **useCallback**: Memoized callback functions
- **useEffect**: Efficient data loading
- **useState**: Minimal re-renders
- **Key Props**: Proper list rendering

#### Data Optimizations
- Sorted logs for efficient retrieval
- Interpolation only when needed
- Conditional rendering for empty states
- Lazy loading support

### 8. User Experience Features

#### Input Experience
- Large touch targets for mobile
- Horizontal scrolling for time selection
- Search-friendly activity list
- Visual feedback on selection
- Error prevention with validation

#### Visual Feedback
- Active state highlighting
- Loading indicators (via pull-to-refresh)
- Success/error alerts
- Empty state handling
- Dynamic content updates

#### Accessibility Considerations
- High contrast colors
- Large, readable fonts
- Clear visual hierarchy
- Touch-friendly interface
- Descriptive labels

## Technical Implementation Details

### State Management
- **Local Component State**: useState for UI state
- **AsyncStorage**: Persistent data storage
- **Props**: Data flow between components
- **Callbacks**: Parent-child communication

### Navigation Flow
```
App (Navigation Container)
├── Bottom Tab Navigator
    ├── Trend Screen (Home)
    ├── Add Activity Screen
    ├── History Screen (Placeholder)
    ├── Settings Screen (Placeholder)
    └── Home Screen (Placeholder)
```

### Data Flow
```
User Input → Add Activity Screen → AsyncStorage → Trend Screen → Chart Visualization
```

### Chart Data Processing Pipeline
```
Raw Logs → Filter by Date → Convert to Chart Points → Interpolate → Render Chart
```

## Future Enhancement Opportunities

### Short Term
1. Implement 1 WEEK and 1 MONTH views
2. Add History screen with calendar view
3. Settings screen for customization
4. Data export (JSON/CSV)
5. Activity search/filter

### Medium Term
1. Statistics dashboard
2. Goal setting functionality
3. Achievement system
4. Daily/weekly reports
5. Notifications for tracking reminders

### Long Term
1. Cloud backup and sync
2. Multi-device support
3. Social features (compare with friends)
4. AI-powered insights
5. Wearable device integration

## App Icons & Emojis Used

| Screen | Icon | Purpose |
|--------|------|---------|
| Trends | 📊 | Data visualization |
| Add | ➕ | Add new entry |
| History | 📅 | Past records |
| Settings | ⚙️ | Configuration |
| Home | 🏠 | Main dashboard |
| Info | ⓘ | Help information |

## Color Palette

| Name | Hex | Usage |
|------|-----|-------|
| Background | #000000 | Main app background |
| Card Background | #1a1a1a | Card/container backgrounds |
| Primary | #FFFFFF | Main text and lines |
| Secondary | #808080 | Secondary text |
| Accent | #FFA500 | Interactive elements |
| Goal | #FFD700 | Goal line on chart |
| Grid Line | #2a2a2a | Chart grid |
| Input Background | #0f0f0f | Input fields |

## Dependencies Explained

### Core Dependencies
- **react**: UI framework
- **react-native**: Mobile platform
- **@react-navigation/native**: Navigation system
- **@react-navigation/bottom-tabs**: Tab navigation
- **@react-native-async-storage/async-storage**: Local storage
- **react-native-svg**: SVG rendering
- **react-native-svg-charts**: Chart components
- **d3-shape**: Curve algorithms
- **react-native-safe-area-context**: Safe area handling
- **react-native-screens**: Native screen components
- **react-native-gesture-handler**: Touch gestures

### Dev Dependencies
- **typescript**: Type system
- **@types/react**: React type definitions
- **eslint**: Code linting
- **prettier**: Code formatting
- **babel**: JavaScript compiler
- **jest**: Testing framework

## Best Practices Implemented

1. **TypeScript**: Full type safety
2. **Component Organization**: Logical file structure
3. **Code Reusability**: Utility functions
4. **Error Handling**: Try-catch blocks
5. **User Feedback**: Alerts and visual cues
6. **Data Validation**: Input checking
7. **Clean Code**: ESLint and Prettier
8. **Documentation**: Inline comments
9. **Git Ignore**: Proper .gitignore setup
10. **README**: Comprehensive documentation

