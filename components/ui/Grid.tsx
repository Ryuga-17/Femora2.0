import React from 'react';
import { View, ViewStyle } from 'react-native';
import { Grid as GridSystem, ResponsiveSpacing } from '../../config/designSystem';

interface GridProps {
  children: React.ReactNode;
  columns?: 1 | 2 | 3 | 4 | 6 | 8 | 12;
  gap?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  align?: 'flex-start' | 'center' | 'flex-end' | 'stretch';
  justify?: 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around' | 'space-evenly';
  style?: ViewStyle;
}

interface GridItemProps {
  children: React.ReactNode;
  span?: 1 | 2 | 3 | 4 | 6 | 8 | 12;
  align?: 'flex-start' | 'center' | 'flex-end' | 'stretch';
  style?: ViewStyle;
}

export const Grid: React.FC<GridProps> = ({
  children,
  columns = 12,
  gap = 'md',
  align = 'stretch',
  justify = 'flex-start',
  style,
}) => {
  const gapMap = {
    xs: ResponsiveSpacing.xs,
    sm: ResponsiveSpacing.sm,
    md: ResponsiveSpacing.md,
    lg: ResponsiveSpacing.lg,
    xl: ResponsiveSpacing.xl,
  };

  const gridStyle: ViewStyle = {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: align,
    justifyContent: justify,
    gap: gapMap[gap],
    ...style,
  };

  return <View style={gridStyle}>{children}</View>;
};

export const GridItem: React.FC<GridItemProps> = ({
  children,
  span = 1,
  align = 'stretch',
  style,
}) => {
  const itemStyle: ViewStyle = {
    flex: span,
    minWidth: `${(span / 12) * 100}%`,
    alignItems: align,
    ...style,
  };

  return <View style={itemStyle}>{children}</View>;
};

export default Grid;
