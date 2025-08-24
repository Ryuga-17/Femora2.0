import React from 'react';
import { View, Text, TouchableOpacity, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { DuolingoDesign, getDuolingoColor, getDuolingoSpacing } from '../config/duolingoDesignSystem';

interface StreakCounterProps {
  currentStreak: number;
  longestStreak: number;
  todayCompleted: boolean;
  onPress?: () => void;
  size?: 'small' | 'medium' | 'large';
}

const StreakCounter: React.FC<StreakCounterProps> = ({
  currentStreak,
  longestStreak,
  todayCompleted,
  onPress,
  size = 'medium',
}) => {
  const flameAnim = React.useRef(new Animated.Value(1)).current;
  const scaleAnim = React.useRef(new Animated.Value(1)).current;
  const rotationAnim = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    // Animate flame when streak increases
    if (currentStreak > 0) {
      Animated.sequence([
        Animated.timing(flameAnim, {
          toValue: 1.2,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(flameAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [currentStreak]);

  React.useEffect(() => {
    // Continuous flame animation
    if (currentStreak > 0) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(flameAnim, {
            toValue: 1.1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(flameAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    }
  }, []);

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

  const getSizeConfig = () => {
    switch (size) {
      case 'small':
        return {
          containerSize: 80,
          flameSize: DuolingoDesign.gamification.streak.sizes.small,
          fontSize: DuolingoDesign.typography.fontSize.sm,
          padding: getDuolingoSpacing('xs'),
        };
      case 'large':
        return {
          containerSize: 120,
          flameSize: DuolingoDesign.gamification.streak.sizes.large,
          fontSize: DuolingoDesign.typography.fontSize.lg,
          padding: getDuolingoSpacing('md'),
        };
      default:
        return {
          containerSize: 100,
          flameSize: DuolingoDesign.gamification.streak.sizes.medium,
          fontSize: DuolingoDesign.typography.fontSize.base,
          padding: getDuolingoSpacing('sm'),
        };
    }
  };

  const sizeConfig = getSizeConfig();
  const isStreakActive = currentStreak > 0;
  const isMilestone = currentStreak > 0 && (currentStreak % 7 === 0 || currentStreak % 30 === 0);

  const getStreakColor = () => {
    if (isMilestone) {
      return DuolingoDesign.gamification.streak.colors.milestone;
    }
    if (isStreakActive) {
      return DuolingoDesign.gamification.streak.colors.active;
    }
    return DuolingoDesign.gamification.streak.colors.inactive;
  };

  const getStreakMessage = () => {
    if (currentStreak === 0) {
      return 'Start your streak!';
    }
    if (currentStreak === 1) {
      return '1 day streak!';
    }
    if (isMilestone) {
      if (currentStreak % 30 === 0) {
        return `${currentStreak} days! 🎉`;
      }
      if (currentStreak % 7 === 0) {
        return `${currentStreak} days! 🔥`;
      }
    }
    return `${currentStreak} day${currentStreak !== 1 ? 's' : ''} streak!`;
  };

  const getMotivationalMessage = () => {
    if (currentStreak === 0) {
      return 'Complete today\'s health check to start!';
    }
    if (todayCompleted) {
      return 'Great job! Come back tomorrow!';
    }
    if (currentStreak >= longestStreak) {
      return 'New record! Keep it up!';
    }
    return `${longestStreak - currentStreak} more days to beat your record!`;
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={0.9}
      style={{
        transform: [{ scale: scaleAnim }],
      }}
    >
      <View style={{
        width: sizeConfig.containerSize,
        height: sizeConfig.containerSize,
        borderRadius: sizeConfig.containerSize / 2,
        backgroundColor: getStreakColor(),
        justifyContent: 'center',
        alignItems: 'center',
        padding: sizeConfig.padding,
        borderWidth: 3,
        borderColor: '#FFFFFF',
        ...DuolingoDesign.components.card.shadow,
        elevation: isStreakActive ? 12 : 4,
      }}>
        {/* Flame Icon */}
        <Animated.View style={{
          transform: [
            { scale: flameAnim },
            { rotate: rotationAnim.interpolate({
              inputRange: [0, 1],
              outputRange: ['0deg', '5deg'],
            })},
          ],
        }}>
          <Ionicons 
            name="flame" 
            size={sizeConfig.flameSize} 
            color="#FFFFFF" 
          />
        </Animated.View>
        
        {/* Streak Number */}
        <Text style={{
          color: '#FFFFFF',
          fontSize: sizeConfig.fontSize,
          fontWeight: '700',
          marginTop: getDuolingoSpacing('xs'),
          textAlign: 'center',
        }}>
          {currentStreak}
        </Text>
      </View>
      
      {/* Streak Info */}
      <View style={{
        alignItems: 'center',
        marginTop: getDuolingoSpacing('sm'),
      }}>
        <Text style={{
          fontSize: DuolingoDesign.typography.fontSize.sm,
          fontWeight: '700',
          color: getDuolingoColor('neutral.900'),
          textAlign: 'center',
          marginBottom: getDuolingoSpacing('xs'),
        }}>
          {getStreakMessage()}
        </Text>
        
        <Text style={{
          fontSize: DuolingoDesign.typography.fontSize.xs,
          color: getDuolingoColor('neutral.600'),
          textAlign: 'center',
          lineHeight: DuolingoDesign.typography.lineHeight.normal,
        }}>
          {getMotivationalMessage()}
        </Text>
        
        {/* Longest Streak */}
        {longestStreak > 0 && (
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: getDuolingoSpacing('xs'),
          }}>
            <Ionicons 
              name="trophy" 
              size={16} 
              color={getDuolingoColor('gamification.badges.colors.gold')} 
            />
            <Text style={{
              fontSize: DuolingoDesign.typography.fontSize.xs,
              color: getDuolingoColor('neutral.500'),
              marginLeft: getDuolingoSpacing('xs'),
            }}>
              Best: {longestStreak} days
            </Text>
          </View>
        )}
      </View>
      
      {/* Today's Status */}
      <View style={{
        position: 'absolute',
        top: -getDuolingoSpacing('xs'),
        right: -getDuolingoSpacing('xs'),
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: todayCompleted 
          ? DuolingoDesign.colors.status.success 
          : DuolingoDesign.colors.neutral[400],
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#FFFFFF',
      }}>
        <Ionicons 
          name={todayCompleted ? 'checkmark' : 'time'} 
          size={12} 
          color="#FFFFFF" 
        />
      </View>
    </TouchableOpacity>
  );
};

export default StreakCounter;
