# LoveConnect - Modern Dating App

A comprehensive React Native dating application with innovative features like Live Dating and classic Swipe Dating modes.

## 🌟 Features

### Core Features
- **Startup Animation**: Beautiful logo animation with typewriter text effect
- **Multi-platform Authentication**: Google, Apple, and Email/Mobile with OTP verification
- **Dual Dating Modes**:
  - **Live Dating**: Real-time matching with online users
  - **Swipe Dating**: Classic card-based swipe interface
- **Smart Matching**: Preference-based matching system
- **Real-time Chat**: Messaging system with match management
- **Comprehensive Profile Management**: Photo uploads, bio editing, interests
- **Help & Support**: Ticket system and FAQ section

### Technical Features
- **TypeScript**: Full type safety and better development experience
- **Redux Toolkit**: Robust state management with persistence
- **React Navigation**: Smooth navigation between screens
- **Responsive Design**: Beautiful UI with animations and transitions
- **Modern Architecture**: Clean, scalable codebase structure

## 📱 Screenshots & Demo

The app includes:
- Animated startup screen with floating hearts
- Multi-option authentication flow
- Live dating pool with real-time user count
- Card-based swipe interface with like/pass actions
- Match management with chat integration
- Profile preview and editing capabilities
- Comprehensive help system

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- React Native development environment
- iOS Simulator or Android Emulator
- Xcode (for iOS development)
- Android Studio (for Android development)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd dating-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **iOS Setup (if targeting iOS)**
   ```bash
   cd ios && pod install && cd ..
   ```

4. **Run the application**
   ```bash
   # For iOS
   npm run ios
   
   # For Android
   npm run android
   ```

### Development Commands
```bash
# Start Metro bundler
npm start

# Run tests
npm test

# Lint code
npm run lint

# Build for production
npm run build
```

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── LiveDatingMode.tsx
│   ├── SwipeDatingMode.tsx
│   ├── UserMatchModal.tsx
│   └── LoadingScreen.tsx
├── navigation/          # Navigation configuration
│   ├── AppNavigator.tsx
│   └── MainTabNavigator.tsx
├── screens/            # Screen components
│   ├── StartupScreen.tsx
│   ├── AuthScreen.tsx
│   ├── HomeScreen.tsx
│   ├── MatchesScreen.tsx
│   ├── ChatsScreen.tsx
│   ├── ProfileTabScreen.tsx
│   └── HelpScreen.tsx
├── store/              # Redux store and slices
│   ├── index.ts
│   └── slices/
│       ├── authSlice.ts
│       ├── matchesSlice.ts
│       ├── chatsSlice.ts
│       └── liveDatingSlice.ts
├── types/              # TypeScript type definitions
│   └── index.ts
└── App.tsx            # Main application component
```

## 🎨 Design System

### Color Palette
- **Primary**: #FF6B6B (Coral Red)
- **Secondary**: #FF8E8E (Light Coral)
- **Accent**: #FFB3B3 (Pale Pink)
- **Background**: #F8F9FA (Light Gray)
- **Text**: #333333 (Dark Gray)
- **Success**: #4CAF50 (Green)
- **Warning**: #FF9800 (Orange)
- **Error**: #E57373 (Light Red)

### Typography
- **Headers**: Bold, 24-32px
- **Body**: Regular, 14-16px
- **Captions**: Light, 12-14px

## 🔧 Configuration

### Authentication Setup
The app supports multiple authentication methods:

1. **Google Sign-In**: Configure Google OAuth credentials
2. **Apple Sign-In**: Set up Apple Developer account and certificates
3. **Email/Mobile**: Implement OTP verification service

### State Management
Redux Toolkit is used for state management with the following slices:
- `authSlice`: User authentication and profile data
- `matchesSlice`: Match management and likes
- `chatsSlice`: Messaging and conversations
- `liveDatingSlice`: Live dating functionality

### Data Persistence
Redux Persist is configured to maintain user state across app sessions.

## 📋 API Integration

The app is designed to work with the following API endpoints:

```typescript
// Authentication
POST /api/auth/google
POST /api/auth/apple
POST /api/auth/otp/send
POST /api/auth/otp/verify

// User Management
GET /api/users/profile
PUT /api/users/profile
POST /api/users/photos

// Matching
GET /api/matches
POST /api/matches/like
DELETE /api/matches/{id}

// Chat
GET /api/chats
POST /api/chats/{id}/messages
GET /api/chats/{id}/messages

// Live Dating
POST /api/live-dating/join
DELETE /api/live-dating/leave
GET /api/live-dating/users

// Support
POST /api/support/tickets
```

## 🧪 Testing

The project includes setup for:
- Unit tests with Jest
- Component testing with React Native Testing Library
- E2E testing capabilities

Run tests with:
```bash
npm test
```

## 🚀 Deployment

### iOS Deployment
1. Configure app signing in Xcode
2. Build and archive the project
3. Upload to App Store Connect

### Android Deployment
1. Generate signed APK/Bundle
2. Upload to Google Play Console

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact: support@loveconnect.com

## 🔄 Version History

**v1.0.0** (Current)
- Initial release with core features
- Live Dating and Swipe Dating modes
- Authentication and profile management
- Match and chat functionality
- Help and support system

---

Built with ❤️ using React Native and TypeScript