# Femora Design System

## 🎨 Design Philosophy

The Femora app follows a **clean, minimalistic design approach** that prioritizes:

- **Clinical Trustworthiness**: Professional appearance suitable for healthcare applications
- **Modern Mobile Aesthetics**: Contemporary design patterns and interactions
- **Accessibility First**: WCAG compliance and inclusive design principles
- **Performance Optimization**: Smooth animations and responsive layouts
- **Device Adaptability**: Support for all screen sizes, notches, and camera cutouts

## 🏗️ Architecture Overview

### Core Design Principles
1. **8-Point Grid System**: Consistent spacing using multiples of 8px
2. **Responsive Typography**: Font sizes that adapt to device capabilities
3. **Semantic Color System**: Meaningful color usage for better UX
4. **Accessibility Compliance**: WCAG AA standards for contrast and touch targets
5. **Safe Area Handling**: Proper support for notches, punch-holes, and dynamic islands

## 📱 Responsive Design System

### Breakpoints
```typescript
Breakpoints = {
  xs: 320,    // Small phones
  sm: 375,    // iPhone SE, small Android
  md: 414,    // iPhone Plus, medium Android
  lg: 768,    // Tablets
  xl: 1024,   // Large tablets
}
```

### Device Detection
- `isSmallDevice`: < 375px (compact layouts)
- `isMediumDevice`: 375-414px (standard layouts)
- `isLargeDevice`: 414-768px (expanded layouts)
- `isTablet`: ≥ 768px (tablet-optimized layouts)

### Safe Area Considerations
```typescript
SafeArea = {
  top: 44,      // Status bar + safe area
  bottom: 34,   // Home indicator area
  horizontal: 16, // Side safe area
}
```

## 🎯 Component System

### 1. Container Component
**Purpose**: Handles safe areas, responsive padding, and layout constraints

**Variants**:
- `default`: Standard container with safe area handling
- `full`: Full-screen container without safe area padding
- `card`: Card-style container with rounded corners
- `form`: Form-optimized container with generous padding

**Usage**:
```typescript
<Container 
  variant="default" 
  padding="lg" 
  backgroundColor="primary"
  safeArea="all"
>
  {/* Content */}
</Container>
```

### 2. Grid System
**Purpose**: Consistent column-based layouts with proper spacing

**Features**:
- 12-column grid system
- Responsive gap management
- Flexible item spanning
- Alignment and justification controls

**Usage**:
```typescript
<Grid columns={12} gap="md" align="center">
  <GridItem span={6}>
    {/* Half-width content */}
  </GridItem>
  <GridItem span={6}>
    {/* Half-width content */}
  </GridItem>
</Grid>
```

### 3. Enhanced Button Component
**Purpose**: Accessible, animated buttons with consistent styling

**Variants**:
- `primary`: Main actions (Start Scan, Submit)
- `secondary`: Secondary actions (Settings, Info)
- `accent`: Tertiary actions (View History)
- `success`: Positive actions (Save, Confirm)
- `warning`: Caution actions (Delete, Cancel)
- `danger`: Destructive actions (Logout, Remove)
- `outline`: Bordered buttons with transparent background

**Features**:
- Smooth press animations (scale + opacity)
- Accessibility labels and hints
- Loading states
- Minimum touch target size (44x44 points)
- WCAG compliant contrast ratios

**Usage**:
```typescript
<Button
  title="Start Scan"
  variant="primary"
  size="medium"
  onPress={handlePress}
  accessibilityLabel="Start breast self-examination scan"
  accessibilityHint="Double tap to begin the scanning process"
/>
```

### 4. Card Component
**Purpose**: Consistent content containers with depth and hierarchy

**Variants**:
- `default`: Standard card with light border
- `elevated`: Card with shadow for depth
- `outlined`: Card with accent border
- `filled`: Card with secondary background

**Features**:
- Responsive padding and margins
- Consistent border radius (20px)
- Shadow system for depth
- Flexible content sizing

**Usage**:
```typescript
<Card variant="elevated" padding="lg">
  <Text variant="h3">Card Title</Text>
  <Text variant="body">Card content goes here</Text>
</Card>
```

### 5. Typography System
**Purpose**: Consistent, accessible text styling across the app

