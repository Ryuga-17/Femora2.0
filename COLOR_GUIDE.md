# Femora App Color Palette Guide

This document outlines the unified color system used across all components, screens, and UI elements in the Femora app.

## 🎨 Color Palette Overview

### Primary Colors
- **Primary**: Purple gradient (#D946EF to #701A75) - Used for main actions, primary buttons, and key UI elements
- **Secondary**: Indigo gradient (#8B5CF6 to #4C1D95) - Used for secondary actions and complementary elements
- **Accent**: Light purple gradient (#E7B8FF to #805AD5) - Used for highlights, borders, and subtle accents

### Supporting Colors
- **Pink**: (#FF9DF1) - Used for branding, highlights, and feminine elements
- **Teal**: (#14B8A6) - Used for success states, health-related elements, and secondary actions
- **Neutral**: Gray scale (#FAFAFA to #171717) - Used for text, backgrounds, and borders

## 🚀 How to Use

### 1. Import Colors
```typescript
import { Colors } from '../config/colors';
```

### 2. Use Semantic Color Names
```typescript
// Instead of hardcoded colors
backgroundColor: '#D2AAF7'

// Use semantic names
backgroundColor: Colors.accent[600]
```

### 3. Use UI Components
```typescript
import { Button, Card, Text } from './ui';

// Consistent button styling
<Button 
  title="Start Scan" 
  variant="primary" 
  onPress={handlePress} 
/>

// Consistent text styling
<Text variant="h2" color="primary" weight="bold">
  Welcome to Femora
</Text>
```

## 📱 Component Color Mapping

### Buttons
- **Primary**: `Colors.primary[500]` - Main actions (Start Scan, Submit)
- **Secondary**: `Colors.secondary[500]` - Secondary actions (Settings, Info)
- **Accent**: `Colors.accent[500]` - Tertiary actions (View History)
- **Success**: `Colors.status.success` - Positive actions (Save, Confirm)
- **Warning**: `Colors.status.warning` - Caution actions (Delete, Cancel)
- **Danger**: `Colors.status.error` - Destructive actions (Logout, Remove)

### Text
- **Primary**: `Colors.text.primary` - Main headings and important text
- **Secondary**: `Colors.text.secondary` - Body text and descriptions
- **Tertiary**: `Colors.text.tertiary` - Captions and less important text
- **Inverse**: `Colors.text.inverse` - Text on colored backgrounds
- **Accent**: `Colors.text.accent` - Highlighted text and links

### Backgrounds
- **Primary**: `Colors.background.primary` - Main screen backgrounds
- **Secondary**: `Colors.background.secondary` - Login, onboarding backgrounds
- **Tertiary**: `Colors.background.tertiary` - Card backgrounds, subtle variations

### Borders & Shadows
- **Light**: `Colors.border.light` - Subtle borders
- **Medium**: `Colors.border.medium` - Standard borders
- **Accent**: `Colors.border.accent` - Highlighted borders
- **Shadows**: `Colors.shadow.colored` - Purple-tinted shadows for depth

## 🎯 Best Practices

### 1. Consistency
- Always use the color constants instead of hardcoded hex values
- Use semantic color names (primary, secondary, accent) rather than specific shades
- Maintain consistent color usage across similar UI elements

### 2. Accessibility
- Ensure sufficient contrast between text and background colors
- Use status colors consistently for feedback (success, warning, error)
- Test color combinations for colorblind users

### 3. Hierarchy
- Use primary colors for the most important actions
- Use secondary colors for supporting elements
- Use neutral colors for content and structure

### 4. Branding
- Pink (#FF9DF1) should be used sparingly for brand highlights
- Purple (#D2AAF7) is the main brand color for navigation and key elements
- Teal (#14B8A6) represents health and wellness aspects

## 🔧 Migration Guide

### Before (Hardcoded Colors)
```typescript
style={{
  backgroundColor: '#D2AAF7',
  color: '#FF9DF1',
  borderColor: '#000000'
}}
```

### After (Unified Colors)
```typescript
style={{
  backgroundColor: Colors.accent[600],
  color: Colors.text.accent,
  borderColor: Colors.border.dark
}}
```

### Or Better Yet, Use UI Components
```typescript
<Button 
  title="Start Scan" 
  variant="accent" 
  onPress={handlePress} 
/>

<Text variant="h2" color="accent" weight="bold">
  Start Your Scan
</Text>
```

## 📋 Color Checklist

When updating components, ensure:
- [ ] No hardcoded hex colors
- [ ] Colors imported from `../config/colors`
- [ ] Semantic color names used (primary, secondary, accent)
- [ ] UI components used where possible (Button, Text, Card)
- [ ] Consistent color usage across similar elements
- [ ] Accessibility considerations maintained

## 🎨 Custom Color Variants

If you need a custom color variant, add it to the `Colors` object in `config/colors.ts`:

```typescript
export const Colors = {
  // ... existing colors
  custom: {
    50: '#F0F9FF',
    100: '#E0F2FE',
    500: '#0EA5E9',
    900: '#0C4A6E',
  },
};
```

Then add it to the Tailwind config for CSS classes:

```javascript
// tailwind.config.js
'femora-custom': {
  50: '#F0F9FF',
  100: '#E0F2FE',
  500: '#0EA5E9',
  900: '#0C4A6E',
},
```

## 🚨 Common Mistakes to Avoid

1. **Hardcoded Colors**: Never use `#FF9DF1` directly in components
2. **Inconsistent Usage**: Don't use different colors for the same type of element
3. **Ignoring Semantic Names**: Use `Colors.primary[500]` not `Colors.purple[500]`
4. **Missing Imports**: Always import colors from the config file
5. **Overusing Accent Colors**: Reserve bright colors for highlights, not backgrounds

## 📚 Examples

### Navigation Bar
```typescript
<View style={{
  backgroundColor: Colors.accent[600],
  shadowColor: Colors.shadow.dark,
  borderColor: Colors.border.light,
}}>
```

### Form Input
```typescript
<TextInput style={{
  backgroundColor: Colors.background.primary,
  borderColor: Colors.border.medium,
  color: Colors.text.primary,
}} />
```

### Status Message
```typescript
<Text variant="body" color="success">
  Scan completed successfully!
</Text>
```

This unified color system ensures consistency, maintainability, and a professional appearance across the entire Femora app.
