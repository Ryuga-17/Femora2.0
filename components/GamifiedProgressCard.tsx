import React from 'react';
import { View, Text, TouchableOpacity, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { DuolingoDesign, getDuolingoColor, getDuolingoSpacing } from '../config/duolingoDesignSystem';

interface GamifiedProgressCardProps {
  title: string;
  subtitle?: string;
  progress: number; // 0-100
  streak?: number;
  xp?: number;
  badge?: 'bronze' | 'silver' | 'gold' | 'diamond';
  onPress?: () => void;
  variant?: 'default' | 'elevated' | 'outlined';
}

const GamifiedProgressCard: React.FC<GamifiedProgressCardProps> = ({
  title,
  subtitle,
  progress,
  streak = 0,
  xp = 0,
  badge,
  onPress,
  variant = 'default',
}) => {
  const progressAnim = React.useRef(new Animated.Value(0)).current;
  const scaleAnim = React.useRef(new Animated.Value(1)).current;

  React.useEffect(() => {
    // Animate progress bar
    Animated.timing(progressAnim, {
      toValue: progress,
      duration: 1000,
      useNativeDriver: false,
    }).start();
  }, [progress]);

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: DuolingoDesign.animations.scale.pressed,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const getCardStyle = () => {
    const baseStyle = {
      ...DuolingoDesign.components.card,
      transform: [{ scale: scaleAnim }],
    };

    switch (variant) {
      case 'elevated':
        return {
          ...baseStyle,
          ...DuolingoDesign.components.card.shadow,
        };
      case 'outlined':
        return {
          ...baseStyle,
          backgroundColor: 'transparent',
          borderWidth: 2,
          borderColor: getDuolingoColor('primary.300'),
        };
      default:
        return baseStyle;
    }
  };

  const getBadgeIcon = () => {
    if (!badge) return null;
    
    const badgeColors = DuolingoDesign.gamification.badges.colors;
    const badgeSizes = DuolingoDesign.gamification.badges.size;
    
    return (
      <View style={{
        position: 'absolute',
        top: -getDuolingoSpacing('sm'),
        right: getDuolingoSpacing('sm'),
        width: badgeSizes.medium,
        height: badgeSizes.medium,
        borderRadius: badgeSizes.medium / 2,
        backgroundColor: badgeColors[badge],
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
        borderColor: '#FFFFFF',
        ...DuolingoDesign.components.card.shadow,
      }}>
        <Ionicons 
          name="star" 
          size={badgeSizes.small} 
          color="#FFFFFF" 
        />
      </View>
    );
  };

  const getStreakDisplay = () => {
    if (streak === 0) return null;
    
    return (
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: DuolingoDesign.gamification.streak.colors.active,
        paddingHorizontal: getDuolingoSpacing('sm'),
        paddingVertical: getDuolingoSpacing('xs'),
        borderRadius: 20,
        marginBottom: getDuolingoSpacing('sm'),
      }}>
        <Ionicons 
          name="flame" 
          size={DuolingoDesign.gamification.streak.sizes.small} 
          color="#FFFFFF" 
        />
        <Text style={{
          color: '#FFFFFF',
          fontSize: DuolingoDesign.typography.fontSize.sm,
          fontWeight: '700',
          marginLeft: getDuolingoSpacing('xs'),
        }}>
          {streak} day{streak !== 1 ? 's' : ''} streak!
        </Text>
      </View>
    );
  };

  const getXPDisplay = () => {
    if (xp === 0) return null;
    
    return (
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: DuolingoDesign.gamification.xp.colors.background,
        paddingHorizontal: getDuolingoSpacing('sm'),
        paddingVertical: getDuolingoSpacing('xs'),
        borderRadius: 20,
        marginBottom: getDuolingoSpacing('sm'),
      }}>
        <Ionicons 
          name="star" 
          size={DuolingoDesign.gamification.xp.sizes.small} 
          color={DuolingoDesign.gamification.xp.colors.icon} 
        />
        <Text style={{
          color: DuolingoDesign.gamification.xp.colors.text,
          fontSize: DuolingoDesign.typography.fontSize.sm,
          fontWeight: '700',
          marginLeft: getDuolingoSpacing('xs'),
        }}>
          +{xp} XP
        </Text>
      </View>
    );
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={1}
      style={getCardStyle()}
    >
      {getBadgeIcon()}
      
      <View style={{ marginBottom: getDuolingoSpacing('md') }}>
        <Text style={{
          fontSize: DuolingoDesign.typography.fontSize.xl,
          fontWeight: '700',
          color: getDuolingoColor('neutral.900'),
          marginBottom: getDuolingoSpacing('xs'),
        }}>
          {title}
        </Text>
        
        {subtitle && (
          <Text style={{
            fontSize: DuolingoDesign.typography.fontSize.base,
            color: getDuolingoColor('neutral.600'),
            lineHeight: DuolingoDesign.typography.lineHeight.normal,
          }}>
            {subtitle}
          </Text>
        )}
      </View>

      {getStreakDisplay()}
      {getXPDisplay()}

      {/* Progress Bar */}
      <View style={{
        marginBottom: getDuolingoSpacing('sm'),
      }}>
        <View style={{
          height: DuolingoDesign.gamification.progress.height,
          backgroundColor: DuolingoDesign.gamification.progress.backgroundColor,
          borderRadius: DuolingoDesign.gamification.progress.borderRadius,
          overflow: 'hidden',
        }}>
          <Animated.View style={{
            height: '100%',
            width: progressAnim.interpolate({
              inputRange: [0, 100],
              outputRange: ['0%', '100%'],
            }),
            backgroundColor: DuolingoDesign.gamification.progress.activeColor,
            borderRadius: DuolingoDesign.gamification.progress.borderRadius,
          }} />
        </View>
        
        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: getDuolingoSpacing('xs'),
        }}>
          <Text style={{
            fontSize: DuolingoDesign.typography.fontSize.sm,
            color: getDuolingoColor('neutral.600'),
            fontWeight: DuolingoDesign.typography.fontWeight.medium,
          }}>
            Progress
          </Text>
          
          <Text style={{
            fontSize: DuolingoDesign.typography.fontSize.sm,
            color: getDuolingoColor('primary.600'),
            fontWeight: DuolingoDesign.typography.fontWeight.bold,
          }}>
            {Math.round(progress)}%
          </Text>
        </View>
      </View>

      {/* Action Button */}
      {onPress && (
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: getDuolingoColor('primary.500'),
          paddingVertical: getDuolingoSpacing('sm'),
          paddingHorizontal: getDuolingoSpacing('md'),
          borderRadius: DuolingoDesign.components.button.borderRadius,
          marginTop: getDuolingoSpacing('sm'),
        }}>
          <Ionicons 
            name="arrow-forward" 
            size={20} 
            color="#FFFFFF" 
          />
          <Text style={{
            color: '#FFFFFF',
            fontSize: DuolingoDesign.typography.fontSize.base,
            fontWeight: DuolingoDesign.typography.fontWeight.semibold,
            marginLeft: getDuolingoSpacing('xs'),
          }}>
            Continue
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

export default GamifiedProgressCard;
