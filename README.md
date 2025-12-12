# Accessible Navigation - React Native App

An accessibility-first React Native application with TypeScript built for navigation, vision-based detection, and emergency support. The app prioritizes accessibility features for users with different abilities.

## Features

### Core Navigation
- **Drawer Navigation**: Easy navigation between screens
- **Route Management**: Create and manage custom routes
- **Real-time Location Tracking**: GPS-based navigation with accuracy control
- **Route Statistics**: View route distance, duration, and accessibility features

### Accessibility-First Design
- **Screen Reader Support**: Full VoiceOver/TalkBack integration
- **Text-to-Speech (TTS)**: Audio guidance and announcements
- **Haptic Feedback**: Tactile notifications for user actions
- **High Contrast Mode**: Enhanced visibility for low-vision users
- **Font Size Control**: Small, Medium, Large, Extra Large options
- **Reduce Motion**: Disable animations for motion-sensitive users
- **Bold Text**: Improved readability

### Vision Pipeline (@VisionPipeline)
- **Real-time Detection**: Process video frames for object detection
- **Detection Objects**: Strongly-typed structures for vision results
- **Fusion Instructions**: Schema for processing and combining detections
- **Debug Tools**: Real-time debug screen for pipeline monitoring

### Special Modes
- **Pocket Mode**: Audio-only guidance when phone is in pocket
- **Emergency Mode**: Quick access to emergency services (911)
- **Debug Mode**: Development tools and detection visualization

### Utilities
- **Permission Management**: Unified permission handling for location, camera, etc.
- **Haptic Feedback**: Customizable vibration patterns
- **Data Storage**: Persistent AsyncStorage with prefixed keys
- **Location Services**: Accurate location tracking with configurable frequency

## Project Structure

```
project/
├── app/                          # Expo Router navigation
│   ├── _layout.tsx              # Root layout with stack navigation
│   ├── index.tsx                # Home screen
│   ├── routes.tsx               # Route setup screen
│   ├── detection.tsx            # Detection debug screen
│   ├── settings.tsx             # Settings screen
│   ├── emergency.tsx            # Emergency screen
│   └── pocketmode.tsx           # Pocket mode overlay
├── src/
│   ├── screens/                 # Screen components
│   │   ├── HomeScreen.tsx
│   │   ├── RouteSetupScreen.tsx
│   │   ├── DetectionDebugScreen.tsx
│   │   ├── SettingsScreen.tsx
│   │   ├── EmergencyScreen.tsx
│   │   └── PocketModeOverlay.tsx
│   ├── models/                  # TypeScript type definitions
│   │   ├── Detection.ts         # Vision pipeline types
│   │   ├── Route.ts             # Route and navigation types
│   │   └── AppState.ts          # Global app state types
│   ├── stores/                  # State management (Zustand)
│   │   └── appStore.ts
│   ├── hooks/                   # Custom React hooks
│   │   ├── useLocationTracking.ts
│   │   ├── useAccessibility.ts
│   ├── services/                # Business logic services
│   ├── pipelines/               # Vision pipeline implementations
│   └── utils/                   # Utility functions
│       ├── permissions.ts       # Permission handling
│       ├── haptics.ts          # Haptic feedback
│       ├── tts.ts              # Text-to-speech
│       └── storage.ts          # Persistent storage
├── android/                     # Android native code
│   └── app/src/main/java/com/example/project/
│       └── BackgroundCameraService.java  # Foreground service
├── ios/                         # iOS native code
│   └── SafeFallback.swift       # iOS camera fallback
├── .env                         # Environment variables (development)
├── .env.example                 # Environment variables template
├── .eslintrc.json              # ESLint configuration
├── .prettierrc                  # Prettier configuration
├── jest.config.js              # Jest testing configuration
├── ci.sh                        # CI/CD script
└── README.md                    # This file
```

## Setup Instructions

### Prerequisites
- Node.js 18+ and npm
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (macOS) or Android Emulator
- Xcode (for iOS development)
- Android Studio (for Android development)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and add your API keys:
   - `GOOGLE_MAPS_API_KEY`: For map integration
   - `GEMINI_API_KEY`: For AI features (if applicable)

4. **Verify setup**
   ```bash
   npm run type-check
   ```

## Running the App

### Development Mode
```bash
# Start Expo development server
npm start
```

### Android Simulator
```bash
npm run android
```

### iOS Simulator (macOS only)
```bash
npm run ios
```

### Web (Development only)
```bash
npm run web
```

## Development Commands

