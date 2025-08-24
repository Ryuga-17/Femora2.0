import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { DuolingoDesign, getDuolingoColor, getDuolingoSpacing } from '../config/duolingoDesignSystem';

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  type: 'bronze' | 'silver' | 'gold' | 'diamond';
  unlocked: boolean;
  unlockedAt?: Date;
  progress?: number; // 0-100
  xpReward: number;
}

interface AchievementSystemProps {
  achievements: Achievement[];
  totalXP: number;
  level: number;
  onAchievementPress?: (achievement: Achievement) => void;
}

const AchievementSystem: React.FC<AchievementSystemProps> = ({
  achievements,
  totalXP,
  level,
  onAchievementPress,
}) => {
  const scaleAnim = React.useRef(new Animated.Value(1)).current;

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

  const getLevelProgress = () => {
    const xpForCurrentLevel = level * 100;
    const xpForNextLevel = (level + 1) * 100;
    const xpInCurrentLevel = totalXP - xpForCurrentLevel;
    const xpNeededForLevel = xpForNextLevel - xpForCurrentLevel;
    return Math.min((xpInCurrentLevel / xpNeededForLevel) * 100, 100);
  };

  const getAchievementIcon = (achievement: Achievement) => {
    const badgeColors = DuolingoDesign.gamification.badges.colors;
    const badgeSizes = DuolingoDesign.gamification.badges.size;
    
    return (
      <View style={{
        width: badgeSizes.large,
        height: badgeSizes.large,
        borderRadius: badgeSizes.large / 2,
        backgroundColor: achievement.unlocked 
          ? badgeColors[achievement.type] 
          : DuolingoDesign.colors.neutral[300],
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
        borderColor: achievement.unlocked ? '#FFFFFF' : DuolingoDesign.colors.neutral[200],
        ...DuolingoDesign.components.card.shadow,
        opacity: achievement.unlocked ? 1 : 0.6,
      }}>
        <Ionicons 
          name={achievement.icon as any} 
          size={badgeSizes.medium} 
          color={achievement.unlocked ? '#FFFFFF' : DuolingoDesign.colors.neutral[500]} 
        />
      </View>
    );
  };

  const getAchievementCard = (achievement: Achievement) => (
    <TouchableOpacity
      key={achievement.id}
      onPress={() => onAchievementPress?.(achievement)}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={0.8}
      style={{
        backgroundColor: achievement.unlocked ? '#FFFFFF' : DuolingoDesign.colors.neutral[50],
        borderRadius: DuolingoDesign.components.card.borderRadius,
        padding: DuolingoDesign.components.card.padding,
        marginBottom: getDuolingoSpacing('md'),
        borderWidth: 1,
        borderColor: achievement.unlocked 
          ? getDuolingoColor(`gamification.badges.colors.${achievement.type}`)
          : DuolingoDesign.colors.neutral[200],
        ...DuolingoDesign.components.card.shadow,
        opacity: achievement.unlocked ? 1 : 0.8,
      }}
    >
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
      }}>
        {getAchievementIcon(achievement)}
        
        <View style={{
          flex: 1,
          marginLeft: getDuolingoSpacing('md'),
        }}>
          <Text style={{
            fontSize: DuolingoDesign.typography.fontSize.lg,
            fontWeight: '700',
            color: achievement.unlocked 
              ? getDuolingoColor('neutral.900')
              : DuolingoDesign.colors.neutral[600],
            marginBottom: getDuolingoSpacing('xs'),
          }}>
            {achievement.title}
          </Text>
          
          <Text style={{
            fontSize: DuolingoDesign.typography.fontSize.base,
            color: achievement.unlocked 
              ? getDuolingoColor('neutral.600')
              : DuolingoDesign.colors.neutral[500],
            lineHeight: DuolingoDesign.typography.lineHeight.normal,
            marginBottom: getDuolingoSpacing('sm'),
          }}>
            {achievement.description}
          </Text>
          
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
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
                +{achievement.xpReward} XP
              </Text>
            </View>
            
            {achievement.unlocked && (
              <View style={{
                backgroundColor: DuolingoDesign.colors.status.success,
                paddingHorizontal: getDuolingoSpacing('sm'),
                paddingVertical: getDuolingoSpacing('xs'),
                borderRadius: 12,
              }}>
                <Text style={{
                  color: '#FFFFFF',
                  fontSize: DuolingoDesign.typography.fontSize.xs,
                  fontWeight: '700',
                }}>
                  UNLOCKED
                </Text>
              </View>
            )}
          </View>
          
          {/* Progress Bar for Locked Achievements */}
          {!achievement.unlocked && achievement.progress !== undefined && (
            <View style={{
              marginTop: getDuolingoSpacing('sm'),
            }}>
              <View style={{
                height: DuolingoDesign.gamification.progress.height,
                backgroundColor: DuolingoDesign.gamification.progress.backgroundColor,
                borderRadius: DuolingoDesign.gamification.progress.borderRadius,
                overflow: 'hidden',
              }}>
                <View style={{
                  height: '100%',
                  width: `${achievement.progress}%`,
                  backgroundColor: DuolingoDesign.gamification.progress.activeColor,
                  borderRadius: DuolingoDesign.gamification.progress.borderRadius,
                }} />
              </View>
              
              <Text style={{
                fontSize: DuolingoDesign.typography.fontSize.xs,
                color: DuolingoDesign.colors.neutral[500],
                textAlign: 'right',
                marginTop: getDuolingoSpacing('xs'),
              }}>
                {achievement.progress}% Complete
              </Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={{ flex: 1 }}>
      {/* Level Header */}
      <View style={{
        backgroundColor: '#FFFFFF',
        padding: getDuolingoSpacing('lg'),
        borderRadius: DuolingoDesign.components.card.borderRadius,
        marginBottom: getDuolingoSpacing('lg'),
        ...DuolingoDesign.components.card.shadow,
      }}>
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: getDuolingoSpacing('md'),
        }}>
          <View>
            <Text style={{
              fontSize: DuolingoDesign.typography.fontSize['2xl'],
              fontWeight: '700',
              color: getDuolingoColor('primary.600'),
            }}>
              Level {level}
            </Text>
            
            <Text style={{
              fontSize: DuolingoDesign.typography.fontSize.base,
              color: getDuolingoColor('neutral.600'),
            }}>
              {totalXP} Total XP
            </Text>
          </View>
          
          <View style={{
            width: 60,
            height: 60,
            borderRadius: 30,
            backgroundColor: getDuolingoColor('primary.500'),
            justifyContent: 'center',
            alignItems: 'center',
            borderWidth: 3,
            borderColor: '#FFFFFF',
            ...DuolingoDesign.components.card.shadow,
          }}>
            <Text style={{
              color: '#FFFFFF',
              fontSize: DuolingoDesign.typography.fontSize.lg,
              fontWeight: '700',
            }}>
              {level}
            </Text>
          </View>
        </View>
        
        {/* Level Progress */}
        <View style={{
          marginBottom: getDuolingoSpacing('sm'),
        }}>
          <View style={{
            height: DuolingoDesign.gamification.progress.height,
            backgroundColor: DuolingoDesign.gamification.progress.backgroundColor,
            borderRadius: DuolingoDesign.gamification.progress.borderRadius,
            overflow: 'hidden',
          }}>
            <View style={{
              height: '100%',
              width: `${getLevelProgress()}%`,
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
            }}>
              {level * 100} XP
            </Text>
            
            <Text style={{
              fontSize: DuolingoDesign.typography.fontSize.sm,
              color: getDuolingoColor('primary.600'),
              fontWeight: '700',
            }}>
              {(level + 1) * 100} XP
            </Text>
          </View>
        </View>
      </View>

      {/* Achievements List */}
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: getDuolingoSpacing('xl'),
        }}
      >
        <Text style={{
          fontSize: DuolingoDesign.typography.fontSize.xl,
          fontWeight: '700',
          color: getDuolingoColor('neutral.900'),
          marginBottom: getDuolingoSpacing('md'),
        }}>
          Achievements
        </Text>
        
        {achievements.map(getAchievementCard)}
      </ScrollView>
    </View>
  );
};

export default AchievementSystem;
