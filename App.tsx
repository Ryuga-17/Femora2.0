import './global.css';
import React, { useEffect, useState } from 'react';
import { Platform, StatusBar } from 'react-native';
import * as NavigationBar from 'expo-navigation-bar';
import HomePage from './components/HomePage';
import AskMora from './components/AskMora';
import Questionnaire from './components/Questionnaire';
import ViewHistory from './components/ViewHistory';
import UserProfile from './components/UserProfile';
import Onboarding from './components/Onboarding';
import BreastScan from './components/BreastScan';
import ScanReport from './components/ScanReport';
import Login from './components/Login';
import LoadingPage from './components/LoadingPage';
import { AuthProvider, useAuth } from './contexts/AuthContext';

function AppContent() {
  const [currentScreen, setCurrentScreen] = useState<
    'home' | 'askMora' | 'questionnaire' | 'viewHistory' | 'userProfile' | 'onboarding' | 'breastScan' | 'scanReport'
  >('home');
  const [scanId, setScanId] = useState<string>('');
  const [showLoading, setShowLoading] = useState(true);
  const [needsOnboarding, setNeedsOnboarding] = useState(false);
  const { user, loading } = useAuth();

  // Check if user needs onboarding
  useEffect(() => {
    const checkOnboardingStatus = async () => {
      if (user && !loading) {
        try {
          // Check if user has completed onboarding by looking for profile data
          const { doc, getDoc } = await import('firebase/firestore');
          const { db } = await import('./config/firebase');
          
          const userDoc = await getDoc(doc(db, 'users', user.uid));
          if (userDoc.exists()) {
            const userData = userDoc.data();
            // If user has no profile data or onboarding is not complete, show onboarding
            if (!userData?.profile?.name || !userData?.onboarding?.completed) {
              setNeedsOnboarding(true);
              setCurrentScreen('onboarding');
            } else {
              setNeedsOnboarding(false);
              setCurrentScreen('home');
            }
          } else {
            // New user, needs onboarding
            setNeedsOnboarding(true);
            setCurrentScreen('onboarding');
          }
        } catch (error) {
          console.error('Error checking onboarding status:', error);
          // If there's an error, assume user needs onboarding
          setNeedsOnboarding(true);
          setCurrentScreen('onboarding');
        }
      }
    };

    checkOnboardingStatus();
  }, [user, loading]);

  useEffect(() => {
    if (Platform.OS === 'android') {
      // Set Android navigation bar color to match app theme
      NavigationBar.setBackgroundColorAsync('#f471b5').catch(() => {});
      NavigationBar.setButtonStyleAsync('light').catch(() => {});
      
      // Enable edge-to-edge display for modern Android devices
      NavigationBar.setPositionAsync('absolute').catch(() => {});
      NavigationBar.setVisibilityAsync('visible').catch(() => {});
      
      // Set status bar style for Android
      StatusBar.setBarStyle('light-content');
      StatusBar.setBackgroundColor('#f471b5');
      StatusBar.setTranslucent(true);
    }
  }, []);

  // Add delay to loading screen to make it visible longer
  useEffect(() => {
    if (!loading) {
      // Add extra delay after authentication is complete
      const timer = setTimeout(() => {
        setShowLoading(false);
      }, 2000); // Show loading for 2 seconds after auth is complete
      
      return () => clearTimeout(timer);
    }
  }, [loading]);

  const handleNavigateToAskMora = () => {
    setCurrentScreen('askMora');
  };

  const handleNavigateToHome = () => {
    setCurrentScreen('home');
  };

  const handleNavigateToHistory = () => {
    setCurrentScreen('viewHistory');
  };

  const handleStartScan = () => {
    setCurrentScreen('questionnaire');
  };

  const handleStartBreastScan = () => {
    setCurrentScreen('breastScan');
  };

  const handleLogout = () => {
    console.log('🔄 [App] Logout requested, resetting to home screen');
    // Reset to home screen - the AuthContext will handle showing login
    setCurrentScreen('home');
    // Clear any scan data
    setScanId('');
  };



  const handleNavigateToUserProfile = () => {
    setCurrentScreen('userProfile');
  };

  const handleNavigateToReport = (id: string) => {
    setScanId(id);
    setCurrentScreen('scanReport');
  };

  // Show loading screen while checking authentication or during the delay
  if (loading || showLoading) {
    return <LoadingPage message="Loading..." />;
  }

  // Show login screen if user is not authenticated
  if (!user) {
    return <Login />;
  }

  // Show main app if user is authenticated
  return (
    <>
      {currentScreen === 'onboarding' && (
        <Onboarding 
          onComplete={() => {
            setNeedsOnboarding(false);
            setCurrentScreen('home');
          }} 
          onBackToHome={() => {
            setNeedsOnboarding(false);
            setCurrentScreen('home');
          }} 
        />
      )}
      
      {!needsOnboarding && (
        <>
          {currentScreen === 'home' && (
            <HomePage
              onNavigateToAskMora={handleNavigateToAskMora}
              onNavigateToHistory={handleNavigateToHistory}
              onStartScan={handleStartScan}
              onStartBreastScan={handleStartBreastScan}
              onLogout={handleLogout}
              onNavigateToUserProfile={handleNavigateToUserProfile}
            />
          )}
          {currentScreen === 'askMora' && (
            <AskMora onNavigateToHome={handleNavigateToHome} onNavigateToUserProfile={handleNavigateToUserProfile} />
          )}
          {currentScreen === 'questionnaire' && (
            <Questionnaire onNavigateToHome={handleNavigateToHome} onNavigateToUserProfile={handleNavigateToUserProfile} />
          )}
          {currentScreen === 'viewHistory' && (
            <ViewHistory onNavigateToHome={handleNavigateToHome} onNavigateToUserProfile={handleNavigateToUserProfile} />
          )}
          {currentScreen === 'userProfile' && <UserProfile onNavigateToHome={handleNavigateToHome} />}
          {currentScreen === 'breastScan' && (
            <BreastScan 
              onNavigateToHome={handleNavigateToHome} 
              onNavigateToReport={handleNavigateToReport} 
            />
          )}
          {currentScreen === 'scanReport' && (
            <ScanReport 
              scanId={scanId} 
              onNavigateToHome={handleNavigateToHome} 
              onNavigateToUserProfile={handleNavigateToUserProfile}
            />
          )}
        </>
      )}
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
