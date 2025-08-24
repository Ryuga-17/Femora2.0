import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Animated,
  Platform,
  StatusBar,
  Dimensions,
  StyleSheet,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { DuolingoDesign, getDuolingoColor, getDuolingoSpacing } from '../config/duolingoDesignSystem';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

interface ModernHeaderProps {
  // Header content
  title?: string;
  subtitle?: string;
  showLogo?: boolean;
  logoSource?: any;
  
  // Navigation
  showBackButton?: boolean;
  onBackPress?: () => void;
  backButtonIcon?: string;
  backButtonText?: string;
  
  // Right side actions
  rightActions?: Array<{
    icon: string;
    label?: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
    badge?: number;
    disabled?: boolean;
  }>;
  
  // Styling
  variant?: 'default' | 'elevated' | 'transparent' | 'gradient';
  backgroundColor?: string;
  textColor?: string;
  accentColor?: string;
  
  // Behavior
  scrollOffset?: Animated.Value;
  enableParallax?: boolean;
  showShadow?: boolean;
  
  // Customization
  height?: number;
  titleAlignment?: 'left' | 'center' | 'right';
  showDivider?: boolean;
  
  // Medical app specific
  showEmergencyButton?: boolean;
  onEmergencyPress?: () => void;
  showNotifications?: boolean;
  notificationCount?: number;
  onNotificationPress?: () => void;
}

