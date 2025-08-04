import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
  Alert,
  PanResponder,
  Animated,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useDispatch } from 'react-redux';
import { addMatch } from '@/store/slices/matchesSlice';
import { addChat } from '@/store/slices/chatsSlice';
import { User } from '@/types';

const { width, height } = Dimensions.get('window');
const CARD_WIDTH = width * 0.9;
const CARD_HEIGHT = height * 0.7;

const SwipeDatingMode: React.FC = () => {
  const dispatch = useDispatch();
  const [currentIndex, setCurrentIndex] = useState(0);
  const position = useRef(new Animated.ValueXY()).current;
  const rotate = position.x.interpolate({
    inputRange: [-width / 2, 0, width / 2],
    outputRange: ['-10deg', '0deg', '10deg'],
    extrapolate: 'clamp',
  });

  // Mock users for swiping
  const mockUsers: User[] = [
    {
      id: 'swipe_user_1',
      name: 'Emma Thompson',
      age: 29,
      bio: 'Adventure seeker and coffee lover ☕️ Always up for trying new restaurants and exploring hidden gems in the city.',
      photos: ['https://via.placeholder.com/400x600'],
      interests: ['Coffee', 'Adventure', 'Photography', 'Food'],
      profession: 'Graphic Designer',
      company: 'Creative Studio',
      gender: 'female',
      isOnline: true,
    },
    {
      id: 'swipe_user_2',
      name: 'David Chen',
      age: 32,
      bio: 'Tech enthusiast and weekend hiker 🥾 Love building cool stuff and exploring nature trails.',
      photos: ['https://via.placeholder.com/400x600'],
      interests: ['Technology', 'Hiking', 'Gaming', 'Music'],
      profession: 'Software Engineer',
      company: 'Tech Solutions',
      gender: 'male',
      isOnline: false,
    },
    {
      id: 'swipe_user_3',
      name: 'Sofia Rodriguez',
      age: 27,
      bio: 'Yoga instructor and plant mom 🌱 Passionate about wellness and sustainable living.',
      photos: ['https://via.placeholder.com/400x600'],
      interests: ['Yoga', 'Plants', 'Wellness', 'Reading'],
      profession: 'Yoga Instructor',
      company: 'Zen Studio',
      gender: 'female',
      isOnline: true,
    },
    {
      id: 'swipe_user_4',
      name: 'Marcus Johnson',
      age: 30,
      bio: 'Chef and food blogger 👨‍🍳 Love creating delicious dishes and sharing culinary adventures.',
      photos: ['https://via.placeholder.com/400x600'],
      interests: ['Cooking', 'Food', 'Travel', 'Photography'],
      profession: 'Chef',
      company: 'Gourmet Restaurant',
      gender: 'male',
      isOnline: true,
    },
  ];

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderMove: (_, gesture) => {
      position.setValue({ x: gesture.dx, y: gesture.dy });
    },
    onPanResponderRelease: (_, gesture) => {
      if (gesture.dx > 120) {
        swipeRight();
      } else if (gesture.dx < -120) {
        swipeLeft();
      } else {
        resetPosition();
      }
    },
  });

  const resetPosition = () => {
    Animated.spring(position, {
      toValue: { x: 0, y: 0 },
      useNativeDriver: false,
    }).start();
  };

  const swipeRight = () => {
    const user = mockUsers[currentIndex];
    Animated.timing(position, {
      toValue: { x: width + 100, y: 0 },
      duration: 250,
      useNativeDriver: false,
    }).start(() => nextCard());

    // Simulate match (50% chance)
    if (Math.random() > 0.5) {
      handleMatch(user);
    }
  };

  const swipeLeft = () => {
    Animated.timing(position, {
      toValue: { x: -width - 100, y: 0 },
      duration: 250,
      useNativeDriver: false,
    }).start(() => nextCard());
  };

  const nextCard = () => {
    setCurrentIndex(currentIndex + 1);
    position.setValue({ x: 0, y: 0 });
  };

  const handleMatch = (user: User) => {
    const newMatch = {
      id: `match_${user.id}`,
      user,
      matchedAt: new Date(),
      chatId: `chat_${user.id}`,
    };

    const newChat = {
      id: `chat_${user.id}`,
      participants: ['currentUserId', user.id],
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    dispatch(addMatch(newMatch));
    dispatch(addChat(newChat));

    Alert.alert(
      "It's a Match! 🎉",
      `You and ${user.name} liked each other! Start chatting now.`,
      [{ text: 'Continue Swiping', style: 'default' }]
    );
  };

  if (currentIndex >= mockUsers.length) {
    return (
      <View style={styles.noMoreCardsContainer}>
        <Icon name="heart-dislike" size={80} color="#999" />
        <Text style={styles.noMoreCardsTitle}>No more profiles</Text>
        <Text style={styles.noMoreCardsSubtitle}>
          Check back later for new people in your area
        </Text>
        <TouchableOpacity
          style={styles.refreshButton}
          onPress={() => setCurrentIndex(0)}
        >
          <Icon name="refresh" size={20} color="#FFFFFF" />
          <Text style={styles.refreshButtonText}>Refresh</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const currentUser = mockUsers[currentIndex];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Discover</Text>
        <TouchableOpacity style={styles.filterButton}>
          <Icon name="options" size={24} color="#FF6B6B" />
        </TouchableOpacity>
      </View>

      <View style={styles.cardContainer}>
        {/* Next card (behind) */}
        {currentIndex + 1 < mockUsers.length && (
          <View style={[styles.card, styles.nextCard]}>
            <Image
              source={{ uri: mockUsers[currentIndex + 1].photos[0] }}
              style={styles.cardImage}
            />
          </View>
        )}

        {/* Current card */}
        <Animated.View
          style={[
            styles.card,
            {
              transform: [
                { translateX: position.x },
                { translateY: position.y },
                { rotate },
              ],
            },
          ]}
          {...panResponder.panHandlers}
        >
          <Image
            source={{ uri: currentUser.photos[0] }}
            style={styles.cardImage}
          />
          
          {/* Like/Nope indicators */}
          <Animated.View
            style={[
              styles.likeIndicator,
              {
                opacity: position.x.interpolate({
                  inputRange: [0, 150],
                  outputRange: [0, 1],
                  extrapolate: 'clamp',
                }),
              },
            ]}
          >
            <Text style={styles.likeText}>LIKE</Text>
          </Animated.View>

          <Animated.View
            style={[
              styles.nopeIndicator,
              {
                opacity: position.x.interpolate({
                  inputRange: [-150, 0],
                  outputRange: [1, 0],
                  extrapolate: 'clamp',
                }),
              },
            ]}
          >
            <Text style={styles.nopeText}>NOPE</Text>
          </Animated.View>

          <View style={styles.cardInfo}>
            <View style={styles.nameAgeContainer}>
              <Text style={styles.userName}>
                {currentUser.name}, {currentUser.age}
              </Text>
              {currentUser.isOnline && <View style={styles.onlineDot} />}
            </View>

            {currentUser.profession && (
              <View style={styles.professionContainer}>
                <Icon name="briefcase" size={16} color="#666" />
                <Text style={styles.professionText}>
                  {currentUser.profession}
                  {currentUser.company && ` at ${currentUser.company}`}
                </Text>
              </View>
            )}

            <Text style={styles.userBio}>{currentUser.bio}</Text>

            {currentUser.interests && (
              <View style={styles.interestsContainer}>
                {currentUser.interests.slice(0, 4).map((interest, index) => (
                  <View key={index} style={styles.interestTag}>
                    <Text style={styles.interestText}>{interest}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        </Animated.View>
      </View>

      <View style={styles.actionButtons}>
        <TouchableOpacity
          style={[styles.actionButton, styles.passButton]}
          onPress={swipeLeft}
        >
          <Icon name="close" size={32} color="#E57373" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, styles.superLikeButton]}
        >
          <Icon name="star" size={24} color="#42A5F5" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, styles.likeButton]}
          onPress={swipeRight}
        >
          <Icon name="heart" size={28} color="#66BB6A" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  filterButton: {
    padding: 8,
  },
  cardContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
    position: 'absolute',
  },
  nextCard: {
    transform: [{ scale: 0.95 }],
    opacity: 0.8,
  },
  cardImage: {
    width: '100%',
    height: '65%',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    resizeMode: 'cover',
  },
  likeIndicator: {
    position: 'absolute',
    top: 50,
    right: 20,
    backgroundColor: '#66BB6A',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 8,
    transform: [{ rotate: '15deg' }],
  },
  likeText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  nopeIndicator: {
    position: 'absolute',
    top: 50,
    left: 20,
    backgroundColor: '#E57373',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 8,
    transform: [{ rotate: '-15deg' }],
  },
  nopeText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  cardInfo: {
    padding: 20,
    flex: 1,
  },
  nameAgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginRight: 10,
  },
  onlineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#4CAF50',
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
    lineHeight: 22,
    marginBottom: 15,
  },
  interestsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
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
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
    gap: 25,
  },
  actionButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  passButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#E57373',
  },
  superLikeButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#42A5F5',
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  likeButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#66BB6A',
  },
  noMoreCardsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  noMoreCardsTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 20,
    marginBottom: 10,
  },
  noMoreCardsSubtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 30,
  },
  refreshButton: {
    backgroundColor: '#FF6B6B',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 25,
  },
  refreshButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});

export default SwipeDatingMode;