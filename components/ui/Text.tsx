import React from 'react';
import { Text as RNText, TextStyle } from 'react-native';
import { Colors } from '../../config/colors';
import { Typography, ResponsiveSpacing } from '../../config/designSystem';

interface TextProps {
  children: React.ReactNode;
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'body' | 'bodySmall' | 'caption' | 'button';
  color?: 'primary' | 'secondary' | 'tertiary' | 'inverse' | 'accent' | 'success' | 'warning' | 'error';
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
  align?: 'left' | 'center' | 'right';
  style?: TextStyle;
}

const Text: React.FC<TextProps> = ({
  children,
  variant = 'body',
  color = 'primary',
  weight = 'normal',
  align = 'left',
  style,
}) => {
  const getTextStyle = () => {
    const baseStyle = {
      color: Colors.text.primary,
      textAlign: align,
      lineHeight: Typography.lineHeight.normal,
    };

    // Color mapping
    const colorMap = {
      primary: Colors.text.primary,
      secondary: Colors.text.secondary,
      tertiary: Colors.text.tertiary,
      inverse: Colors.text.inverse,
      accent: Colors.text.accent,
      success: Colors.status.success,
      warning: Colors.status.warning,
      error: Colors.status.error,
    };

    // Typography variants
    const variantMap = {
      h1: {
        fontSize: Typography.fontSize['5xl'],
        lineHeight: Typography.fontSize['5xl'] * Typography.lineHeight.tight,
        fontWeight: Typography.fontWeight.bold,
      },
      h2: {
        fontSize: Typography.fontSize['4xl'],
        lineHeight: Typography.fontSize['4xl'] * Typography.lineHeight.tight,
        fontWeight: Typography.fontWeight.bold,
      },
      h3: {
        fontSize: Typography.fontSize['3xl'],
        lineHeight: Typography.fontSize['3xl'] * Typography.lineHeight.tight,
        fontWeight: Typography.fontWeight.semibold,
      },
      h4: {
        fontSize: Typography.fontSize['2xl'],
        lineHeight: Typography.fontSize['2xl'] * Typography.lineHeight.tight,
        fontWeight: Typography.fontWeight.semibold,
      },
      body: {
        fontSize: Typography.fontSize.base,
        lineHeight: Typography.fontSize.base * Typography.lineHeight.normal,
        fontWeight: Typography.fontWeight.normal,
      },
      bodySmall: {
        fontSize: Typography.fontSize.sm,
        lineHeight: Typography.fontSize.sm * Typography.lineHeight.normal,
        fontWeight: Typography.fontWeight.normal,
      },
      caption: {
        fontSize: Typography.fontSize.xs,
        lineHeight: Typography.fontSize.xs * Typography.lineHeight.normal,
        fontWeight: Typography.fontWeight.normal,
      },
      button: {
        fontSize: Typography.fontSize.base,
        lineHeight: Typography.fontSize.base * Typography.lineHeight.normal,
        fontWeight: Typography.fontWeight.semibold,
      },
    };

    // Weight mapping
    const weightMap = {
      normal: { fontWeight: Typography.fontWeight.normal },
      medium: { fontWeight: Typography.fontWeight.medium },
      semibold: { fontWeight: Typography.fontWeight.semibold },
      bold: { fontWeight: Typography.fontWeight.bold },
    };

    return {
      ...baseStyle,
      ...variantMap[variant],
      ...weightMap[weight],
      color: colorMap[color],
    };
  };

  return (
    <RNText style={[getTextStyle(), style]}>
      {children}
    </RNText>
  );
};

export default Text;
