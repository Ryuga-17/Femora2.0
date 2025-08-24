import React from 'react';
import { View, TouchableOpacity, Text, Dimensions, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../config/colors';
import { SafeArea, AndroidSpacing } from '../config/designSystem';

const { width: screenWidth } = Dimensions.get('window');
const isSmallDevice = screenWidth < 375;
const isMediumDevice = screenWidth >= 375 && screenWidth < 414;

interface BottomBarProps {
  onScanPress?: () => void;
  onHomePress?: () => void;
  onProfilePress?: () => void;
  activeTab?: 'scan' | 'home' | 'profile';
}

const BottomBar: React.FC<BottomBarProps> = ({
  onScanPress,
  onHomePress,
  onProfilePress,
  activeTab = 'home',
}) => {
  const iconSize = isSmallDevice ? 26 : 30;
  const activeColor = '#ffffff';
  const inactiveColor = 'rgba(255, 255, 255, 0.7)';

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: Colors.accent[600],
        paddingHorizontal: isSmallDevice ? 20 : isMediumDevice ? 24 : 28,
        paddingTop: isSmallDevice ? 4 : 8,
        paddingBottom: Platform.OS === 'android' 
          ? 20 + AndroidSpacing.navigationBarPadding 
          : 20,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        shadowColor: Colors.shadow.dark,
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: Platform.OS === 'android' ? 12 : 8,
        // Android-specific positioning
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
      }}>
      
      {/* Scan Button */}
      <TouchableOpacity
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          paddingVertical: 8,
          paddingHorizontal: 14,
          minWidth: 70,
          borderRadius: 18,
          backgroundColor: activeTab === 'scan' ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
        }}
        onPress={onScanPress}
        activeOpacity={0.7}>
        <Ionicons 
          name="add-circle" 
          size={iconSize} 
          color={activeTab === 'scan' ? activeColor : inactiveColor} 
        />
        <Text style={{
          color: activeTab === 'scan' ? activeColor : inactiveColor,
          fontSize: 13,
          fontWeight: '600',
          marginTop: 6,
          textAlign: 'center',
        }}>
          Scan
        </Text>
      </TouchableOpacity>

      {/* Home Button */}
      <TouchableOpacity
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          paddingVertical: 8,
          paddingHorizontal: 14,
          minWidth: 70,
          borderRadius: 18,
          backgroundColor: activeTab === 'home' ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
        }}
        onPress={onHomePress}
        activeOpacity={0.7}>
        <Ionicons 
          name="home" 
          size={iconSize} 
          color={activeTab === 'home' ? activeColor : inactiveColor} 
        />
        <Text style={{
          color: activeTab === 'home' ? activeColor : inactiveColor,
          fontSize: 13,
          fontWeight: '600',
          marginTop: 6,
          textAlign: 'center',
        }}>
          Home
        </Text>
      </TouchableOpacity>

      {/* Profile Button */}
      <TouchableOpacity
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          paddingVertical: 8,
          paddingHorizontal: 14,
          minWidth: 70,
          borderRadius: 18,
          backgroundColor: activeTab === 'profile' ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
        }}
        onPress={onProfilePress}
        activeOpacity={0.7}>
        <Ionicons 
          name="person" 
          size={iconSize} 
          color={activeTab === 'profile' ? activeColor : inactiveColor} 
        />
        <Text style={{
          color: activeTab === 'profile' ? activeColor : inactiveColor,
          fontSize: 13,
          fontWeight: '600',
          marginTop: 6,
          textAlign: 'center',
        }}>
          Profile
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default BottomBar;
