import React from 'react';
import { View, TouchableOpacity, Image, Dimensions } from 'react-native';
import { Colors } from '../config/colors';
import { Text } from './ui';

const { width: screenWidth } = Dimensions.get('window');
const isSmallDevice = screenWidth < 375;
const isMediumDevice = screenWidth >= 375 && screenWidth < 414;

interface NavbarProps {
  title: string;
  onBack?: () => void;
  rightAction?: {
    label: string;
    onPress: () => void;
    style?: 'primary' | 'secondary' | 'danger' | 'destructive';
    icon?: string; // Add icon support
  };
  showLogo?: boolean;
  userAvatar?: string; // User's custom avatar
  userName?: string; // User's display name
  onChatPress?: () => void; // Chatbot press handler
}

const Navbar: React.FC<NavbarProps> = ({ title, onBack, rightAction, showLogo = false, userAvatar, userName, onChatPress }) => {
  return (
    <View
      style={{
        backgroundColor: Colors.accent[600],
        width: '100%',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        shadowColor: Colors.shadow.dark,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 10,
        elevation: 12,
      }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: isSmallDevice ? 16 : isMediumDevice ? 20 : 24,
          paddingVertical: isSmallDevice ? 10 : 12, // Reduced vertical padding
          paddingTop: isSmallDevice ? 45 : 50, // Reduced top padding for status bar area
        }}>
        {/* Left: Back Button or Logo + User Info */}
        <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
          {onBack ? (
            <TouchableOpacity
              style={{
                height: isSmallDevice ? 36 : 40,
                width: isSmallDevice ? 36 : 40,
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 20,
                backgroundColor: 'rgba(0,0,0,0.06)',
              }}
              onPress={onBack}>
              <Text
                variant="h4"
                color="primary"
                weight="bold">
                ←
              </Text>
            </TouchableOpacity>
          ) : showLogo ? (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: isSmallDevice ? 12 : 16,
                flex: 1,
              }}>
              {/* User Info Section */}
              {userName && (
                <View style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginLeft: 0,
                  gap: 8,
                }}>
                  {userAvatar ? (
                    <Image
                      source={{ uri: userAvatar }}
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 14,
                        borderWidth: 2,
                        borderColor: 'rgba(255,255,255,0.3)',
                      }}
                    />
                  ) : (
                    <View style={{
                      width: 28,
                      height: 28,
                      borderRadius: 14,
                      backgroundColor: 'rgba(255,255,255,0.2)',
                      justifyContent: 'center',
                      alignItems: 'center',
                      borderWidth: 2,
                      borderColor: 'rgba(255,255,255,0.3)',
                    }}>
                      <Text
                        variant="h4"
                        color="primary"
                        weight="bold">
                        {userName.charAt(0).toUpperCase()}
                      </Text>
                    </View>
                  )}
                  <Text
                    variant="body"
                    color="primary"
                    weight="medium"
                    style={{ fontSize: 14 }}>
                    {userName}
                  </Text>
                </View>
              )}
            </View>
          ) : (
            <View style={{ width: isSmallDevice ? 36 : 40 }} />
          )}
        </View>

        {/* Center: Title */}
        <Text
          variant="h4"
          color="primary"
          weight="bold"
          align="center"
          style={{
            flex: 1,
            marginHorizontal: 8,
          }}>
          {title}
        </Text>

        {/* Right: Chat Icon + Action Button */}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          {/* Chat Icon */}
          {onChatPress && (
            <TouchableOpacity
              style={{
                width: isSmallDevice ? 36 : 40,
                height: isSmallDevice ? 36 : 40,
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 20,
                backgroundColor: 'rgba(255,255,255,0.15)',
              }}
              onPress={onChatPress}>
              <Image
                source={require('../assets/moraHi.png')}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                }}
              />
            </TouchableOpacity>
          )}
          
          {/* Action Button */}
          {rightAction ? (
            <TouchableOpacity
              style={{
                paddingHorizontal: isSmallDevice ? 12 : 16,
                paddingVertical: isSmallDevice ? 8 : 12,
                borderRadius: 20,
                backgroundColor:
                  rightAction.style === 'danger'
                    ? 'rgba(255, 59, 48, 0.25)'
                    : rightAction.style === 'secondary'
                    ? 'rgba(0,0,0,0.06)'
                    : 'rgba(0,0,0,0.06)',
              }}
              onPress={rightAction.onPress}>
              {rightAction.icon ? (
                <Text
                  variant="h4"
                  color="primary"
                  weight="bold">
                  {rightAction.icon}
                </Text>
              ) : (
                <Text
                  variant="body"
                  color="primary"
                  weight="medium">
                  {rightAction.label}
                </Text>
              )}
            </TouchableOpacity>
          ) : (
            <View style={{ width: isSmallDevice ? 36 : 40 }} />
          )}
        </View>
      </View>
    </View>
  );
};

export default Navbar;