**Variants**:
- `h1` - `h5`: Heading hierarchy
- `body`: Standard body text
- `bodySmall`: Smaller body text
- `caption`: Caption and metadata text
- `button`: Button text styling

**Features**:
- Responsive font sizes
- Optimal line heights for readability
- Semantic color mapping
- Accessibility-focused contrast ratios

**Usage**:
```typescript
<Text 
  variant="h2" 
  color="primary" 
  weight="bold" 
  align="center"
>
  Welcome to Femora
</Text>
```

## 🎨 Color System

### Primary Palette
- **Primary**: Purple gradient (#D946EF to #701A75)
- **Secondary**: Indigo gradient (#8B5CF6 to #4C1D95)
- **Accent**: Light purple gradient (#E7B8FF to #805AD5)

### Supporting Colors
- **Pink**: (#FF9DF1) - Brand highlights
- **Teal**: (#14B8A6) - Health-related elements
- **Neutral**: Gray scale (#FAFAFA to #171717)

### Semantic Colors
- **Success**: (#10B981) - Positive feedback
- **Warning**: (#F59E0B) - Caution states
- **Error**: (#EF4444) - Error states
- **Info**: (#3B82F6) - Informational content

## 📏 Spacing & Layout

### 8-Point Grid System
```typescript
Spacing = {
  xs: 4,   // 4px
  sm: 8,   // 8px
  md: 16,  // 16px
  lg: 24,  // 24px
  xl: 32,  // 32px
  xxl: 48, // 48px
  xxxl: 64 // 64px
}
```

### Responsive Spacing
Spacing automatically adjusts based on device size:
- **Small devices**: Compact spacing for efficiency
- **Medium devices**: Standard spacing for comfort
- **Large devices**: Generous spacing for readability

### Layout Constraints
```typescript
Layout = {
  container: {
    xs: screenWidth - 32px,
    sm: min(screenWidth - 32px, 375px),
    md: min(screenWidth - 32px, 414px),
    lg: min(screenWidth - 32px, 768px),
    xl: min(screenWidth - 32px, 1024px),
  },
  button: {
    minHeight: 44, // Touch target minimum
    minWidth: 88,  // Touch target minimum
  }
}
```

## 🌟 Animation System

### Duration Scale
```typescript
Animations = {
  duration: {
    fast: 150ms,   // Quick feedback
    normal: 300ms, // Standard transitions
    slow: 500ms,   // Emphasis animations
  }
}
```

### Interaction Animations
- **Press Feedback**: Scale to 0.95 + opacity to 0.9
- **Hover Effects**: Scale to 1.02 (web only)
- **Smooth Transitions**: Easing curves for natural feel

### Performance Considerations
- Use `useNativeDriver: true` for transform animations
- Limit simultaneous animations
- Provide reduced motion alternatives

## ♿ Accessibility Features

### WCAG Compliance
- **Contrast Ratios**: AA standard (4.5:1) for normal text
- **Touch Targets**: Minimum 44x44 points
- **Focus Indicators**: Visible focus rings
- **Screen Reader Support**: Proper accessibility labels

### Inclusive Design
- **Color Independence**: Information not conveyed by color alone
- **Text Scaling**: Support for dynamic type sizes
- **Motion Sensitivity**: Respect reduced motion preferences
- **Keyboard Navigation**: Full keyboard accessibility

## 📱 Device Support

### Notch & Camera Cutouts
- **Safe Area Handling**: Automatic padding for system UI
- **Dynamic Island**: Proper spacing for iPhone 14 Pro+
- **Punch-Hole Cameras**: Android device compatibility
- **Status Bar**: Consistent status bar handling

### Screen Size Adaptation
- **Compact Phones**: Optimized for small screens
- **Standard Phones**: Balanced layouts
- **Large Phones**: Enhanced spacing and typography
- **Tablets**: Multi-column layouts and larger touch targets

## 🚀 Performance Guidelines

### Animation Performance
- Use native driver when possible
- Limit animation complexity
- Provide fallbacks for low-end devices
- Respect user motion preferences

### Layout Performance
- Minimize layout recalculations
- Use flexbox efficiently
- Avoid nested scroll views
- Optimize image loading and caching

## 🔧 Implementation Best Practices

### 1. Component Composition
```typescript
// ✅ Good: Use semantic components
<Container variant="card" padding="lg">
  <Text variant="h3" color="primary">Title</Text>
  <Button variant="primary" onPress={handlePress}>
    Action
  </Button>
</Container>

// ❌ Avoid: Inline styles
<View style={{ padding: 16, backgroundColor: '#fff' }}>
  <Text style={{ fontSize: 24, color: '#000' }}>Title</Text>
</View>
```

### 2. Responsive Design
```typescript
// ✅ Good: Use responsive utilities
<Container padding={isSmallDevice ? 'sm' : 'lg'}>
  <Text variant={isSmallDevice ? 'h4' : 'h3'}>
    Responsive Title
  </Text>
</Container>

// ❌ Avoid: Hardcoded values
<View style={{ padding: 16 }}>
  <Text style={{ fontSize: 24 }}>Fixed Title</Text>
</View>
```

### 3. Accessibility
```typescript
// ✅ Good: Provide accessibility information
<Button
  title="Start Scan"
  accessibilityLabel="Begin breast self-examination"
  accessibilityHint="Double tap to start the scanning process"
  onPress={handlePress}
/>

// ❌ Avoid: Missing accessibility props
<TouchableOpacity onPress={handlePress}>
  <Text>Start Scan</Text>
</TouchableOpacity>
```

## 📚 Component Examples

### Complete Screen Layout
```typescript
const HomeScreen = () => (
  <Container variant="full" backgroundColor="primary">
    <StatusBar barStyle="dark-content" />
    
    <Navbar title="Femora" showLogo />
    
    <Container variant="default" padding="lg">
      <Grid columns={1} gap="lg">
        <GridItem>
          <Card variant="elevated" padding="lg">
            <Text variant="h2" color="primary" align="center">
              Welcome to Femora
            </Text>
            <Text variant="body" color="secondary" align="center">
              Your breast health companion
            </Text>
          </Card>
        </GridItem>
        
        <GridItem>
          <Button
            title="Start Scan"
            variant="primary"
            size="large"
            fullWidth
            onPress={handleStartScan}
          />
        </GridItem>
      </Grid>
    </Container>
    
    <BottomBar activeTab="home" />
  </Container>
);
```

### Form Layout
```typescript
const FormScreen = () => (
  <Container variant="form" backgroundColor="secondary">
    <Card variant="elevated" padding="xl">
      <Text variant="h3" color="primary" style={{ marginBottom: 24 }}>
        Personal Information
      </Text>
      
      <Grid columns={1} gap="md">
        <GridItem>
          <TextInput
            placeholder="Full Name"
            style={{
              padding: 16,
              borderWidth: 1,
              borderColor: Colors.border.medium,
              borderRadius: BorderRadius.lg,
              backgroundColor: Colors.background.primary,
            }}
          />
        </GridItem>
        
        <GridItem>
          <Button
            title="Save Information"
            variant="success"
            fullWidth
            onPress={handleSave}
          />
        </GridItem>
      </Grid>
    </Card>
  </Container>
);
```

## 🔄 Migration Guide

### From Old System to New
1. **Replace SafeAreaView** with `Container` component
2. **Update hardcoded spacing** to use `ResponsiveSpacing`
3. **Replace inline styles** with semantic components
4. **Add accessibility props** to interactive elements
5. **Use Grid system** for consistent layouts

### Before (Old System)
```typescript
<SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
  <View style={{ padding: 16, margin: 8 }}>
    <Text style={{ fontSize: 24, color: '#000' }}>Title</Text>
    <TouchableOpacity style={{ padding: 12, backgroundColor: '#007AFF' }}>
      <Text style={{ color: '#fff' }}>Button</Text>
    </TouchableOpacity>
  </View>
</SafeAreaView>
```

### After (New System)
```typescript
<Container variant="default" backgroundColor="primary" padding="md">
  <Text variant="h3" color="primary">Title</Text>
  <Button
    title="Button"
    variant="primary"
    onPress={handlePress}
  />
</Container>
```

This design system ensures that Femora maintains a professional, trustworthy appearance while providing an excellent user experience across all devices and accessibility needs.
