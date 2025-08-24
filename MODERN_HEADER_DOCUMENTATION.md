# 🚀 ModernHeader Component Documentation

## 🌟 Overview

The `ModernHeader` component is a comprehensive, responsive top bar designed specifically for medical apps built with React Native (Expo). It automatically handles all modern device configurations including notches, punch-hole cameras, Dynamic Islands, and provides a professional, medical-grade user experience.

## ✨ Key Features

### **🔒 Safe Area Handling**
- **Automatic Detection**: Automatically detects device safe areas
- **Notch Support**: Proper spacing for iPhone notches
- **Dynamic Island**: Compatible with iPhone 14 Pro+ Dynamic Island
- **Punch-Hole Cameras**: Android device camera cutout support
- **Status Bar Integration**: Never overlaps with system status bar

### **📱 Responsive Design**
- **All Screen Sizes**: Adapts to phones, tablets, and large screens
- **Platform Optimization**: iOS and Android specific behaviors
- **Orientation Support**: Portrait and landscape mode support
- **Dynamic Height**: Automatically adjusts based on content and device

### **🎨 Multiple Variants**
- **Default**: Standard medical app header with brand colors
- **Elevated**: Clean white header with shadows
- **Transparent**: Transparent background with parallax effects
- **Gradient**: Branded gradient background

### **⚡ Medical App Features**
- **Emergency Button**: Prominent emergency access button
- **Notification System**: Badge counters and notification handling
- **Medical Icons**: Healthcare-specific iconography
- **Accessibility**: WCAG compliant design

## 🎯 Component Props

### **Header Content**
```typescript
interface ModernHeaderProps {
  // Basic content
  title?: string;                    // Main header title
  subtitle?: string;                 // Optional subtitle
  showLogo?: boolean;                // Show/hide app logo
  logoSource?: any;                  // Logo image source
  
  // Navigation
  showBackButton?: boolean;          // Show back navigation button
  onBackPress?: () => void;          // Back button handler
  backButtonIcon?: string;           // Custom back button icon
  backButtonText?: string;           // Back button text label
}
```

### **Right Side Actions**
```typescript
rightActions?: Array<{
  icon: string;                      // Ionicons icon name
  label?: string;                    // Button label
  onPress: () => void;              // Action handler
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  badge?: number;                    // Notification badge count
  disabled?: boolean;                // Disable button
}>
```

### **Styling & Behavior**
```typescript
// Visual customization
variant?: 'default' | 'elevated' | 'transparent' | 'gradient';
backgroundColor?: string;             // Custom background color
textColor?: string;                  // Custom text color
accentColor?: string;                // Custom accent color

// Behavior options
scrollOffset?: Animated.Value;       // Scroll position for parallax
enableParallax?: boolean;            // Enable scroll effects
showShadow?: boolean;                // Show drop shadow
height?: number;                     // Custom header height

// Layout options
titleAlignment?: 'left' | 'center' | 'right';
showDivider?: boolean;               // Show bottom divider
```

### **Medical App Specific**
```typescript
// Emergency functionality
showEmergencyButton?: boolean;       // Show emergency button
onEmergencyPress?: () => void;      // Emergency button handler

// Notification system
showNotifications?: boolean;          // Show notification icon
notificationCount?: number;          // Notification badge count
onNotificationPress?: () => void;    // Notification tap handler
```

## 🚀 Usage Examples

### **Basic Header**
```typescript
import ModernHeader from './components/ModernHeader';

<ModernHeader
  title="Femora Health"
  subtitle="Your Health Companion"
  showLogo={true}
  logoSource={require('./assets/logo.png')}
/>
```

### **Header with Navigation**
```typescript
<ModernHeader
  title="Breast Scan"
  showBackButton={true}
  onBackPress={() => navigation.goBack()}
  rightActions={[
    {
      icon: 'settings',
      onPress: () => openSettings(),
      variant: 'ghost'
    },
    {
      icon: 'help-circle',
      onPress: () => showHelp(),
      variant: 'secondary'
    }
  ]}
/>
```

