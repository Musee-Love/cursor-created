import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  SafeAreaView,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootState } from '@/store';
import { removeMatch } from '@/store/slices/matchesSlice';
import { removeChat } from '@/store/slices/chatsSlice';
import { RootStackParamList, Match } from '@/types';

type MatchesScreenNavigationProp = StackNavigationProp<RootStackParamList>;

const MatchesScreen: React.FC = () => {
  const navigation = useNavigation<MatchesScreenNavigationProp>();
  const { matches } = useSelector((state: RootState) => state.matches);
  const dispatch = useDispatch();

  const handleChatPress = (match: Match) => {
    if (match.chatId) {
      navigation.navigate('Chat', { chatId: match.chatId });
    }
  };

  const handleUnmatch = (match: Match) => {
    Alert.alert(
      'Unmatch',
      `Are you sure you want to unmatch with ${match.user.name}? This action cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Unmatch',
          style: 'destructive',
          onPress: () => {
            dispatch(removeMatch(match.id));
            if (match.chatId) {
              dispatch(removeChat(match.chatId));
            }
          },
        },
      ]
    );
  };

  const renderMatch = ({ item: match }: { item: Match }) => (
    <View style={styles.matchCard}>
      <TouchableOpacity
        style={styles.matchImageContainer}
        onPress={() => navigation.navigate('Profile', { userId: match.user.id })}
      >
        <Image source={{ uri: match.user.photos[0] }} style={styles.matchImage} />
        {match.user.isOnline && <View style={styles.onlineIndicator} />}
      </TouchableOpacity>

      <View style={styles.matchInfo}>
        <View style={styles.matchHeader}>
          <Text style={styles.matchName}>{match.user.name}</Text>
          <Text style={styles.matchAge}>{match.user.age}</Text>
        </View>

        <Text style={styles.matchBio} numberOfLines={2}>
          {match.user.bio}
        </Text>

        <Text style={styles.matchedTime}>
          Matched {formatMatchTime(match.matchedAt)}
        </Text>

        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={styles.chatButton}
            onPress={() => handleChatPress(match)}
          >
            <Icon name="chatbubble" size={20} color="#FFFFFF" />
            <Text style={styles.chatButtonText}>Chat</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.unmatchButton}
            onPress={() => handleUnmatch(match)}
          >
            <Icon name="close" size={20} color="#E57373" />
            <Text style={styles.unmatchButtonText}>Unmatch</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  const formatMatchTime = (date: Date) => {
    const now = new Date();
    const matchDate = new Date(date);
    const diffInMs = now.getTime() - matchDate.getTime();
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
    const diffInDays = Math.floor(diffInHours / 24);

    if (diffInHours < 1) {
      return 'just now';
    } else if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    } else if (diffInDays < 7) {
      return `${diffInDays}d ago`;
    } else {
      return matchDate.toLocaleDateString();
    }
  };

  if (matches.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Matches</Text>
        </View>
        <View style={styles.emptyContainer}>
          <Icon name="heart-outline" size={80} color="#E0E0E0" />
          <Text style={styles.emptyTitle}>No matches yet</Text>
          <Text style={styles.emptySubtitle}>
            Start swiping or join the live dating pool to find your perfect match!
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Matches</Text>
        <View style={styles.matchCount}>
          <Text style={styles.matchCountText}>{matches.length}</Text>
        </View>
      </View>

      <FlatList
        data={matches}
        renderItem={renderMatch}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  matchCount: {
    backgroundColor: '#FF6B6B',
    borderRadius: 15,
    paddingHorizontal: 12,
    paddingVertical: 6,
    minWidth: 30,
    alignItems: 'center',
  },
  matchCountText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  listContainer: {
    padding: 20,
  },
  matchCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 15,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  matchImageContainer: {
    position: 'relative',
    marginRight: 15,
  },
  matchImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#4CAF50',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  matchInfo: {
    flex: 1,
  },
  matchHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  matchName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginRight: 8,
  },
  matchAge: {
    fontSize: 16,
    color: '#666',
  },
  matchBio: {
    fontSize: 14,
    color: '#666',
    lineHeight: 18,
    marginBottom: 8,
  },
  matchedTime: {
    fontSize: 12,
    color: '#999',
    marginBottom: 12,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  chatButton: {
    backgroundColor: '#FF6B6B',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    flex: 1,
    justifyContent: 'center',
  },
  chatButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 5,
  },
  unmatchButton: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E57373',
    flex: 1,
    justifyContent: 'center',
  },
  unmatchButtonText: {
    color: '#E57373',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 5,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 20,
    marginBottom: 10,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
  },
});

export default MatchesScreen;