import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '@/types';

type HelpScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Help'>;

const HelpScreen: React.FC = () => {
  const navigation = useNavigation<HelpScreenNavigationProp>();

  const handleRaiseTicket = () => {
    navigation.navigate('SubmitTicket');
  };

  const handleSendEmail = () => {
    const email = 'support@loveconnect.com';
    const subject = 'LoveConnect App Support Request';
    const body = `Hi LoveConnect Support Team,

I need assistance with:

[Please describe your issue here]

Device Information:
- App Version: 1.0.0
- Platform: React Native

Thank you!`;

    const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    Linking.canOpenURL(mailtoUrl)
      .then((supported) => {
        if (supported) {
          Linking.openURL(mailtoUrl);
        } else {
          Alert.alert(
            'Email Not Available',
            `Please send an email to ${email} for support.`,
            [{ text: 'OK', onPress: () => {} }]
          );
        }
      })
      .catch(() => {
        Alert.alert(
          'Error',
          'Unable to open email client. Please contact support directly.',
          [{ text: 'OK', onPress: () => {} }]
        );
      });
  };

  const faqs = [
    {
      question: 'How does Live Dating work?',
      answer: 'Live Dating connects you with other users who are currently online. Set your preferences and we\'ll match you randomly with someone who meets your criteria. Both users need to choose "Continue Chat" to start messaging.',
    },
    {
      question: 'What happens when I swipe right?',
      answer: 'When you swipe right (like) someone, they\'ll see you in their Likes tab. If they also swipe right on you, it creates a match and you can start chatting!',
    },
    {
      question: 'How do I unmatch someone?',
      answer: 'You can unmatch someone from either the Matches tab or the Chats tab by tapping the "Unmatch" button. This will remove them from both your matches and chats.',
    },
    {
      question: 'Is my data secure?',
      answer: 'Yes! We take your privacy seriously. Your personal information is encrypted and we never share your data with third parties without your consent.',
    },
    {
      question: 'How do I delete my account?',
      answer: 'Go to Profile > Account > Delete Account. This will permanently remove all your data, matches, and conversations. This action cannot be undone.',
    },
    {
      question: 'Why am I not getting matches?',
      answer: 'Try updating your photos, expanding your age range, or being more active on the app. Good photos and an interesting bio can significantly increase your match rate!',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Help & Support</Text>
          <Text style={styles.subtitle}>We're here to help you find love!</Text>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Need Help?</Text>
          
          <TouchableOpacity style={styles.actionCard} onPress={handleRaiseTicket}>
            <View style={styles.actionIcon}>
              <Icon name="create-outline" size={24} color="#FF6B6B" />
            </View>
            <View style={styles.actionContent}>
              <Text style={styles.actionTitle}>Raise a Ticket</Text>
              <Text style={styles.actionDescription}>
                Submit a detailed issue report and our team will get back to you
              </Text>
            </View>
            <Icon name="chevron-forward" size={20} color="#999" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionCard} onPress={handleSendEmail}>
            <View style={styles.actionIcon}>
              <Icon name="mail-outline" size={24} color="#4CAF50" />
            </View>
            <View style={styles.actionContent}>
              <Text style={styles.actionTitle}>Send an Email</Text>
              <Text style={styles.actionDescription}>
                Contact our support team directly via email
              </Text>
            </View>
            <Icon name="chevron-forward" size={20} color="#999" />
          </TouchableOpacity>
        </View>

        {/* FAQ Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
          
          {faqs.map((faq, index) => (
            <View key={index} style={styles.faqItem}>
              <Text style={styles.faqQuestion}>{faq.question}</Text>
              <Text style={styles.faqAnswer}>{faq.answer}</Text>
            </View>
          ))}
        </View>

        {/* App Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>App Information</Text>
          
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Version</Text>
            <Text style={styles.infoValue}>1.0.0</Text>
          </View>
          
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Platform</Text>
            <Text style={styles.infoValue}>React Native</Text>
          </View>
          
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Support Email</Text>
            <Text style={styles.infoValue}>support@loveconnect.com</Text>
          </View>
        </View>

        {/* Additional Resources */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Additional Resources</Text>
          
          <TouchableOpacity style={styles.linkItem}>
            <Icon name="document-text-outline" size={20} color="#666" />
            <Text style={styles.linkText}>Privacy Policy</Text>
            <Icon name="open-outline" size={16} color="#999" />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.linkItem}>
            <Icon name="document-outline" size={20} color="#666" />
            <Text style={styles.linkText}>Terms of Service</Text>
            <Icon name="open-outline" size={16} color="#999" />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.linkItem}>
            <Icon name="shield-checkmark-outline" size={20} color="#666" />
            <Text style={styles.linkText}>Safety Guidelines</Text>
            <Icon name="open-outline" size={16} color="#999" />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.linkItem}>
            <Icon name="heart-outline" size={20} color="#666" />
            <Text style={styles.linkText}>Dating Tips</Text>
            <Icon name="open-outline" size={16} color="#999" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  section: {
    backgroundColor: '#FFFFFF',
    marginBottom: 10,
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  actionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
  },
  actionIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  actionContent: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  actionDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 18,
  },
  faqItem: {
    marginBottom: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  faqQuestion: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  faqAnswer: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  infoLabel: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 16,
    color: '#666',
  },
  linkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  linkText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    marginLeft: 12,
  },
});

export default HelpScreen;