const ModernHeader: React.FC<ModernHeaderProps> = ({
  title,
  subtitle,
  showLogo = false,
  logoSource,
  showBackButton = false,
  onBackPress,
  backButtonIcon = 'arrow-back',
  backButtonText,
  rightActions = [],
  variant = 'default',
  backgroundColor,
  textColor,
  accentColor,
  scrollOffset,
  enableParallax = false,
  showShadow = true,
  height,
  titleAlignment = 'center',
  showDivider = false,
  showEmergencyButton = false,
  onEmergencyPress,
  showNotifications = false,
  notificationCount = 0,
  onNotificationPress,
}) => {
  const insets = useSafeAreaInsets();
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const translateY = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  // Calculate header height based on device and content
  const getHeaderHeight = () => {
    if (height) return height;
    
    const baseHeight = 56; // Material Design standard
    const safeAreaTop = insets.top;
    const contentHeight = subtitle ? 72 : 56;
    
    return Math.max(baseHeight + safeAreaTop, contentHeight + safeAreaTop);
  };

  // Get background color based on variant
  const getBackgroundColor = () => {
    if (backgroundColor) return backgroundColor;
    
    switch (variant) {
      case 'transparent':
        return 'transparent';
      case 'gradient':
        return getDuolingoColor('primary.500');
      case 'elevated':
        return '#FFFFFF';
      default:
        return getDuolingoColor('primary.500');
    }
  };

  // Get text color based on background
  const getTextColor = () => {
    if (textColor) return textColor;
    
    const bgColor = getBackgroundColor();
    if (bgColor === 'transparent') return getDuolingoColor('neutral.900');
    
    // Determine if background is light or dark
    const isLight = bgColor === '#FFFFFF' || bgColor.includes('100') || bgColor.includes('200');
    return isLight ? getDuolingoColor('neutral.900') : '#FFFFFF';
  };

  // Get accent color
  const getAccentColor = () => {
    if (accentColor) return accentColor;
    return getDuolingoColor('secondary.500');
  };

  // Handle scroll animations
  useEffect(() => {
    if (scrollOffset && enableParallax) {
      const listener = scrollOffset.addListener(({ value }) => {
        const scrollY = value;
        
        // Parallax effect
        if (scrollY > 0) {
          translateY.setValue(-scrollY * 0.5);
        } else {
          translateY.setValue(0);
        }
        
        // Fade effect for transparent variant
        if (variant === 'transparent') {
          const opacity = Math.max(0, 1 - scrollY / 100);
          fadeAnim.setValue(opacity);
        }
      });
      
      return () => scrollOffset.removeListener(listener);
    }
  }, [scrollOffset, enableParallax, variant]);

  // Animate header appearance
  useEffect(() => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 1.02,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 100,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const headerHeight = getHeaderHeight();
  const bgColor = getBackgroundColor();
  const txtColor = getTextColor();
  const accColor = getAccentColor();

  const styles = StyleSheet.create({
    header: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: headerHeight,
      backgroundColor: bgColor,
      zIndex: 1000,
      transform: [
        { translateY },
        { scale: scaleAnim },
      ],
    },
    safeArea: {
      paddingTop: insets.top,
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: getDuolingoSpacing('md'),
    },
    leftSection: {
      flexDirection: 'row',
      alignItems: 'center',
      minWidth: 80,
      justifyContent: 'flex-start',
    },
    centerSection: {
      flex: 1,
      alignItems: titleAlignment === 'center' ? 'center' : 'flex-start',
      paddingHorizontal: getDuolingoSpacing('sm'),
    },
    rightSection: {
      flexDirection: 'row',
      alignItems: 'center',
      minWidth: 80,
      justifyContent: 'flex-end',
      gap: getDuolingoSpacing('xs'),
    },
    backButton: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: getDuolingoSpacing('xs'),
      paddingHorizontal: getDuolingoSpacing('sm'),
      borderRadius: 20,
      backgroundColor: 'rgba(255, 255, 255, 0.1)',
    },
    backButtonText: {
      color: txtColor,
      fontSize: DuolingoDesign.typography.fontSize.sm,
      fontWeight: '500',
      marginLeft: getDuolingoSpacing('xs'),
    },
    logo: {
      width: 32,
      height: 32,
      borderRadius: 8,
      marginRight: getDuolingoSpacing('sm'),
    },
    titleContainer: {
      alignItems: titleAlignment === 'center' ? 'center' : 'flex-start',
    },
    title: {
      color: txtColor,
      fontSize: DuolingoDesign.typography.fontSize.xl,
      fontWeight: '700',
      textAlign: titleAlignment,
      lineHeight: DuolingoDesign.typography.lineHeight.tight,
    },
    subtitle: {
      color: txtColor,
      fontSize: DuolingoDesign.typography.fontSize.sm,
      fontWeight: '400',
      textAlign: titleAlignment,
      opacity: 0.8,
      marginTop: 2,
    },
    actionButton: {
      width: 40,
      height: 40,
      borderRadius: 20,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'rgba(255, 255, 255, 0.1)',
    },
    actionButtonPrimary: {
      backgroundColor: accColor,
    },
    actionButtonSecondary: {
      backgroundColor: 'rgba(255, 255, 255, 0.15)',
    },
    actionButtonDanger: {
      backgroundColor: getDuolingoColor('status.error'),
    },
    actionButtonGhost: {
      backgroundColor: 'transparent',
    },
    actionButtonDisabled: {
      opacity: 0.5,
    },
    badge: {
      position: 'absolute',
      top: -4,
      right: -4,
      backgroundColor: getDuolingoColor('status.error'),
      borderRadius: 10,
      minWidth: 20,
      height: 20,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 2,
      borderColor: bgColor,
    },
    badgeText: {
      color: '#FFFFFF',
      fontSize: 10,
      fontWeight: '700',
    },
    emergencyButton: {
      backgroundColor: getDuolingoColor('status.error'),
      paddingHorizontal: getDuolingoSpacing('md'),
      paddingVertical: getDuolingoSpacing('sm'),
      borderRadius: 20,
      flexDirection: 'row',
      alignItems: 'center',
    },
    emergencyButtonText: {
      color: '#FFFFFF',
      fontSize: DuolingoDesign.typography.fontSize.sm,
      fontWeight: '700',
      marginLeft: getDuolingoSpacing('xs'),
    },
    shadow: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 8,
    },
    divider: {
      height: 1,
      backgroundColor: 'rgba(255, 255, 255, 0.1)',
      marginHorizontal: getDuolingoSpacing('md'),
    },
  });

  const renderBackButton = () => {
    if (!showBackButton) return null;
    
    return (
      <TouchableOpacity
        style={styles.backButton}
        onPress={onBackPress}
        activeOpacity={0.7}
      >
        <Ionicons name={backButtonIcon as any} size={20} color={txtColor} />
        {backButtonText && (
          <Text style={styles.backButtonText}>{backButtonText}</Text>
        )}
      </TouchableOpacity>
    );
  };

  const renderLogo = () => {
    if (!showLogo || !logoSource) return null;
    
    return (
      <Image
        source={logoSource}
        style={styles.logo}
        resizeMode="contain"
      />
    );
  };

  const renderTitle = () => {
    if (!title && !subtitle) return null;
    
    return (
      <View style={styles.titleContainer}>
        {title && <Text style={styles.title}>{title}</Text>}
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>
    );
  };

  const renderActionButton = (action: any, index: number) => {
    const buttonStyle = [
      styles.actionButton,
      action.variant === 'primary' && styles.actionButtonPrimary,
      action.variant === 'secondary' && styles.actionButtonSecondary,
      action.variant === 'danger' && styles.actionButtonDanger,
      action.variant === 'ghost' && styles.actionButtonGhost,
      action.disabled && styles.actionButtonDisabled,
    ];

    return (
      <TouchableOpacity
        key={index}
        style={buttonStyle}
        onPress={action.onPress}
        disabled={action.disabled}
        activeOpacity={0.7}
      >
        <Ionicons 
          name={action.icon as any} 
          size={20} 
          color={txtColor} 
        />
        {action.badge && action.badge > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              {action.badge > 99 ? '99+' : action.badge}
            </Text>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  const renderEmergencyButton = () => {
    if (!showEmergencyButton) return null;
    
    return (
      <TouchableOpacity
        style={styles.emergencyButton}
        onPress={onEmergencyPress}
        activeOpacity={0.8}
      >
        <Ionicons name="medical" size={16} color="#FFFFFF" />
        <Text style={styles.emergencyButtonText}>EMERGENCY</Text>
      </TouchableOpacity>
    );
  };

  const renderNotifications = () => {
    if (!showNotifications) return null;
    
    return (
      <TouchableOpacity
        style={styles.actionButton}
        onPress={onNotificationPress}
        activeOpacity={0.7}
      >
        <Ionicons name="notifications" size={20} color={txtColor} />
        {notificationCount > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              {notificationCount > 99 ? '99+' : notificationCount}
            </Text>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <>
      <StatusBar
        barStyle={txtColor === '#FFFFFF' ? 'light-content' : 'dark-content'}
        backgroundColor={bgColor === 'transparent' ? 'transparent' : bgColor}
        translucent={Platform.OS === 'android'}
      />
      
      <Animated.View
        style={[
          styles.header,
          showShadow && styles.shadow,
          { opacity: variant === 'transparent' ? fadeAnim : 1 },
        ]}
      >
        <View style={styles.safeArea}>
          {/* Left Section */}
          <View style={styles.leftSection}>
            {renderBackButton()}
            {renderLogo()}
          </View>

          {/* Center Section */}
          <View style={styles.centerSection}>
            {renderTitle()}
          </View>

          {/* Right Section */}
          <View style={styles.rightSection}>
            {renderNotifications()}
            {renderEmergencyButton()}
            {rightActions.map(renderActionButton)}
          </View>
        </View>

        {/* Divider */}
        {showDivider && <View style={styles.divider} />}
      </Animated.View>
    </>
  );
};

export default ModernHeader;
