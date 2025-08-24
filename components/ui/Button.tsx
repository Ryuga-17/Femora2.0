import React, { useRef } from 'react';
import { TouchableOpacity, Text, ViewStyle, TextStyle, Animated, AccessibilityInfo } from 'react-native';
import { Colors, SemanticColors } from '../../config/colors';
import { BorderRadius, Shadows, Animations, Layout, Accessibility } from '../../config/designSystem';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'danger' | 'outline';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  fullWidth?: boolean;
  loading?: boolean;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  fullWidth = false,
  loading = false,
  accessibilityLabel,
  accessibilityHint,
  style,
  textStyle,
}) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(1)).current;
  const getButtonColors = () => {
    if (disabled) {
      return {
        backgroundColor: Colors.neutral[300],
        borderColor: Colors.neutral[400],
        textColor: Colors.neutral[500],
      };
    }

    switch (variant) {
      case 'primary':
        return {
          backgroundColor: Colors.primary[500],
          borderColor: Colors.primary[600],
          textColor: Colors.text.inverse,
        };
      case 'secondary':
        return {
          backgroundColor: Colors.secondary[500],
          borderColor: Colors.secondary[600],
          textColor: Colors.text.inverse,
        };
      case 'accent':
        return {
          backgroundColor: Colors.accent[500],
          borderColor: Colors.accent[600],
          textColor: Colors.text.primary,
        };
      case 'success':
        return {
          backgroundColor: Colors.status.success,
          borderColor: Colors.status.success,
          textColor: Colors.text.inverse,
        };
      case 'warning':
        return {
          backgroundColor: Colors.status.warning,
          borderColor: Colors.status.warning,
          textColor: Colors.text.inverse,
        };
      case 'danger':
        return {
          backgroundColor: Colors.status.error,
          borderColor: Colors.status.error,
          textColor: Colors.text.inverse,
        };
      case 'outline':
        return {
          backgroundColor: 'transparent',
          borderColor: Colors.primary[500],
          textColor: Colors.primary[500],
        };
      default:
        return {
          backgroundColor: Colors.primary[500],
          borderColor: Colors.primary[600],
          textColor: Colors.text.inverse,
        };
    }
  };

  const getButtonSize = () => {
    switch (size) {
      case 'small':
        return {
          paddingVertical: Layout.button.minHeight / 2 - 4,
          paddingHorizontal: 16,
          fontSize: 14,
          borderRadius: BorderRadius.lg,
          minHeight: Layout.button.minHeight,
          minWidth: Layout.button.minWidth,
        };
      case 'large':
        return {
          paddingVertical: Layout.button.minHeight / 2 + 4,
          paddingHorizontal: 24,
          fontSize: 18,
          borderRadius: BorderRadius.xxxl,
          minHeight: Layout.button.minHeight + 8,
          minWidth: Layout.button.minWidth + 16,
        };
      default: // medium
        return {
          paddingVertical: Layout.button.minHeight / 2,
          paddingHorizontal: 20,
          fontSize: 16,
          borderRadius: BorderRadius.xxl,
          minHeight: Layout.button.minHeight,
          minWidth: Layout.button.minWidth,
        };
    }
  };

  const colors = getButtonColors();
  const dimensions = getButtonSize();

  const handlePressIn = () => {
    if (!disabled && !loading) {
      Animated.parallel([
        Animated.timing(scaleAnim, {
          toValue: Animations.scale.pressed,
          duration: Animations.duration.fast,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 0.9,
          duration: Animations.duration.fast,
          useNativeDriver: true,
        }),
      ]).start();
    }
  };

  const handlePressOut = () => {
    if (!disabled && !loading) {
      Animated.parallel([
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: Animations.duration.fast,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: Animations.duration.fast,
          useNativeDriver: true,
        }),
      ]).start();
    }
  };

  return (
    <Animated.View
      style={{
        transform: [{ scale: scaleAnim }],
        opacity: opacityAnim,
      }}
    >
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled || loading}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel || title}
        accessibilityHint={accessibilityHint}
        accessibilityState={{ disabled: disabled || loading }}
        style={[
          {
            backgroundColor: colors.backgroundColor,
            borderWidth: 1,
            borderColor: colors.borderColor,
            borderRadius: dimensions.borderRadius,
            paddingVertical: dimensions.paddingVertical,
            paddingHorizontal: dimensions.paddingHorizontal,
            alignItems: 'center',
            justifyContent: 'center',
            ...Shadows.brand,
            opacity: disabled ? 0.6 : 1,
          },
          fullWidth && { width: '100%' },
          style,
        ]}
        activeOpacity={1}
      >
        <Text
        style={[
          {
            color: colors.textColor,
            fontSize: dimensions.fontSize,
            fontWeight: '600',
            textAlign: 'center',
          },
          textStyle,
        ]}
      >
        {loading ? 'Loading...' : title}
      </Text>
    </TouchableOpacity>
    </Animated.View>
  );
};

export default Button;
