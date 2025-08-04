import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
  ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store';
import { setOnlineCount } from '@/store/slices/liveDatingSlice';
import LiveDatingMode from '@/components/LiveDatingMode';
import SwipeDatingMode from '@/components/SwipeDatingMode';

const { width } = Dimensions.get('window');

const HomeScreen: React.FC = () => {
  const [selectedMode, setSelectedMode] = useState<'live' | 'swipe'>('live');
  const { user } = useSelector((state: RootState) => state.auth);
  const { onlineCount } = useSelector((state: RootState) => state.liveDating);
  const dispatch = useDispatch();

  useEffect(() => {
    // Simulate online user count updates
    const interval = setInterval(() => {
      const randomCount = Math.floor(Math.random() * 500) + 100;
      dispatch(setOnlineCount(randomCount));
    }, 5000);

    return () => clearInterval(interval);
  }, [dispatch]);

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#FF6B6B', '#FF8E8E']}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.greeting}>Hello, {user?.name?.split(' ')[0]}! 👋</Text>
            <Text style={styles.subtitle}>Ready to meet someone special?</Text>
          </View>
          <View style={styles.onlineIndicator}>
            <View style={styles.onlineDot} />
            <Text style={styles.onlineText}>{onlineCount} online</Text>
          </View>
        </View>
      </LinearGradient>

      <View style={styles.modeSelector}>
        <TouchableOpacity
          style={[
            styles.modeButton,
            selectedMode === 'live' && styles.modeButtonActive
          ]}
          onPress={() => setSelectedMode('live')}
        >
          <Icon
            name="radio-outline"
            size={24}
            color={selectedMode === 'live' ? '#FFFFFF' : '#FF6B6B'}
          />
          <Text
            style={[
              styles.modeButtonText,
              selectedMode === 'live' && styles.modeButtonTextActive
            ]}
          >
            Live Dating
          </Text>
          <Text
            style={[
              styles.modeDescription,
              selectedMode === 'live' && styles.modeDescriptionActive
            ]}
          >
            Real-time connections
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.modeButton,
            selectedMode === 'swipe' && styles.modeButtonActive
          ]}
          onPress={() => setSelectedMode('swipe')}
        >
          <Icon
            name="heart-outline"
            size={24}
            color={selectedMode === 'swipe' ? '#FFFFFF' : '#FF6B6B'}
          />
          <Text
            style={[
              styles.modeButtonText,
              selectedMode === 'swipe' && styles.modeButtonTextActive
            ]}
          >
            Swipe Dating
          </Text>
          <Text
            style={[
              styles.modeDescription,
              selectedMode === 'swipe' && styles.modeDescriptionActive
            ]}
          >
            Discover & match
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {selectedMode === 'live' ? <LiveDatingMode /> : <SwipeDatingMode />}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  onlineIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  onlineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#4CAF50',
    marginRight: 6,
  },
  onlineText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  modeSelector: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 20,
    gap: 15,
  },
  modeButton: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingVertical: 20,
    paddingHorizontal: 15,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FF6B6B',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  modeButtonActive: {
    backgroundColor: '#FF6B6B',
    borderColor: '#FF6B6B',
  },
  modeButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF6B6B',
    marginTop: 8,
    marginBottom: 4,
  },
  modeButtonTextActive: {
    color: '#FFFFFF',
  },
  modeDescription: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
  },
  modeDescriptionActive: {
    color: 'rgba(255, 255, 255, 0.8)',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
});

export default HomeScreen;