### **Medical Emergency Header**
```typescript
<ModernHeader
  title="Health Dashboard"
  variant="elevated"
  showEmergencyButton={true}
  onEmergencyPress={() => callEmergency()}
  showNotifications={true}
  notificationCount={5}
  onNotificationPress={() => openNotifications()}
  rightActions={[
    {
      icon: 'medical',
      onPress: () => openMedicalRecords(),
      variant: 'primary'
    }
  ]}
/>
```

### **Transparent Header with Parallax**
```typescript
const scrollOffset = useRef(new Animated.Value(0)).current;

<ModernHeader
  title="Health Tips"
  variant="transparent"
  scrollOffset={scrollOffset}
  enableParallax={true}
  showShadow={false}
/>

<ScrollView
  onScroll={Animated.event(
    [{ nativeEvent: { contentOffset: { y: scrollOffset } } }],
    { useNativeDriver: false }
  )}
>
  {/* Content */}
</ScrollView>
```

## 🎨 Styling & Customization

### **Color System**
The header automatically adapts colors based on the variant and background:

```typescript
// Automatic color adaptation
const getTextColor = () => {
  const bgColor = getBackgroundColor();
  if (bgColor === 'transparent') return getDuolingoColor('neutral.900');
  
  const isLight = bgColor === '#FFFFFF' || bgColor.includes('100');
  return isLight ? getDuolingoColor('neutral.900') : '#FFFFFF';
};
```

### **Responsive Typography**
```typescript
// Font sizes that scale with device
fontSize: {
  xs: screenWidth < 375 ? 10 : 12,      // Caption
  sm: screenWidth < 375 ? 12 : 14,      // Small body
  base: screenWidth < 375 ? 14 : 16,    // Body
  lg: screenWidth < 375 ? 16 : 18,      // Large body
  xl: screenWidth < 375 ? 18 : 20,      // Subtitle
  '2xl': screenWidth < 375 ? 20 : 24,   // Title
}
```

### **Component Variants**
```typescript
// Different button styles
actionButton: {
  height: 56,              // Large touch target
  borderRadius: 28,        // Fully rounded
  paddingHorizontal: 24,
  paddingVertical: 16,
  minWidth: 88,
}

// Shadow system
shadow: {
  shadowColor: '#000000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 8,
  elevation: 8,
}
```

## 🔧 Technical Implementation

### **Safe Area Calculation**
```typescript
const getHeaderHeight = () => {
  if (height) return height;
  
  const baseHeight = 56; // Material Design standard
  const safeAreaTop = insets.top;
  const contentHeight = subtitle ? 72 : 56;
  
  return Math.max(baseHeight + safeAreaTop, contentHeight + safeAreaTop);
};
```

### **Scroll Animation System**
```typescript
useEffect(() => {
  if (scrollOffset && enableParallax) {
    const listener = scrollOffset.addListener(({ value }) => {
      const scrollY = value;
      
      // Parallax effect
      if (scrollY > 0) {
        translateY.setValue(-scrollY * 0.5);
      } else {
        translateY.setValue(0);
      }
      
      // Fade effect for transparent variant
      if (variant === 'transparent') {
        const opacity = Math.max(0, 1 - scrollY / 100);
        fadeAnim.setValue(opacity);
      }
    });
    
    return () => scrollOffset.removeListener(listener);
  }
}, [scrollOffset, enableParallax, variant]);
```

### **Platform-Specific Behavior**
```typescript
// Status bar configuration
<StatusBar
  barStyle={txtColor === '#FFFFFF' ? 'light-content' : 'dark-content'}
  backgroundColor={bgColor === 'transparent' ? 'transparent' : bgColor}
  translucent={Platform.OS === 'android'}
/>

// Android-specific optimizations
if (Platform.OS === 'android') {
  // Enable edge-to-edge display
  // Handle navigation bar properly
  // Optimize for Android gestures
}
```

## 📱 Device Compatibility

### **iOS Devices**
- ✅ iPhone with notch (iPhone X, XS, XR, 11, 12, 13, 14)
- ✅ iPhone with Dynamic Island (iPhone 14 Pro, 15 Pro)
- ✅ iPhone SE and compact models
- ✅ iPad and iPad Pro
- ✅ iOS 13+ support

