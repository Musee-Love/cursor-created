export interface User {
  id: string;
  name: string;
  age: number;
  bio: string;
  photos: string[];
  interests: string[];
  profession?: string;
  company?: string;
  gender: 'male' | 'female' | 'other';
  isOnline?: boolean;
  lastSeen?: Date;
  location?: {
    latitude: number;
    longitude: number;
  };
}

export interface Match {
  id: string;
  user: User;
  matchedAt: Date;
  chatId?: string;
}

export interface Chat {
  id: string;
  participants: string[];
  messages: Message[];
  lastMessage?: Message;
  createdAt: Date;
  updatedAt: Date;
}

export interface Message {
  id: string;
  senderId: string;
  content: string;
  timestamp: Date;
  type: 'text' | 'image' | 'emoji';
  status: 'sent' | 'delivered' | 'read';
}

export interface LiveDatingPreferences {
  ageRange: [number, number];
  gender: 'male' | 'female' | 'both';
  profession?: string;
  company?: string;
}

export interface SwipePreferences {
  ageRange: [number, number];
  gender: 'male' | 'female' | 'both';
  maxDistance: number;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  token: string | null;
  loading: boolean;
}

export interface AppState {
  auth: AuthState;
  matches: Match[];
  chats: Chat[];
  currentUser: User | null;
  liveDatingActive: boolean;
  onlineUsers: User[];
}

export interface SupportTicket {
  id: string;
  userId: string;
  subject: string;
  description: string;
  category: 'bug' | 'report_user' | 'general' | 'feature_request';
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  createdAt: Date;
  updatedAt: Date;
}

export type RootStackParamList = {
  Startup: undefined;
  Auth: undefined;
  Main: undefined;
  Profile: { userId: string };
  Chat: { chatId: string };
  EditProfile: undefined;
  Help: undefined;
  SubmitTicket: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Matches: undefined;
  Chats: undefined;
  Profile: undefined;
};