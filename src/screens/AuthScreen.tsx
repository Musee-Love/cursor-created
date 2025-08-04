import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import { useDispatch } from 'react-redux';
import { loginSuccess, setLoading } from '@/store/slices/authSlice';
import { User } from '@/types';

const AuthScreen: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [showOtp, setShowOtp] = useState(false);
  const [useEmail, setUseEmail] = useState(true);
  const dispatch = useDispatch();

  const handleGoogleAuth = async () => {
    try {
      dispatch(setLoading(true));
      // TODO: Implement Google Sign-In
      // For demo purposes, creating mock user
      const mockUser: User = {
        id: 'google_user_1',
        name: 'John Doe',
        age: 28,
        bio: 'Love hiking and coffee',
        photos: ['https://via.placeholder.com/300'],
        interests: ['Travel', 'Photography', 'Coffee'],
        gender: 'male',
        isOnline: true,
      };
      
      dispatch(loginSuccess({ user: mockUser, token: 'mock_token_google' }));
    } catch (error) {
      Alert.alert('Error', 'Failed to sign in with Google');
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleAppleAuth = async () => {
    try {
      dispatch(setLoading(true));
      // TODO: Implement Apple Sign-In
      // For demo purposes, creating mock user
      const mockUser: User = {
        id: 'apple_user_1',
        name: 'Jane Smith',
        age: 26,
        bio: 'Art enthusiast and foodie',
        photos: ['https://via.placeholder.com/300'],
        interests: ['Art', 'Cooking', 'Music'],
        gender: 'female',
        isOnline: true,
      };
      
      dispatch(loginSuccess({ user: mockUser, token: 'mock_token_apple' }));
    } catch (error) {
      Alert.alert('Error', 'Failed to sign in with Apple');
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleSendOtp = async () => {
    if (useEmail && !email) {
      Alert.alert('Error', 'Please enter your email');
      return;
    }
    if (!useEmail && !phone) {
      Alert.alert('Error', 'Please enter your phone number');
      return;
    }

    try {
      dispatch(setLoading(true));
      // TODO: Implement OTP sending logic
      setShowOtp(true);
      Alert.alert('OTP Sent', `Verification code sent to ${useEmail ? email : phone}`);
    } catch (error) {
      Alert.alert('Error', 'Failed to send OTP');
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleVerifyOtp = async () => {
    if (!otp || otp.length !== 6) {
      Alert.alert('Error', 'Please enter a valid 6-digit OTP');
      return;
    }

    try {
      dispatch(setLoading(true));
      // TODO: Implement OTP verification
      const mockUser: User = {
        id: 'email_user_1',
        name: 'Alex Johnson',
        age: 25,
        bio: 'Sports lover and tech enthusiast',
        photos: ['https://via.placeholder.com/300'],
        interests: ['Sports', 'Technology', 'Gaming'],
        gender: 'other',
        isOnline: true,
      };
      
      dispatch(loginSuccess({ user: mockUser, token: 'mock_token_email' }));
    } catch (error) {
      Alert.alert('Error', 'Invalid OTP');
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <LinearGradient
      colors={['#FF6B6B', '#FF8E8E', '#FFB3B3']}
      style={styles.container}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.header}>
            <Text style={styles.title}>
              {isLogin ? 'Welcome Back!' : 'Join LoveConnect'}
            </Text>
            <Text style={styles.subtitle}>
              {isLogin ? 'Sign in to continue' : 'Create your account'}
            </Text>
          </View>

          <View style={styles.authContainer}>
            {/* Social Login Buttons */}
            <TouchableOpacity style={styles.socialButton} onPress={handleGoogleAuth}>
              <Icon name="logo-google" size={24} color="#DB4437" />
              <Text style={styles.socialButtonText}>Continue with Google</Text>
            </TouchableOpacity>

            {Platform.OS === 'ios' && (
              <TouchableOpacity style={styles.socialButton} onPress={handleAppleAuth}>
                <Icon name="logo-apple" size={24} color="#000000" />
                <Text style={styles.socialButtonText}>Continue with Apple</Text>
              </TouchableOpacity>
            )}

            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>or</Text>
              <View style={styles.dividerLine} />
            </View>

            {/* Email/Phone Toggle */}
            <View style={styles.toggleContainer}>
              <TouchableOpacity
                style={[styles.toggleButton, useEmail && styles.toggleButtonActive]}
                onPress={() => setUseEmail(true)}
              >
                <Text style={[styles.toggleText, useEmail && styles.toggleTextActive]}>
                  Email
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.toggleButton, !useEmail && styles.toggleButtonActive]}
                onPress={() => setUseEmail(false)}
              >
                <Text style={[styles.toggleText, !useEmail && styles.toggleTextActive]}>
                  Phone
                </Text>
              </TouchableOpacity>
            </View>

            {/* Input Fields */}
            {!showOtp ? (
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  placeholder={useEmail ? 'Enter your email' : 'Enter your phone number'}
                  placeholderTextColor="#999"
                  value={useEmail ? email : phone}
                  onChangeText={useEmail ? setEmail : setPhone}
                  keyboardType={useEmail ? 'email-address' : 'phone-pad'}
                  autoCapitalize="none"
                />
                <TouchableOpacity style={styles.primaryButton} onPress={handleSendOtp}>
                  <Text style={styles.primaryButtonText}>Send OTP</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  placeholder="Enter 6-digit OTP"
                  placeholderTextColor="#999"
                  value={otp}
                  onChangeText={setOtp}
                  keyboardType="number-pad"
                  maxLength={6}
                />
                <TouchableOpacity style={styles.primaryButton} onPress={handleVerifyOtp}>
                  <Text style={styles.primaryButtonText}>Verify & Continue</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.secondaryButton}
                  onPress={() => setShowOtp(false)}
                >
                  <Text style={styles.secondaryButtonText}>Change Email/Phone</Text>
                </TouchableOpacity>
              </View>
            )}

            {/* Login/Signup Toggle */}
            <View style={styles.footer}>
              <Text style={styles.footerText}>
                {isLogin ? "Don't have an account? " : "Already have an account? "}
              </Text>
              <TouchableOpacity onPress={() => setIsLogin(!isLogin)}>
                <Text style={styles.linkText}>
                  {isLogin ? 'Sign Up' : 'Sign In'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 30,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  authContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F8F9FA',
    paddingVertical: 15,
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#E9ECEF',
  },
  socialButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginLeft: 10,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 25,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E9ECEF',
  },
  dividerText: {
    marginHorizontal: 15,
    color: '#6C757D',
    fontSize: 14,
  },
  toggleContainer: {
    flexDirection: 'row',
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    marginBottom: 20,
    padding: 4,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
  toggleButtonActive: {
    backgroundColor: '#FF6B6B',
  },
  toggleText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6C757D',
  },
  toggleTextActive: {
    color: '#FFFFFF',
  },
  inputContainer: {
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#F8F9FA',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 12,
    fontSize: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#E9ECEF',
  },
  primaryButton: {
    backgroundColor: '#FF6B6B',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  secondaryButton: {
    paddingVertical: 10,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#FF6B6B',
    fontSize: 14,
    fontWeight: '600',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  footerText: {
    color: '#6C757D',
    fontSize: 14,
  },
  linkText: {
    color: '#FF6B6B',
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default AuthScreen;