### **Android Devices**
- ✅ Devices with punch-hole cameras
- ✅ Devices with notches
- ✅ Devices with status bars
- ✅ Edge-to-edge displays
- ✅ Android 8+ support

### **Screen Sizes**
- ✅ Small phones (320-375px)
- ✅ Medium phones (375-414px)
- ✅ Large phones (414px+)
- ✅ Tablets (768px+)
- ✅ Large tablets (1024px+)

## 🎯 Best Practices

### **Medical App Guidelines**
1. **Emergency Access**: Always provide easy emergency button access
2. **Clear Navigation**: Use intuitive icons and labels
3. **Accessibility**: Ensure WCAG compliance for all users
4. **Performance**: Optimize animations for smooth experience
5. **Consistency**: Maintain consistent design patterns

### **Performance Optimization**
1. **Use Native Driver**: For transform animations when possible
2. **Limit Re-renders**: Optimize component updates
3. **Image Optimization**: Compress logo images appropriately
4. **Memory Management**: Clean up animation listeners

### **Accessibility Features**
1. **Touch Targets**: Minimum 44x44 points for all buttons
2. **Color Contrast**: WCAG AA compliance for text readability
3. **Screen Reader**: Proper accessibility labels and hints
4. **Motion Sensitivity**: Respect reduced motion preferences

## 🚀 Future Enhancements

### **Planned Features**
- **Gesture Support**: Swipe gestures for navigation
- **Dark Mode**: Automatic dark/light theme switching
- **Localization**: Multi-language support
- **Custom Themes**: Brand-specific color schemes
- **Advanced Animations**: More sophisticated scroll effects

### **Integration Possibilities**
- **Health Apps**: Apple Health, Google Fit integration
- **Wearable Devices**: Smartwatch companion apps
- **Telemedicine**: Video call integration
- **Emergency Services**: Direct emergency contact integration

## 🔍 Troubleshooting

### **Common Issues**

#### **Header Overlaps Content**
```typescript
// Solution: Add proper top margin to content
<View style={{ marginTop: headerHeight }}>
  {/* Your content */}
</View>
```

#### **Safe Area Not Working**
```typescript
// Ensure SafeAreaProvider is wrapping your app
import { SafeAreaProvider } from 'react-native-safe-area-context';

<SafeAreaProvider>
  <YourApp />
</SafeAreaProvider>
```

#### **Animations Not Smooth**
```typescript
// Use native driver for transform animations
Animated.spring(scaleAnim, {
  toValue: 0.95,
  useNativeDriver: true, // ✅ Good
});

// Avoid for layout animations
Animated.timing(heightAnim, {
  toValue: 100,
  useNativeDriver: false, // ✅ Correct for height
});
```

### **Performance Tips**
1. **Debounce Scroll Events**: Limit scroll event frequency
2. **Optimize Images**: Use appropriate image sizes
3. **Lazy Load**: Load non-critical content on demand
4. **Memory Cleanup**: Properly dispose of animation listeners

## 📚 API Reference

### **Component Methods**
```typescript
// Public methods (if any)
focus(): void;           // Focus the header
blur(): void;            // Remove focus
updateHeight(height: number): void; // Update header height
```

### **Event Handlers**
```typescript
// All event handlers are optional
onBackPress?: () => void;
onEmergencyPress?: () => void;
onNotificationPress?: () => void;
onActionPress?: (action: ActionItem) => void;
```

### **Style Props**
```typescript
// All style props are optional and have sensible defaults
style?: ViewStyle;        // Additional custom styles
contentContainerStyle?: ViewStyle; // Content area styles
```

## 🎉 Conclusion

The `ModernHeader` component provides a robust, professional foundation for medical applications. It handles all the complexities of modern device compatibility while maintaining excellent performance and accessibility standards.

Key benefits:
- **🔒 Automatic safe area handling**
- **📱 Responsive across all devices**
- **🎨 Professional medical app aesthetic**
- **⚡ Smooth animations and interactions**
- **♿ Accessibility compliant**
- **🔧 Highly customizable**

This component significantly reduces development time for header implementation while ensuring a consistent, professional user experience across all devices and platforms.

---

*For questions, issues, or feature requests, please refer to the component source code or create an issue in the project repository.*
