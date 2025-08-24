import React from 'react';
import { View, ViewStyle, SafeAreaView, Platform } from 'react-native';
import { Colors } from '../../config/colors';
import { SafeArea, ResponsiveSpacing, Layout, AndroidSpacing } from '../../config/designSystem';

interface ContainerProps {
  children: React.ReactNode;
  variant?: 'default' | 'full' | 'card' | 'form';
  padding?: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  margin?: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  backgroundColor?: keyof typeof Colors.background | 'transparent';
  safeArea?: 'all' | 'top' | 'bottom' | 'none';
  maxWidth?: keyof typeof Layout.container;
  style?: ViewStyle;
}

const Container: React.FC<ContainerProps> = ({
  children,
  variant = 'default',
  padding = 'md',
  margin = 'none',
  backgroundColor = 'primary',
  safeArea = 'all',
  maxWidth = 'md',
  style,
}) => {

  const getContainerStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      flex: 1,
      backgroundColor: backgroundColor === 'transparent' ? 'transparent' : Colors.background[backgroundColor],
    };

    // Variant-specific styles
    switch (variant) {
      case 'full':
        return {
          ...baseStyle,
          paddingHorizontal: 0,
          paddingVertical: 0,
        };
      case 'card':
        return {
          ...baseStyle,
          backgroundColor: Colors.background.primary,
          borderRadius: 20,
          marginHorizontal: ResponsiveSpacing.md,
          marginVertical: ResponsiveSpacing.sm,
        };
      case 'form':
        return {
          ...baseStyle,
          paddingHorizontal: ResponsiveSpacing.lg,
          paddingVertical: ResponsiveSpacing.md,
        };
      default:
        return baseStyle;
    }
  };

  const getPaddingStyle = (): ViewStyle => {
    const paddingMap = {
      none: 0,
      xs: ResponsiveSpacing.xs,
      sm: ResponsiveSpacing.sm,
      md: ResponsiveSpacing.md,
      lg: ResponsiveSpacing.lg,
      xl: ResponsiveSpacing.xl,
    };

    return {
      paddingHorizontal: paddingMap[padding],
      paddingVertical: variant === 'full' ? 0 : paddingMap[padding],
    };
  };

  const getMarginStyle = (): ViewStyle => {
    const marginMap = {
      none: 0,
      xs: ResponsiveSpacing.xs,
      sm: ResponsiveSpacing.sm,
      md: ResponsiveSpacing.md,
      lg: ResponsiveSpacing.lg,
      xl: ResponsiveSpacing.xl,
    };

    return {
      marginHorizontal: marginMap[margin],
      marginVertical: marginMap[margin],
    };
  };

  const getSafeAreaStyle = (): ViewStyle => {
    switch (safeArea) {
      case 'top':
        return Platform.OS === 'android' ? {
          paddingTop: SafeArea.top + AndroidSpacing.statusBarPadding,
        } : {
          paddingTop: SafeArea.top,
        };
      case 'bottom':
        return Platform.OS === 'android' ? {
          paddingBottom: SafeArea.bottom + AndroidSpacing.navigationBarPadding,
        } : {
          paddingBottom: SafeArea.bottom,
        };
      case 'all':
        return Platform.OS === 'android' ? {
          paddingTop: SafeArea.top + AndroidSpacing.statusBarPadding,
          paddingBottom: SafeArea.bottom + AndroidSpacing.navigationBarPadding,
          paddingLeft: SafeArea.horizontal + AndroidSpacing.edgePadding,
          paddingRight: SafeArea.horizontal + AndroidSpacing.edgePadding,
        } : {
          paddingTop: SafeArea.top,
          paddingBottom: SafeArea.bottom,
          paddingLeft: SafeArea.horizontal,
          paddingRight: SafeArea.horizontal,
        };
      default:
        return {};
    }
  };

  const getMaxWidthStyle = (): ViewStyle => {
    const maxWidthValue = Layout.container[maxWidth];
    return {
      maxWidth: maxWidthValue,
      alignSelf: 'center',
      width: '100%',
    };
  };

  const containerStyle: ViewStyle = {
    ...getContainerStyle(),
    ...getPaddingStyle(),
    ...getMarginStyle(),
    ...getSafeAreaStyle(),
    ...getMaxWidthStyle(),
    ...style,
  };

  // For full variant, don't wrap in SafeAreaView
  if (variant === 'full') {
    return (
      <View style={containerStyle}>
        {children}
      </View>
    );
  }

  // For other variants, use SafeAreaView for proper safe area handling
  return (
    <SafeAreaView style={containerStyle}>
      {children}
    </SafeAreaView>
  );
};

export default Container;
