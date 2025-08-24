import React, { useState, useRef } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Alert,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ModernHeader from './ModernHeader';
import { DuolingoDesign, getDuolingoColor, getDuolingoSpacing } from '../config/duolingoDesignSystem';
import { Text } from './ui';

const { width: screenWidth } = Dimensions.get('window');

const HeaderDemo: React.FC = () => {
  const [currentVariant, setCurrentVariant] = useState<'default' | 'elevated' | 'transparent' | 'gradient'>('default');
  const [showLogo, setShowLogo] = useState(true);
  const [showSubtitle, setShowSubtitle] = useState(true);
  const [showEmergency, setShowEmergency] = useState(false);
  const [showNotifications, setShowNotifications] = useState(true);
  const [notificationCount, setNotificationCount] = useState(3);
  const [titleAlignment, setTitleAlignment] = useState<'left' | 'center' | 'right'>('center');
  const [showShadow, setShowShadow] = useState(true);
  const [showDivider, setShowDivider] = useState(false);
  
  const scrollViewRef = useRef<ScrollView>(null);
  const scrollOffset = useRef(new Animated.Value(0)).current;

  const handleBackPress = () => {
    Alert.alert('Back Button', 'Back button pressed!');
  };

  const handleEmergencyPress = () => {
    Alert.alert('Emergency', 'Emergency button pressed!');
  };

  const handleNotificationPress = () => {
    Alert.alert('Notifications', 'Notification button pressed!');
  };

  const handleActionPress = (action: string) => {
    Alert.alert('Action', `${action} button pressed!`);
  };

  const handleAddNotification = () => {
    setNotificationCount(prev => Math.min(prev + 1, 99));
  };

  const handleRemoveNotification = () => {
    setNotificationCount(prev => Math.max(prev - 1, 0));
  };

  const rightActions = [
    {
      icon: 'settings',
      label: 'Settings',
      onPress: () => handleActionPress('Settings'),
      variant: 'ghost' as const,
    },
    {
      icon: 'search',
      label: 'Search',
      onPress: () => handleActionPress('Search'),
      variant: 'secondary' as const,
    },
    {
      icon: 'heart',
      label: 'Favorites',
      onPress: () => handleActionPress('Favorites'),
      variant: 'primary' as const,
      badge: 5,
    },
    {
      icon: 'share',
      label: 'Share',
      onPress: () => handleActionPress('Share'),
      variant: 'ghost' as const,
    },
  ];

  const renderVariantSelector = () => (
    <View style={styles.controlSection}>
      <Text variant="h3" color="primary" weight="bold" style={styles.sectionTitle}>
        Header Variant
      </Text>
      <View style={styles.buttonRow}>
        {(['default', 'elevated', 'transparent', 'gradient'] as const).map((variant) => (
          <TouchableOpacity
            key={variant}
            style={[
              styles.variantButton,
              currentVariant === variant && styles.variantButtonActive,
            ]}
            onPress={() => setCurrentVariant(variant)}
          >
            <Text 
              variant="body" 
              color="secondary" 
              weight="medium"
              style={currentVariant === variant ? styles.variantButtonTextActive : styles.variantButtonText}
            >
              {variant.charAt(0).toUpperCase() + variant.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderToggleControls = () => (
    <View style={styles.controlSection}>
      <Text variant="h3" color="primary" weight="bold" style={styles.sectionTitle}>
        Header Features
      </Text>
      <View style={styles.toggleRow}>
        <TouchableOpacity
          style={[styles.toggleButton, showLogo && styles.toggleButtonActive]}
          onPress={() => setShowLogo(!showLogo)}
        >
          <Text variant="body" color="secondary" weight="medium" style={styles.toggleButtonText}>
            Logo
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.toggleButton, showSubtitle && styles.toggleButtonActive]}
          onPress={() => setShowSubtitle(!showSubtitle)}
        >
          <Text variant="body" color="secondary" weight="medium" style={styles.toggleButtonText}>
            Subtitle
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.toggleButton, showEmergency && styles.toggleButtonActive]}
          onPress={() => setShowEmergency(!showEmergency)}
        >
          <Text variant="body" color="secondary" weight="medium" style={styles.toggleButtonText}>
            Emergency
          </Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.toggleRow}>
        <TouchableOpacity
          style={[styles.toggleButton, showNotifications && styles.toggleButtonActive]}
          onPress={() => setShowNotifications(!showNotifications)}
        >
          <Text variant="body" color="secondary" weight="medium" style={styles.toggleButtonText}>
            Notifications
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.toggleButton, showShadow && styles.toggleButtonActive]}
          onPress={() => setShowShadow(!showShadow)}
        >
          <Text variant="body" color="secondary" weight="medium" style={styles.toggleButtonText}>
            Shadow
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.toggleButton, showDivider && styles.toggleButtonActive]}
          onPress={() => setShowDivider(!showDivider)}
        >
          <Text variant="body" color="secondary" weight="medium" style={styles.toggleButtonText}>
            Divider
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderAlignmentControls = () => (
    <View style={styles.controlSection}>
      <Text variant="h3" color="primary" weight="bold" style={styles.sectionTitle}>
        Title Alignment
      </Text>
      <View style={styles.buttonRow}>
        {(['left', 'center', 'right'] as const).map((alignment) => (
          <TouchableOpacity
            key={alignment}
            style={[
              styles.alignmentButton,
              titleAlignment === alignment && styles.alignmentButtonActive,
            ]}
            onPress={() => setTitleAlignment(alignment)}
          >
            <Text 
              variant="body" 
              color="secondary" 
              weight="medium"
              style={titleAlignment === alignment ? styles.alignmentButtonTextActive : styles.alignmentButtonText}
            >
              {alignment.charAt(0).toUpperCase() + alignment.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderNotificationControls = () => (
    <View style={styles.controlSection}>
      <Text variant="h3" color="primary" weight="bold" style={styles.sectionTitle}>
        Notification Count: {notificationCount}
      </Text>
      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={styles.countButton}
          onPress={handleRemoveNotification}
        >
          <Text variant="h2" color="inverse" weight="bold" style={styles.countButtonText}>
            -
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.countButton}
          onPress={handleAddNotification}
        >
          <Text variant="h2" color="inverse" weight="bold" style={styles.countButtonText}>
            +
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderContent = () => (
    <View style={styles.contentContainer}>
      <Text variant="h2" color="primary" weight="bold" align="center" style={styles.contentTitle}>
        Header Demo Content
      </Text>
      <Text variant="body" color="secondary" style={styles.contentText}>
        This is a demonstration of the ModernHeader component with various configurations.
        Scroll down to see how the header behaves with different settings.
      </Text>
      
      <View style={styles.featureList}>
        <Text variant="h3" color="primary" weight="bold" style={styles.featureTitle}>
          Features Demonstrated:
        </Text>
        <Text variant="bodySmall" color="secondary" style={styles.featureItem}>
          • Safe area handling for notches and punch-holes
        </Text>
        <Text variant="bodySmall" color="secondary" style={styles.featureItem}>
          • Multiple header variants (default, elevated, transparent, gradient)
        </Text>
        <Text variant="bodySmall" color="secondary" style={styles.featureItem}>
          • Dynamic logo, title, and subtitle display
        </Text>
        <Text variant="bodySmall" color="secondary" style={styles.featureItem}>
          • Configurable action buttons with badges
        </Text>
        <Text variant="bodySmall" color="secondary" style={styles.featureItem}>
          • Emergency button for medical apps
        </Text>
        <Text variant="bodySmall" color="secondary" style={styles.featureItem}>
          • Notification system with counters
        </Text>
        <Text variant="bodySmall" color="secondary" style={styles.featureItem}>
          • Title alignment options
        </Text>
        <Text variant="bodySmall" color="secondary" style={styles.featureItem}>
          • Smooth animations and transitions
        </Text>
        <Text variant="bodySmall" color="secondary" style={styles.featureItem}>
          • Responsive design for all screen sizes
        </Text>
        <Text variant="bodySmall" color="secondary" style={styles.featureItem}>
          • Platform-specific optimizations
        </Text>
      </View>
      
      <View style={styles.spacer} />
      
      <Text variant="body" color="secondary" style={styles.contentText}>
        The header automatically adapts to different device configurations including:
      </Text>
      
      <View style={styles.deviceList}>
        <Text variant="bodySmall" color="secondary" style={styles.deviceItem}>
          📱 iPhone with notch
        </Text>
        <Text variant="bodySmall" color="secondary" style={styles.deviceItem}>
          📱 iPhone with Dynamic Island
        </Text>
        <Text variant="bodySmall" color="secondary" style={styles.deviceItem}>
          📱 Android with punch-hole camera
        </Text>
        <Text variant="bodySmall" color="secondary" style={styles.deviceItem}>
          📱 Android with status bar
        </Text>
        <Text variant="bodySmall" color="secondary" style={styles.deviceItem}>
          📱 Tablets and large screens
        </Text>
      </View>
      
      <View style={styles.spacer} />
      
      <Text variant="body" color="secondary" style={styles.contentText}>
        Try different configurations using the controls above to see how the header adapts!
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ModernHeader
        title="Femora Health"
        subtitle={showSubtitle ? "Your Health Companion" : undefined}
        showLogo={showLogo}
        logoSource={require('../assets/logo.png')}
        showBackButton={true}
        onBackPress={handleBackPress}
        rightActions={rightActions}
        variant={currentVariant}
        showShadow={showShadow}
        showDivider={showDivider}
        titleAlignment={titleAlignment}
        showEmergencyButton={showEmergency}
        onEmergencyPress={handleEmergencyPress}
        showNotifications={showNotifications}
        notificationCount={notificationCount}
        onNotificationPress={handleNotificationPress}
        scrollOffset={scrollOffset}
        enableParallax={currentVariant === 'transparent'}
      />
      
      <ScrollView
        ref={scrollViewRef}
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollOffset } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
      >
        <View style={styles.headerSpacer} />
        
        {renderVariantSelector()}
        {renderToggleControls()}
        {renderAlignmentControls()}
        {renderNotificationControls()}
        {renderContent()}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: getDuolingoColor('neutral.50'),
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: getDuolingoSpacing('xl'),
  },
  headerSpacer: {
    height: 120, // Adjust based on your header height
  },
  controlSection: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: getDuolingoSpacing('md'),
    marginBottom: getDuolingoSpacing('md'),
    padding: getDuolingoSpacing('md'),
    borderRadius: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  sectionTitle: {
    fontSize: DuolingoDesign.typography.fontSize.lg,
    fontWeight: '700',
    color: getDuolingoColor('neutral.900'),
    marginBottom: getDuolingoSpacing('md'),
  },
  buttonRow: {
    flexDirection: 'row',
    gap: getDuolingoSpacing('sm'),
  },
  variantButton: {
    flex: 1,
    paddingVertical: getDuolingoSpacing('sm'),
    paddingHorizontal: getDuolingoSpacing('md'),
    borderRadius: 12,
    backgroundColor: getDuolingoColor('neutral.100'),
    alignItems: 'center',
  },
  variantButtonActive: {
    backgroundColor: getDuolingoColor('primary.500'),
  },
  variantButtonText: {
    fontSize: DuolingoDesign.typography.fontSize.sm,
    fontWeight: '500',
    color: getDuolingoColor('neutral.600'),
  },
  variantButtonTextActive: {
    color: '#FFFFFF',
  },
  toggleRow: {
    flexDirection: 'row',
    gap: getDuolingoSpacing('sm'),
    marginBottom: getDuolingoSpacing('sm'),
  },
  toggleButton: {
    flex: 1,
    paddingVertical: getDuolingoSpacing('sm'),
    paddingHorizontal: getDuolingoSpacing('md'),
    borderRadius: 12,
    backgroundColor: getDuolingoColor('neutral.100'),
    alignItems: 'center',
  },
  toggleButtonActive: {
    backgroundColor: getDuolingoColor('secondary.500'),
  },
  toggleButtonText: {
    fontSize: DuolingoDesign.typography.fontSize.sm,
    fontWeight: '500',
    color: getDuolingoColor('neutral.600'),
  },
  alignmentButton: {
    flex: 1,
    paddingVertical: getDuolingoSpacing('sm'),
    paddingHorizontal: getDuolingoSpacing('md'),
    borderRadius: 12,
    backgroundColor: getDuolingoColor('neutral.100'),
    alignItems: 'center',
  },
  alignmentButtonActive: {
    backgroundColor: getDuolingoColor('accent.blue'),
  },
  alignmentButtonText: {
    fontSize: DuolingoDesign.typography.fontSize.sm,
    fontWeight: '500',
    color: getDuolingoColor('neutral.600'),
  },
  alignmentButtonTextActive: {
    color: '#FFFFFF',
  },
  countButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: getDuolingoColor('primary.500'),
    alignItems: 'center',
    justifyContent: 'center',
  },
  countButtonText: {
    fontSize: DuolingoDesign.typography.fontSize.xl,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  contentContainer: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: getDuolingoSpacing('md'),
    padding: getDuolingoSpacing('lg'),
    borderRadius: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  contentTitle: {
    fontSize: DuolingoDesign.typography.fontSize['2xl'],
    fontWeight: '700',
    color: getDuolingoColor('neutral.900'),
    marginBottom: getDuolingoSpacing('md'),
    textAlign: 'center',
  },
  contentText: {
    fontSize: DuolingoDesign.typography.fontSize.base,
    color: getDuolingoColor('neutral.600'),
    lineHeight: DuolingoDesign.typography.lineHeight.normal,
    marginBottom: getDuolingoSpacing('md'),
  },
  featureList: {
    marginBottom: getDuolingoSpacing('lg'),
  },
  featureTitle: {
    fontSize: DuolingoDesign.typography.fontSize.lg,
    fontWeight: DuolingoDesign.typography.fontWeight.bold,
    color: getDuolingoColor('neutral.800'),
    marginBottom: getDuolingoSpacing('sm'),
  },
  featureItem: {
    fontSize: DuolingoDesign.typography.fontSize.sm,
    color: getDuolingoColor('neutral.600'),
    marginBottom: getDuolingoSpacing('xs'),
    paddingLeft: getDuolingoSpacing('sm'),
  },
  deviceList: {
    marginBottom: getDuolingoSpacing('lg'),
  },
  deviceItem: {
    fontSize: DuolingoDesign.typography.fontSize.sm,
    color: getDuolingoColor('neutral.600'),
    marginBottom: getDuolingoSpacing('xs'),
    paddingLeft: getDuolingoSpacing('sm'),
  },
  spacer: {
    height: getDuolingoSpacing('lg'),
  },
});

export default HeaderDemo;
