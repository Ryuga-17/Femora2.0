import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useAuth } from '../contexts/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const { signIn, signUp, signInWithGoogle } = useAuth();

  const handleAuth = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      if (isSignUp) {
        await signUp(email, password);
        Alert.alert('Success', 'Account created successfully!');
      } else {
        await signIn(email, password);
      }
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    try {
      await signInWithGoogle();
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Google sign-in failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}>
        <View style={{ flex: 1, justifyContent: 'center', paddingHorizontal: 24 }}>
          {/* Header */}
          <View style={{ marginBottom: 32, alignItems: 'center' }}>
            <Text 
              style={{ 
                fontSize: 28, 
                fontWeight: 'bold', 
                color: '#f471b5', 
                textAlign: 'center',
                marginBottom: 8 
              }}>
              {isSignUp ? 'Create Account' : 'Welcome Back'}
            </Text>
            <Text 
              style={{ 
                fontSize: 16, 
                color: '#6b7280', 
                textAlign: 'center' 
              }}>
              {isSignUp
                ? 'Sign up to start your breast health journey'
                : 'Sign in to continue your breast health journey'}
            </Text>
          </View>

          {/* Form */}
          <View style={{ gap: 16 }}>
            <View>
              <Text style={{ marginBottom: 8, fontWeight: '500', color: '#374151', fontSize: 16 }}>Email</Text>
              <TextInput
                style={{
                  borderRadius: 16,
                  borderWidth: 1,
                  borderColor: '#d1d5db',
                  backgroundColor: '#fff',
                  paddingHorizontal: 16,
                  paddingVertical: 12,
                  fontSize: 16
                }}
                placeholder="Enter your email"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>

            <View>
              <Text style={{ marginBottom: 8, fontWeight: '500', color: '#374151', fontSize: 16 }}>Password</Text>
              <TextInput
                style={{
                  borderRadius: 16,
                  borderWidth: 1,
                  borderColor: '#d1d5db',
                  backgroundColor: '#fff',
                  paddingHorizontal: 16,
                  paddingVertical: 12,
                  fontSize: 16
                }}
                placeholder="Enter your password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>

            <TouchableOpacity
              style={{
                marginTop: 24,
                borderRadius: 16,
                paddingVertical: 16,
                backgroundColor: '#FFB0D9',
                shadowColor: '#FFB0D9',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 8,
                elevation: 8,
                opacity: loading ? 0.5 : 1
              }}
              onPress={handleAuth}
              disabled={loading}>
              <Text style={{ textAlign: 'center', fontSize: 18, fontWeight: '600', color: '#fff' }}>
                {loading ? 'Loading...' : isSignUp ? 'Sign Up' : 'Sign In'}
              </Text>
            </TouchableOpacity>

            {/* Google Sign-In */}
            <TouchableOpacity
              style={{
                marginTop: 12,
                borderRadius: 16,
                paddingVertical: 16,
                borderWidth: 1,
                borderColor: '#d1d5db',
                backgroundColor: '#fff',
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 4,
                elevation: 4,
                opacity: loading ? 0.5 : 1
              }}
              onPress={handleGoogleSignIn}
              disabled={loading}>
              <Text style={{ textAlign: 'center', fontSize: 18, fontWeight: '600', color: '#000' }}>
                Continue with Google
              </Text>
            </TouchableOpacity>
          </View>

          {/* Toggle Sign In/Sign Up */}
          <View style={{ marginTop: 24, alignItems: 'center' }}>
            <TouchableOpacity onPress={() => setIsSignUp(!isSignUp)}>
              <Text style={{ fontWeight: '500', color: '#f471b5' }}>
                {isSignUp ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default Login;
