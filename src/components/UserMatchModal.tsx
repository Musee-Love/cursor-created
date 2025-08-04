import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import Modal from 'react-native-modal';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import { User } from '@/types';

interface UserMatchModalProps {
  isVisible: boolean;
  user: User | null;
  onContinueChat: () => void;
  onSkip: () => void;
}

const { width } = Dimensions.get('window');

const UserMatchModal: React.FC<UserMatchModalProps> = ({
  isVisible,
  user,
  onContinueChat,
  onSkip,
}) => {
  if (!user) return null;

  return (
    <Modal
      isVisible={isVisible}
      animationIn="zoomIn"
      animationOut="zoomOut"
      backdropOpacity={0.8}
      style={styles.modal}
    >
      <LinearGradient
        colors={['#FF6B6B', '#FF8E8E', '#FFB3B3']}
        style={styles.container}
      >
        <View style={styles.content}>
          <Text style={styles.title}>Match Found! 🎉</Text>
          <Text style={styles.subtitle}>You've been matched with someone special</Text>

          <View style={styles.userCard}>
            <Image
              source={{ uri: user.photos[0] }}
              style={styles.userImage}
            />
            <View style={styles.userInfo}>
              <Text style={styles.userName}>{user.name}</Text>
              <Text style={styles.userAge}>{user.age} years old</Text>
              
              {user.profession && (
                <View style={styles.professionContainer}>
                  <Icon name="briefcase" size={16} color="#666" />
                  <Text style={styles.professionText}>
                    {user.profession}
                    {user.company && ` at ${user.company}`}
                  </Text>
                </View>
              )}

              <Text style={styles.userBio}>{user.bio}</Text>

              {user.interests && user.interests.length > 0 && (
                <View style={styles.interestsContainer}>
                  {user.interests.slice(0, 3).map((interest, index) => (
                    <View key={index} style={styles.interestTag}>
                      <Text style={styles.interestText}>{interest}</Text>
                    </View>
                  ))}
                </View>
              )}
            </View>
          </View>

          <View style={styles.actionContainer}>
            <TouchableOpacity
              style={styles.skipButton}
              onPress={onSkip}
            >
              <Icon name="close" size={24} color="#666" />
              <Text style={styles.skipButtonText}>Skip</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.chatButton}
              onPress={onContinueChat}
            >
              <Icon name="chatbubble" size={24} color="#FFFFFF" />
              <Text style={styles.chatButtonText}>Continue Chat</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.note}>
            Both of you need to choose "Continue Chat" to start messaging
          </Text>
        </View>
      </LinearGradient>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modal: {
    margin: 20,
  },
  container: {
    borderRadius: 20,
    padding: 20,
  },
  content: {
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.9,
    marginBottom: 30,
    textAlign: 'center',
  },
  userCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    width: '100%',
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  userImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignSelf: 'center',
    marginBottom: 15,
  },
  userInfo: {
    alignItems: 'center',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  userAge: {
    fontSize: 16,
    color: '#666',
    marginBottom: 10,
  },
  professionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  professionText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 5,
  },
  userBio: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
    marginBottom: 15,
    lineHeight: 22,
  },
  interestsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
  },
  interestTag: {
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  interestText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  actionContainer: {
    flexDirection: 'row',
    gap: 15,
    marginBottom: 20,
  },
  skipButton: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#E9ECEF',
  },
  skipButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  chatButton: {
    backgroundColor: '#4CAF50',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    shadowColor: '#4CAF50',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  chatButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  note: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.8,
    textAlign: 'center',
    fontStyle: 'italic',
  },
});

export default UserMatchModal;