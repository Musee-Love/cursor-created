import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
} from 'react-native';
import Modal from 'react-native-modal';
import Icon from 'react-native-vector-icons/Ionicons';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store';
import {
  setActive,
  setPreferences,
  setSearching,
  setCurrentMatch,
} from '@/store/slices/liveDatingSlice';
import { addMatch } from '@/store/slices/matchesSlice';
import { addChat } from '@/store/slices/chatsSlice';
import { LiveDatingPreferences, User } from '@/types';
import UserMatchModal from './UserMatchModal';

const LiveDatingMode: React.FC = () => {
  const { isActive, isSearching, currentMatch, onlineCount } = useSelector(
    (state: RootState) => state.liveDating
  );
  const dispatch = useDispatch();

  const [showPreferences, setShowPreferences] = useState(false);
  const [showMatchModal, setShowMatchModal] = useState(false);
  const [preferences, setLocalPreferences] = useState<LiveDatingPreferences>({
    ageRange: [22, 35],
    gender: 'both',
    profession: '',
    company: '',
  });

  // Mock potential matches
  const mockUsers: User[] = [
    {
      id: 'user_1',
      name: 'Sarah Wilson',
      age: 28,
      bio: 'Love traveling and photography',
      photos: ['https://via.placeholder.com/300'],
      interests: ['Photography', 'Travel', 'Yoga'],
      profession: 'Designer',
      company: 'Tech Corp',
      gender: 'female',
      isOnline: true,
    },
    {
      id: 'user_2',
      name: 'Mike Johnson',
      age: 31,
      bio: 'Entrepreneur and fitness enthusiast',
      photos: ['https://via.placeholder.com/300'],
      interests: ['Fitness', 'Business', 'Cooking'],
      profession: 'Entrepreneur',
      company: 'StartupXYZ',
      gender: 'male',
      isOnline: true,
    },
  ];

  const handleEnterLivePool = () => {
    setShowPreferences(true);
  };

  const handleStartSearching = () => {
    dispatch(setPreferences(preferences));
    dispatch(setActive(true));
    dispatch(setSearching(true));
    setShowPreferences(false);

    // Simulate finding a match after 3 seconds
    setTimeout(() => {
      const randomUser = mockUsers[Math.floor(Math.random() * mockUsers.length)];
      dispatch(setCurrentMatch(randomUser));
      setShowMatchModal(true);
    }, 3000);
  };

  const handleContinueChat = () => {
    if (currentMatch) {
      // Create match and chat
      const newMatch = {
        id: `match_${currentMatch.id}`,
        user: currentMatch,
        matchedAt: new Date(),
        chatId: `chat_${currentMatch.id}`,
      };

      const newChat = {
        id: `chat_${currentMatch.id}`,
        participants: ['currentUserId', currentMatch.id],
        messages: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      dispatch(addMatch(newMatch));
      dispatch(addChat(newChat));
      dispatch(setCurrentMatch(null));
      setShowMatchModal(false);

      Alert.alert(
        'Match Created! 🎉',
        `You and ${currentMatch.name} are now connected. Start chatting!`
      );
    }
  };

  const handleSkip = () => {
    dispatch(setCurrentMatch(null));
    setShowMatchModal(false);
    dispatch(setSearching(true));

    // Find another match
    setTimeout(() => {
      const randomUser = mockUsers[Math.floor(Math.random() * mockUsers.length)];
      dispatch(setCurrentMatch(randomUser));
      setShowMatchModal(true);
    }, 2000);
  };

  const handleStopLiveDating = () => {
    dispatch(setActive(false));
    dispatch(setSearching(false));
    dispatch(setCurrentMatch(null));
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Live Dating Pool</Text>
        <Text style={styles.description}>
          Connect with {onlineCount} people online right now
        </Text>
      </View>

      {!isActive ? (
        <View style={styles.enterPoolContainer}>
          <View style={styles.statsContainer}>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>{onlineCount}</Text>
              <Text style={styles.statLabel}>Online Now</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>12</Text>
              <Text style={styles.statLabel}>Potential Matches</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.enterButton}
            onPress={handleEnterLivePool}
          >
            <Icon name="radio" size={24} color="#FFFFFF" />
            <Text style={styles.enterButtonText}>Enter Live Pool</Text>
          </TouchableOpacity>

          <View style={styles.features}>
            <View style={styles.feature}>
              <Icon name="flash" size={20} color="#FF6B6B" />
              <Text style={styles.featureText}>Instant matching</Text>
            </View>
            <View style={styles.feature}>
              <Icon name="heart" size={20} color="#FF6B6B" />
              <Text style={styles.featureText}>Real-time connections</Text>
            </View>
            <View style={styles.feature}>
              <Icon name="people" size={20} color="#FF6B6B" />
              <Text style={styles.featureText}>Active users only</Text>
            </View>
          </View>
        </View>
      ) : (
        <View style={styles.activeContainer}>
          {isSearching ? (
            <View style={styles.searchingContainer}>
              <View style={styles.searchingAnimation}>
                <Icon name="radio" size={60} color="#FF6B6B" />
                <Text style={styles.searchingText}>Finding your match...</Text>
                <Text style={styles.searchingSubtext}>
                  Looking for someone who shares your interests
                </Text>
              </View>
            </View>
          ) : (
            <View style={styles.connectedContainer}>
              <Text style={styles.connectedText}>You're in the live pool!</Text>
              <Text style={styles.connectedSubtext}>
                Waiting for the perfect match...
              </Text>
            </View>
          )}

          <TouchableOpacity
            style={styles.stopButton}
            onPress={handleStopLiveDating}
          >
            <Text style={styles.stopButtonText}>Leave Live Pool</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Preferences Modal */}
      <Modal
        isVisible={showPreferences}
        onBackdropPress={() => setShowPreferences(false)}
        style={styles.modal}
      >
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Set Your Preferences</Text>
            <TouchableOpacity onPress={() => setShowPreferences(false)}>
              <Icon name="close" size={24} color="#333" />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.preferencesForm}>
            <Text style={styles.sectionTitle}>Age Range</Text>
            <View style={styles.ageRangeContainer}>
              <Text style={styles.ageRangeText}>
                {preferences.ageRange[0]} - {preferences.ageRange[1]} years
              </Text>
            </View>

            <Text style={styles.sectionTitle}>Gender</Text>
            <View style={styles.genderContainer}>
              {['male', 'female', 'both'].map((gender) => (
                <TouchableOpacity
                  key={gender}
                  style={[
                    styles.genderButton,
                    preferences.gender === gender && styles.genderButtonActive,
                  ]}
                  onPress={() =>
                    setLocalPreferences({
                      ...preferences,
                      gender: gender as 'male' | 'female' | 'both',
                    })
                  }
                >
                  <Text
                    style={[
                      styles.genderButtonText,
                      preferences.gender === gender && styles.genderButtonTextActive,
                    ]}
                  >
                    {gender === 'both' ? 'All' : gender.charAt(0).toUpperCase() + gender.slice(1)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.sectionTitle}>Profession (Optional)</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., Engineer, Designer"
              value={preferences.profession}
              onChangeText={(text) =>
                setLocalPreferences({ ...preferences, profession: text })
              }
            />

            <Text style={styles.sectionTitle}>Company (Optional)</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., Google, Microsoft"
              value={preferences.company}
              onChangeText={(text) =>
                setLocalPreferences({ ...preferences, company: text })
              }
            />
          </ScrollView>

          <TouchableOpacity
            style={styles.startSearchButton}
            onPress={handleStartSearching}
          >
            <Text style={styles.startSearchButtonText}>Start Searching</Text>
          </TouchableOpacity>
        </View>
      </Modal>

      {/* Match Modal */}
      <UserMatchModal
        isVisible={showMatchModal}
        user={currentMatch}
        onContinueChat={handleContinueChat}
        onSkip={handleSkip}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  enterPoolContainer: {
    alignItems: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 30,
  },
  statBox: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    minWidth: 120,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FF6B6B',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  enterButton: {
    backgroundColor: '#FF6B6B',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 25,
    marginBottom: 30,
    shadowColor: '#FF6B6B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  enterButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  features: {
    width: '100%',
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  featureText: {
    fontSize: 16,
    color: '#333',
    marginLeft: 12,
    fontWeight: '500',
  },
  activeContainer: {
    alignItems: 'center',
  },
  searchingContainer: {
    alignItems: 'center',
    marginBottom: 50,
  },
  searchingAnimation: {
    alignItems: 'center',
    padding: 40,
  },
  searchingText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 20,
    marginBottom: 10,
  },
  searchingSubtext: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  connectedContainer: {
    alignItems: 'center',
    marginBottom: 50,
  },
  connectedText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 10,
  },
  connectedSubtext: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  stopButton: {
    backgroundColor: '#E57373',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 20,
  },
  stopButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  modal: {
    margin: 0,
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 20,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E9ECEF',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  preferencesForm: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
    marginTop: 20,
  },
  ageRangeContainer: {
    backgroundColor: '#F8F9FA',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  ageRangeText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '600',
  },
  genderContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  genderButton: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E9ECEF',
  },
  genderButtonActive: {
    backgroundColor: '#FF6B6B',
    borderColor: '#FF6B6B',
  },
  genderButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  genderButtonTextActive: {
    color: '#FFFFFF',
  },
  input: {
    backgroundColor: '#F8F9FA',
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderRadius: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#E9ECEF',
  },
  startSearchButton: {
    backgroundColor: '#FF6B6B',
    margin: 20,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  startSearchButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default LiveDatingMode;