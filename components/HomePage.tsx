import React, { useEffect, useState } from 'react';
import { View, Text, StatusBar, Alert, Platform, ScrollView, Image, TouchableOpacity, Modal } from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../config/firebase';
import { Colors } from '../config/colors';
import { ResponsiveSpacing, BorderRadius, isSmallDevice, isMediumDevice } from '../config/designSystem';
import { Container, Grid, GridItem, Button, Text as UIText } from './ui';
import Navbar from './Navbar';
import BottomBar from './BottomBar';
import AndroidNavigationBar from './AndroidNavigationBar';
import GamifiedProgressCard from './GamifiedProgressCard';
import StreakCounter from './StreakCounter';
import { DuolingoDesign, getDuolingoColor, getDuolingoSpacing } from '../config/duolingoDesignSystem';

interface UserStats {
  scanProgress: number;
  currentStreak: number;
  longestStreak: number;
  todayCompleted: boolean;
  breastScanProgress: number;
  historyProgress: number;
}

interface HomePageProps {
  onStartScan?: () => void;
  onStartBreastScan?: () => void;
  onNavigateToAskMora?: () => void;
  onNavigateToHistory?: () => void;
  onLogout?: () => void;
  onNavigateToUserProfile?: () => void;
}

const HomePage: React.FC<HomePageProps> = ({
  onStartScan,
  onStartBreastScan,
  onNavigateToAskMora,
  onNavigateToHistory,
  onLogout,
  onNavigateToUserProfile,
}) => {
  const { user, logout } = useAuth();
  const [displayName, setDisplayName] = useState<string>('');
  const [userAvatar, setUserAvatar] = useState<string>('');
  const [userStats, setUserStats] = useState<UserStats>({
    scanProgress: 0,
    currentStreak: 0,
    longestStreak: 0,
    todayCompleted: false,
    breastScanProgress: 0,
    historyProgress: 0,
  });
  const [showChat, setShowChat] = useState(false);
  
  // Mock data for gamification (replace with real data from your backend)
  // const [userStats, setUserStats] = useState({
  //   currentStreak: 7,
  //   longestStreak: 15,
  //   todayCompleted: false,
  //   totalXP: 450,
  //   level: 4,
  //   scanProgress: 75,
  //   breastScanProgress: 60,
  //   historyProgress: 90,
  // });

  useEffect(() => {
    let mounted = true;
    const fetchProfile = async () => {
      try {
        if (!user) return;
        const snap = await getDoc(doc(db, 'users', user.uid));
        const name = snap.data()?.profile?.name as string | undefined;
        if (mounted) setDisplayName(name ?? '');
      } catch {}
    };
    fetchProfile();
    return () => {
      mounted = false;
    };
  }, [user]);

  return (
    <View style={{ flex: 1, backgroundColor: Colors.background.primary }}>
      <StatusBar 
        barStyle="light-content" 
        backgroundColor="transparent"
        translucent={true}
      />

      <Navbar
        title=" "
        showLogo={true}
        userName={displayName || user?.email?.split('@')[0] || 'User'}
        userAvatar={userAvatar}
        onChatPress={() => setShowChat(true)}
        rightAction={{
          label: 'Notifications',
          onPress: () => {
            // TODO: Implement notifications functionality
            Alert.alert('Notifications', 'Notifications feature coming soon!');
          },
          style: 'secondary',
          icon: '🔔', // Bell notification icon like in the reference image
        }}
      />

      <ScrollView 
        showsVerticalScrollIndicator={false}
        style={{ marginTop: 100 }} // Increased margin to prevent overlap with header
        contentContainerStyle={{
          paddingBottom: Platform.OS === 'android' ? 140 : 120,
          paddingTop: 20, // Add top padding for better spacing
          paddingHorizontal: 20, // Add horizontal padding
        }}
      >
        {/* Welcome Section with Daily Score Card */}
        <View style={{
          marginBottom: 24,
        }}>
          {/* Daily Score Card */}
          <View style={{
            backgroundColor: '#FFD700', // Bright yellow like reference
            borderRadius: 16,
            padding: 20,
            marginBottom: 16,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.1,
            shadowRadius: 8,
            elevation: 4,
          }}>
            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
              <View style={{ flex: 1 }}>
                <Text style={{
                  fontSize: 18,
                  fontWeight: '700',
                  color: '#1F2937',
                  marginBottom: 8,
                }}>
                  Daily Score
                </Text>
                <Text style={{
                  fontSize: 16,
                  color: '#374151',
                  fontWeight: '500',
                }}>
                  {userStats.scanProgress >= 100 ? '7/7' : '4/7'} tasks completed
                </Text>
              </View>
              
              {/* Progress Circle */}
              <View style={{
                width: 60,
                height: 60,
                borderRadius: 30,
                borderWidth: 6,
                borderColor: '#1F2937',
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: 'transparent',
              }}>
                <Text style={{
                  fontSize: 14,
                  fontWeight: '700',
                  color: '#1F2937',
                }}>
                  {Math.round(userStats.scanProgress)}%
                </Text>
              </View>
            </View>
          </View>

          {/* Welcome Message with Profile Actions */}
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 20,
          }}>
            <Image
              source={require('../assets/moraHi.png')}
              style={{
                width: 50,
                height: 50,
                borderRadius: 25,
                marginRight: 16,
              }}
            />
            <View style={{ flex: 1 }}>
              <Text style={{
                fontSize: 20,
                fontWeight: '700',
                color: '#1F2937',
                marginBottom: 4,
              }}>
                Welcome back, {displayName || user?.email?.split('@')[0] || 'User'}!
              </Text>
              <Text style={{
                fontSize: 14,
                color: '#6B7280',
              }}>
                Ready for today's health check?
              </Text>
            </View>
          </View>
        </View>

        {/* Health Metrics Grid */}
        <View style={{
          marginBottom: 24,
        }}>
          <Text style={{
            fontSize: 18,
            fontWeight: '700',
            color: '#1F2937',
            marginBottom: 16,
          }}>
            Your Health Journey 📊
          </Text>
          
          <View style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
          }}>
            {/* Sleep Card */}
            <View style={{
              width: '48%',
              backgroundColor: '#F3F4F6',
              borderRadius: 16,
              padding: 16,
              marginBottom: 16,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.05,
              shadowRadius: 4,
              elevation: 2,
            }}>
              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginBottom: 12,
              }}>
                <View style={{
                  width: 32,
                  height: 32,
                  borderRadius: 16,
                  backgroundColor: '#3B82F6',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginRight: 8,
                }}>
                  <Text style={{ color: '#FFF', fontWeight: '700', fontSize: 12 }}>zz</Text>
                </View>
                <Text style={{
                  fontSize: 16,
                  fontWeight: '600',
                  color: '#1F2937',
                }}>
                  Sleep
                </Text>
              </View>
              <Text style={{
                fontSize: 20,
                fontWeight: '700',
                color: '#1F2937',
                marginBottom: 4,
              }}>
                7h 30m
              </Text>
              <Text style={{
                fontSize: 12,
                color: '#6B7280',
              }}>
                Good start, don't stop
              </Text>
            </View>

            {/* Sunlight Card */}
            <View style={{
              width: '48%',
              backgroundColor: '#F3F4F6',
              borderRadius: 16,
              padding: 16,
              marginBottom: 16,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.05,
              shadowRadius: 4,
              elevation: 2,
            }}>
              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginBottom: 12,
              }}>
                <View style={{
                  width: 32,
                  height: 32,
                  borderRadius: 16,
                  backgroundColor: '#F59E0B',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginRight: 8,
                }}>
                  <Text style={{ color: '#FFF', fontWeight: '700', fontSize: 16 }}>☀️</Text>
                </View>
                <Text style={{
                  fontSize: 16,
                  fontWeight: '600',
                  color: '#1F2937',
                }}>
                  Sunlight
                </Text>
              </View>
              <Text style={{
                fontSize: 20,
                fontWeight: '700',
                color: '#1F2937',
                marginBottom: 4,
              }}>
                3h
              </Text>
              <Text style={{
                fontSize: 12,
                color: '#6B7280',
              }}>
                You've done it!
              </Text>
            </View>

            {/* Fasting Card */}
            <View style={{
              width: '48%',
              backgroundColor: '#F3F4F6',
              borderRadius: 16,
              padding: 16,
              marginBottom: 16,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.05,
              shadowRadius: 4,
              elevation: 2,
            }}>
              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginBottom: 12,
              }}>
                <View style={{
                  width: 32,
                  height: 32,
                  borderRadius: 16,
                  backgroundColor: '#10B981',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginRight: 8,
                }}>
                  <Text style={{ color: '#FFF', fontWeight: '700', fontSize: 12 }}>🍽️</Text>
                </View>
                <Text style={{
                  fontSize: 16,
                  fontWeight: '600',
                  color: '#1F2937',
                }}>
                  Fasting
                </Text>
              </View>
              <Text style={{
                fontSize: 20,
                fontWeight: '700',
                color: '#1F2937',
                marginBottom: 4,
              }}>
                1h 23m
              </Text>
              <Text style={{
                fontSize: 12,
                color: '#6B7280',
              }}>
                Good start, don't stop
              </Text>
            </View>

            {/* Supplements Card */}
            <View style={{
              width: '48%',
              backgroundColor: '#F3F4F6',
              borderRadius: 16,
              padding: 16,
              marginBottom: 16,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.05,
              shadowRadius: 4,
              elevation: 2,
            }}>
              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginBottom: 12,
              }}>
                <View style={{
                  width: 32,
                  height: 32,
                  borderRadius: 16,
                  backgroundColor: '#8B5CF6',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginRight: 8,
                }}>
                  <Text style={{ color: '#FFF', fontWeight: '700', fontSize: 12 }}>💊</Text>
                </View>
                <Text style={{
                  fontSize: 16,
                  fontWeight: '600',
                  color: '#1F2937',
                }}>
                  Supplements
                </Text>
              </View>
              <Text style={{
                fontSize: 20,
                fontWeight: '700',
                color: '#1F2937',
                marginBottom: 4,
              }}>
                15 pcs.
              </Text>
              <Text style={{
                fontSize: 12,
                color: '#6B7280',
              }}>
                Good start, don't stop
              </Text>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={{
          marginBottom: 24,
        }}>
          <Text style={{
            fontSize: 18,
            fontWeight: '700',
            color: '#1F2937',
            marginBottom: 16,
          }}>
            Quick Actions ⚡
          </Text>
          
          <View style={{ gap: 12 }}>
            <TouchableOpacity
              onPress={onStartScan || (() => {})}
              style={{
                backgroundColor: '#F471B5',
                borderRadius: 16,
                padding: 20,
                flexDirection: 'row',
                alignItems: 'center',
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 4,
                elevation: 3,
              }}>
              <View style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                justifyContent: 'center',
                alignItems: 'center',
                marginRight: 16,
              }}>
                <Text style={{ fontSize: 20 }}>🔬</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{
                  fontSize: 16,
                  fontWeight: '600',
                  color: '#FFF',
                  marginBottom: 4,
                }}>
                  Start Today's Scan
                </Text>
                <Text style={{
                  fontSize: 14,
                  color: 'rgba(255, 255, 255, 0.8)',
                }}>
                  Complete your daily health check
                </Text>
              </View>
              <Text style={{ fontSize: 20, color: '#FFF' }}>→</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={onStartBreastScan || (() => {})}
              style={{
                backgroundColor: '#8B5CF6',
                borderRadius: 16,
                padding: 20,
                flexDirection: 'row',
                alignItems: 'center',
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 4,
                elevation: 3,
              }}>
              <View style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                justifyContent: 'center',
                alignItems: 'center',
                marginRight: 16,
              }}>
                <Text style={{ fontSize: 20 }}>🤖</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{
                  fontSize: 16,
                  fontWeight: '600',
                  color: '#FFF',
                  marginBottom: 4,
                }}>
                  AI Breast Scan
                </Text>
                <Text style={{
                  fontSize: 14,
                  color: 'rgba(255, 255, 255, 0.8)',
                }}>
                  Advanced scanning with AI assistance
                </Text>
              </View>
              <Text style={{ fontSize: 20, color: '#FFF' }}>→</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={onNavigateToAskMora || (() => {})}
              style={{
                backgroundColor: '#10B981',
                borderRadius: 16,
                padding: 20,
                flexDirection: 'row',
                alignItems: 'center',
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 4,
                elevation: 3,
              }}>
              <View style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                justifyContent: 'center',
                alignItems: 'center',
                marginRight: 16,
              }}>
                <Text style={{ fontSize: 20 }}>📚</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{
                  fontSize: 16,
                  fontWeight: '600',
                  color: '#FFF',
                  marginBottom: 4,
                }}>
                  Ask Mora
                </Text>
                <Text style={{
                  fontSize: 14,
                  color: 'rgba(255, 255, 255, 0.8)',
                }}>
                  Get health advice from your AI assistant
                </Text>
              </View>
              <Text style={{ fontSize: 20, color: '#FFF' }}>→</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Motivation Section */}
        <View style={{
          backgroundColor: '#FEF3C7',
          borderRadius: 16,
          padding: 20,
          marginBottom: 24,
          borderWidth: 2,
          borderColor: '#F59E0B',
        }}>
          <Text style={{
            fontSize: 18,
            fontWeight: '700',
            color: '#92400E',
            textAlign: 'center',
            marginBottom: 8,
          }}>
            💪 You're doing great!
          </Text>
          <Text style={{
            fontSize: 14,
            color: '#92400E',
            textAlign: 'center',
            lineHeight: 20,
          }}>
            Every health check brings you closer to better health awareness. Keep up the amazing work!
          </Text>
        </View>
      </ScrollView>

      {/* Chat Modal */}
      <Modal
        visible={showChat}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowChat(false)}>
        <View style={{ flex: 1, backgroundColor: '#F8FAFC' }}>
          {/* Chat Header */}
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingHorizontal: 20,
            paddingTop: 60,
            paddingBottom: 20,
            backgroundColor: Colors.accent[600],
          }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <Image
                source={require('../assets/moraHi.png')}
                style={{ width: 40, height: 40, borderRadius: 20 }}
              />
              <Text style={{
                fontSize: 18,
                fontWeight: '700',
                color: '#FFF',
              }}>
                Mora Assistant
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => setShowChat(false)}
              style={{
                width: 36,
                height: 36,
                borderRadius: 18,
                backgroundColor: 'rgba(255,255,255,0.2)',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <Text style={{ color: '#FFF', fontSize: 18 }}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* Chat Messages */}
          <ScrollView style={{ flex: 1, padding: 20 }}>
            <View style={{
              backgroundColor: '#E0E7FF',
              padding: 16,
              borderRadius: 20,
              borderBottomLeftRadius: 8,
              marginBottom: 16,
              alignSelf: 'flex-start',
              maxWidth: '80%',
            }}>
              <Text style={{
                fontSize: 16,
                color: '#3730A3',
                lineHeight: 22,
              }}>
                Hi! I'm Mora, your AI health assistant. How can I help you today? 🤖
              </Text>
            </View>
            
            <View style={{
              backgroundColor: '#F3F4F6',
              padding: 16,
              borderRadius: 20,
              borderBottomRightRadius: 8,
              marginBottom: 16,
              alignSelf: 'flex-end',
              maxWidth: '80%',
            }}>
              <Text style={{
                fontSize: 16,
                color: '#374151',
                lineHeight: 22,
              }}>
                I'd like to learn more about breast health awareness
              </Text>
            </View>
          </ScrollView>

          {/* Chat Input */}
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: 20,
            paddingVertical: 16,
            backgroundColor: '#FFF',
            borderTopWidth: 1,
            borderTopColor: '#E5E7EB',
          }}>
            <View style={{
              flex: 1,
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: '#F9FAFB',
              borderRadius: 24,
              paddingHorizontal: 16,
              paddingVertical: 12,
              marginRight: 12,
            }}>
              <Text style={{
                fontSize: 16,
                color: '#9CA3AF',
              }}>
                Type your message...
              </Text>
            </View>
            <TouchableOpacity
              style={{
                width: 44,
                height: 44,
                borderRadius: 22,
                backgroundColor: Colors.accent[600],
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <Text style={{ color: '#FFF', fontSize: 18 }}>→</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <BottomBar
        onScanPress={onStartScan}
        onHomePress={() => {}}
        onProfilePress={onNavigateToUserProfile}
        activeTab="home"
      />

      {/* Android-specific navigation bar */}
      <AndroidNavigationBar
        onScanPress={onStartScan}
        onHomePress={() => {}}
        onProfilePress={onNavigateToUserProfile}
        activeTab="home"
      />
    </View>
  );
};

export default HomePage;
