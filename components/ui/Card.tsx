import React from 'react';
import { View, ViewStyle } from 'react-native';
import { Colors } from '../../config/colors';
import { BorderRadius, Shadows, ResponsiveSpacing } from '../../config/designSystem';

interface CardProps {
  children: React.ReactNode;
  variant?: 'default' | 'elevated' | 'outlined' | 'filled';
  padding?: 'none' | 'small' | 'medium' | 'large';
  margin?: 'none' | 'small' | 'medium' | 'large';
  style?: ViewStyle;
}

const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  padding = 'medium',
  margin = 'none',
  style,
}) => {
  const getCardStyle = () => {
    const baseStyle = {
      backgroundColor: Colors.background.primary,
      borderRadius: BorderRadius.xxl,
      borderWidth: 1,
    };

    switch (variant) {
      case 'elevated':
        return {
          ...baseStyle,
          borderColor: Colors.border.light,
          ...Shadows.lg,
        };
      case 'outlined':
        return {
          ...baseStyle,
          borderColor: Colors.border.accent,
          backgroundColor: 'transparent',
        };
      case 'filled':
        return {
          ...baseStyle,
          borderColor: Colors.border.light,
          backgroundColor: Colors.background.secondary,
        };
      default:
        return {
          ...baseStyle,
          borderColor: Colors.border.light,
        };
    }
  };

  const getPadding = () => {
    switch (padding) {
      case 'none':
        return 0;
      case 'small':
        return ResponsiveSpacing.sm;
      case 'large':
        return ResponsiveSpacing.lg;
      default: // medium
        return ResponsiveSpacing.md;
    }
  };

  const getMargin = () => {
    switch (margin) {
      case 'none':
        return 0;
      case 'small':
        return ResponsiveSpacing.sm;
      case 'large':
        return ResponsiveSpacing.lg;
      default: // medium
        return ResponsiveSpacing.md;
    }
  };

  return (
    <View
      style={[
        getCardStyle(),
        {
          padding: getPadding(),
          margin: getMargin(),
        },
        style,
      ]}
    >
      {children}
    </View>
  );
};

export default Card;
