import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import * as Animatable from 'react-native-animatable';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '@/types';

type StartupScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Startup'>;

const { width, height } = Dimensions.get('window');

const StartupScreen: React.FC = () => {
  const navigation = useNavigation<StartupScreenNavigationProp>();
  const [showTypewriter, setShowTypewriter] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const [typewriterText, setTypewriterText] = useState('');

  const fullText = "Find your perfect match through live connections and smart discovery";

  useEffect(() => {
    // Show typewriter after logo animation
    const timer1 = setTimeout(() => {
      setShowTypewriter(true);
      typewriterEffect();
    }, 1500);

    return () => clearTimeout(timer1);
  }, []);

  const typewriterEffect = () => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setTypewriterText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
        // Show button after typewriter finishes
        setTimeout(() => setShowButton(true), 500);
      }
    }, 50);
  };

  const handleNext = () => {
    navigation.navigate('Auth');
  };

  return (
    <LinearGradient
      colors={['#FF6B6B', '#FF8E8E', '#FFB3B3']}
      style={styles.container}
    >
      <View style={styles.content}>
        {/* Logo Animation */}
        <Animatable.View
          animation="zoomIn"
          duration={1500}
          style={styles.logoContainer}
        >
          <View style={styles.logo}>
            <Text style={styles.logoText}>💕</Text>
            <Text style={styles.appName}>LoveConnect</Text>
          </View>
        </Animatable.View>

        {/* Typewriter Text */}
        {showTypewriter && (
          <Animatable.View
            animation="fadeInUp"
            duration={800}
            style={styles.textContainer}
          >
            <Text style={styles.description}>
              {typewriterText}
              <Text style={styles.cursor}>|</Text>
            </Text>
          </Animatable.View>
        )}

        {/* Next Button */}
        {showButton && (
          <Animatable.View
            animation="bounceIn"
            duration={800}
            style={styles.buttonContainer}
          >
            <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
              <Text style={styles.nextButtonText}>Get Started</Text>
            </TouchableOpacity>
          </Animatable.View>
        )}
      </View>

      {/* Decorative Hearts */}
      <Animatable.Text
        animation="pulse"
        iterationCount="infinite"
        duration={2000}
        style={[styles.floatingHeart, { top: height * 0.1, left: width * 0.1 }]}
      >
        💖
      </Animatable.Text>
      <Animatable.Text
        animation="pulse"
        iterationCount="infinite"
        duration={2500}
        style={[styles.floatingHeart, { top: height * 0.15, right: width * 0.1 }]}
      >
        💝
      </Animatable.Text>
      <Animatable.Text
        animation="pulse"
        iterationCount="infinite"
        duration={3000}
        style={[styles.floatingHeart, { bottom: height * 0.2, left: width * 0.15 }]}
      >
        💗
      </Animatable.Text>
      <Animatable.Text
        animation="pulse"
        iterationCount="infinite"
        duration={2700}
        style={[styles.floatingHeart, { bottom: height * 0.1, right: width * 0.2 }]}
      >
        💘
      </Animatable.Text>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 60,
  },
  logo: {
    alignItems: 'center',
  },
  logoText: {
    fontSize: 80,
    marginBottom: 10,
  },
  appName: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  textContainer: {
    marginBottom: 80,
    minHeight: 120,
    justifyContent: 'center',
  },
  description: {
    fontSize: 20,
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 28,
    fontWeight: '500',
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  cursor: {
    opacity: 1,
    animation: 'blink 1s infinite',
  },
  buttonContainer: {
    width: '100%',
  },
  nextButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    paddingHorizontal: 60,
    borderRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  nextButtonText: {
    color: '#FF6B6B',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  floatingHeart: {
    position: 'absolute',
    fontSize: 24,
    opacity: 0.6,
  },
});

export default StartupScreen;