### Linting
```bash
npm run lint          # Check for linting issues
npm run lint -- --fix # Auto-fix linting issues
```

### Type Checking
```bash
npm run type-check    # Check TypeScript types
```

### Testing
```bash
npm run test          # Run Jest tests
```

### CI Check
```bash
./ci.sh              # Run all checks (lint, type-check, test)
npm run ci           # Alternative: npm script version
```

## Architecture

### State Management
The app uses **Zustand** for state management. All app state is centralized in `src/stores/appStore.ts`:

- **App Settings**: Theme, accessibility, location, camera
- **Navigation State**: Current route, navigation status
- **Routes**: Managed route list
- **Special Modes**: Emergency mode, pocket mode, debug mode

### Models
Strongly-typed TypeScript interfaces define:
- **Detection**: Vision pipeline results (DetectionObject, FusionInstruction)
- **Route**: Navigation routes and waypoints
- **AppState**: Global application state

### Accessibility
Accessibility features are implemented through:
- React Native `AccessibilityInfo` API
- Custom `useAccessibility` hook
- Text-to-Speech utilities
- Haptic feedback system
- WCAG-compliant component structure

### Vision Pipeline (@VisionPipeline)
The vision pipeline architecture includes:
- **Detection Objects**: Raw detection results with confidence scores
- **Fusion Instructions**: Instructions for processing multiple detections
- **Processed Results**: Merged and filtered detections for UI

Example Detection Object:
```typescript
{
  id: 'detection_12345',
  timestamp: 1234567890,
  type: 'person',
  confidence: 0.95,
  boundingBox: { x: 10, y: 20, width: 50, height: 80 },
  label: 'Person'
}
```

## Platform-Specific Features

### Android
- **Foreground Service**: `BackgroundCameraService.java` enables background camera access
- **Notification Channel**: Android 8+ notification configuration
- **Persistent Notification**: Required for foreground service
- **Permissions**: Configured in `AndroidManifest.xml` (auto-generated by Expo)

### iOS
- **Safe Fallback**: `SafeFallback.swift` implements AVFoundation-based camera
- **Permission Handling**: Graceful degradation for background restrictions
- **Scene Delegate**: Automatic handling through React Native bridge
- **Camera Authorization**: User-facing permission prompts

## API Keys

### Google Maps API
- Used for map features
- Add to `.env` as `GOOGLE_MAPS_API_KEY`
- Get key from [Google Cloud Console](https://console.cloud.google.com)

### Gemini API
- Used for AI features
- Add to `.env` as `GEMINI_API_KEY`
- Get key from [Google AI Studio](https://aistudio.google.com)

## Screens Overview

### HomeScreen
Main entry point showing app status, emergency mode indicator, and navigation shortcuts.

### RouteSetupScreen
Create new routes, view existing routes, and manage waypoints.

### DetectionDebugScreen (@VisionPipeline)
Real-time visualization of vision pipeline detections and fusion instructions. Useful for testing detection algorithms.

### SettingsScreen
Comprehensive accessibility settings:
- Screen reader toggle
- High contrast mode
- Text-to-speech settings
- Haptic feedback toggle
- Location tracking frequency
- Camera background processing

### EmergencyScreen
Dedicated emergency mode with:
- SOS button (911)
- Emergency contact list
- Pulsing visual indicator
- Haptic warnings
- Audio announcements

### PocketModeOverlay
Overlay screen for when phone is in pocket:
- Audio-only guidance
- Screen remains off
- Battery optimized
- Haptic feedback enabled

## Hooks

### useLocationTracking
Track user location in real-time with configurable accuracy.
```typescript
const { location, error, isTracking } = useLocationTracking({
  highAccuracy: true,
  updateInterval: 1000
});
```

### useAccessibility
Access accessibility settings and helper functions.
```typescript
const { announce, fontSize, shouldReduceMotion } = useAccessibility({
  screenName: 'HomeScreen',
  description: 'Welcome to home screen'
});
```

## Utilities

### Permissions (`src/utils/permissions.ts`)
- `requestLocationPermission()`
- `requestBackgroundLocationPermission()`
- `checkLocationPermission()`
- `getPermissionStatuses()`

### Haptics (`src/utils/haptics.ts`)
- `triggerLightHaptic()`
- `triggerMediumHaptic()`
- `triggerHeavyHaptic()`
- `triggerSuccessHaptic()`
- `triggerWarningHaptic()`
- `triggerErrorHaptic()`
- `triggerSelectionHaptic()`

### Text-to-Speech (`src/utils/tts.ts`)
- `speakText(text, options?)`
- `stopSpeaking()`
- `pauseSpeaking()`
- `resumeSpeaking()`
- `announceForAccessibility(text)`
- `getAvailableVoices()`

### Data Storage (`src/utils/storage.ts`)
- `saveData(key, value)`
- `getData(key, defaultValue?)`
- `removeData(key)`
- `clearAllData()`
- `batchSaveData(items)`
- `batchGetData(keys)`

## Testing

The project includes Jest configuration for unit and integration testing:

```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test -- --watch

# Run with coverage
npm run test -- --coverage
```

Test files should be placed in `__tests__` directories with `.test.ts` or `.test.tsx` extensions.

## Linting and Code Quality

### ESLint
Configured for TypeScript with Prettier integration:
- Recommended TypeScript rules
- Prettier formatting enforcement
- No-console warnings
- Unused variables detection

### Prettier
Code formatting configuration:
- 2-space indentation
- Single quotes
- 100-character line width
- Trailing commas (ES5)

### Git Hooks
Pre-commit hooks should validate code before commits (implement via Husky if needed).

## Environment Configuration

The app supports three environments:
- **development** (default): For local development
- **staging**: Pre-production testing
- **production**: Live deployment

Switch environments by updating `.env`:
```bash
ENV=production
GOOGLE_MAPS_API_KEY=<prod-key>
GEMINI_API_KEY=<prod-key>
```

## Accessibility Notes

### Screen Reader Support
- All interactive elements have `accessibilityLabel`
- Heading hierarchy with `accessibilityRole="header"`
- Proper role assignments (button, switch, alert, etc.)
- Helpful hints with `accessibilityHint`

### Visual Accessibility
- Color contrast meets WCAG AA standards
- Font sizes are user-adjustable
- High contrast mode available
- No important information conveyed by color alone

### Motor Accessibility
- Large touch targets (min 44x44 points)
- Clear focus indicators
- Haptic feedback for confirmation
- Alternative input methods supported

### Hearing Accessibility
- Visual indicators for audio cues
- Text alternatives for sound alerts
- Haptic feedback as alternative to sound
- Captions for audio content (when applicable)

## Troubleshooting

### App won't start
1. Clear cache: `expo start --clear`
2. Reinstall dependencies: `rm -rf node_modules && npm install`
3. Check Node.js version: `node --version` (should be 18+)

### Location not working
- Ensure location permission is granted in device settings
- Check `settings.location.trackingEnabled` in app state
- Verify GPS is enabled on device

### TTS not working
- Check `settings.accessibility.textToSpeechEnabled`
- Ensure device volume is not muted
- Verify language support on device

### Android foreground service issues
- Ensure app has required permissions in AndroidManifest.xml
- Check notification channel configuration
- Verify app target API level

### iOS camera issues
- Review privacy settings in Info.plist
- Ensure camera permission is granted
- Check NSCameraUsageDescription in Info.plist

## Contributing

When adding new features:

1. **Accessibility First**: All features must be accessible
2. **Type Safety**: Use TypeScript for all code
3. **Code Quality**: Follow ESLint rules and Prettier formatting
4. **Tests**: Add unit tests for new functionality
5. **Documentation**: Update README for user-facing changes
6. **Comments**: Use `@` annotations for special functionality:
   - `@VisionPipeline` for vision-related code
   - `@Accessibility` for accessibility features
   - `@AndroidService` for Android services
   - `@iOSSafeApproach` for iOS-specific implementations

## Performance Optimization

### Location Tracking
- Adjust `frequencyMs` in settings to balance accuracy vs battery
- Use `highAccuracy` option sparingly
- Disable tracking when not needed

### Vision Pipeline
- Throttle detection processing
- Clear old detections periodically
- Monitor memory usage in debug screen

### App State
- Use Zustand selectors for component subscription
- Avoid unnecessary re-renders
- Profile with React DevTools

## Security

- Never commit `.env` files with real API keys
- Use environment variable validation
- Sanitize user input before processing
- Implement proper error boundaries
- Use HTTPS for all API calls

## License

[Add license information here]

## Support

For issues and questions:
1. Check troubleshooting section
2. Review error logs in console
3. Enable debug mode for detailed information
4. Contact development team

## Version History

### v1.0.0 (Current)
- Initial release
- Core navigation and routing
- Accessibility-first design
- Vision pipeline framework
- Emergency and pocket modes
- Android and iOS support

---

**Last Updated**: December 2024  
**Status**: Active Development
