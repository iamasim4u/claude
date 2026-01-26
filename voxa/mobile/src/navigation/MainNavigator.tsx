import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { I18nManager } from 'react-native';

import { useLanguage } from '@/contexts/LanguageContext';
import { colors } from '@/utils/theme';

// Screens
import { HomeScreen } from '@/screens/main/HomeScreen';
import { LearnScreen } from '@/screens/main/LearnScreen';
import { GymScreen } from '@/screens/main/GymScreen';
import { ChatScreen } from '@/screens/main/ChatScreen';
import { ProfileScreen } from '@/screens/main/ProfileScreen';

// Sub-screens
import { CourseDetailScreen } from '@/screens/learn/CourseDetailScreen';
import { SessionPlayerScreen } from '@/screens/learn/SessionPlayerScreen';
import { PhonemeDetailScreen } from '@/screens/gym/PhonemeDetailScreen';
import { DrillScreen } from '@/screens/gym/DrillScreen';
import { ThreadScreen } from '@/screens/chat/ThreadScreen';
import { BookingScreen } from '@/screens/chat/BookingScreen';
import { SettingsScreen } from '@/screens/profile/SettingsScreen';
import { MissionDetailScreen } from '@/screens/missions/MissionDetailScreen';
import { SubmissionScreen } from '@/screens/missions/SubmissionScreen';

// Types
export type MainTabParamList = {
  Home: undefined;
  Learn: undefined;
  Gym: undefined;
  Chat: undefined;
  Profile: undefined;
};

export type HomeStackParamList = {
  HomeMain: undefined;
  MissionDetail: { missionId: string };
  Submission: { missionId: string };
};

export type LearnStackParamList = {
  LearnMain: undefined;
  CourseDetail: { courseId: string };
  SessionPlayer: { sessionId: string };
};

export type GymStackParamList = {
  GymMain: undefined;
  PhonemeDetail: { phonemeId: string };
  Drill: { phonemeIds?: string[]; drillType: 'minimal_pairs' | 'shadowing' | 'reading' };
};

export type ChatStackParamList = {
  ChatMain: undefined;
  Thread: { threadId: string };
  Booking: { instructorId: string };
};

export type ProfileStackParamList = {
  ProfileMain: undefined;
  Settings: undefined;
};

const Tab = createBottomTabNavigator<MainTabParamList>();
const HomeStack = createNativeStackNavigator<HomeStackParamList>();
const LearnStack = createNativeStackNavigator<LearnStackParamList>();
const GymStack = createNativeStackNavigator<GymStackParamList>();
const ChatStack = createNativeStackNavigator<ChatStackParamList>();
const ProfileStack = createNativeStackNavigator<ProfileStackParamList>();

// Stack navigators for each tab
function HomeStackNavigator() {
  return (
    <HomeStack.Navigator screenOptions={{ headerShown: false }}>
      <HomeStack.Screen name="HomeMain" component={HomeScreen} />
      <HomeStack.Screen name="MissionDetail" component={MissionDetailScreen} />
      <HomeStack.Screen name="Submission" component={SubmissionScreen} />
    </HomeStack.Navigator>
  );
}

function LearnStackNavigator() {
  return (
    <LearnStack.Navigator screenOptions={{ headerShown: false }}>
      <LearnStack.Screen name="LearnMain" component={LearnScreen} />
      <LearnStack.Screen name="CourseDetail" component={CourseDetailScreen} />
      <LearnStack.Screen name="SessionPlayer" component={SessionPlayerScreen} />
    </LearnStack.Navigator>
  );
}

function GymStackNavigator() {
  return (
    <GymStack.Navigator screenOptions={{ headerShown: false }}>
      <GymStack.Screen name="GymMain" component={GymScreen} />
      <GymStack.Screen name="PhonemeDetail" component={PhonemeDetailScreen} />
      <GymStack.Screen name="Drill" component={DrillScreen} />
    </GymStack.Navigator>
  );
}

function ChatStackNavigator() {
  return (
    <ChatStack.Navigator screenOptions={{ headerShown: false }}>
      <ChatStack.Screen name="ChatMain" component={ChatScreen} />
      <ChatStack.Screen name="Thread" component={ThreadScreen} />
      <ChatStack.Screen name="Booking" component={BookingScreen} />
    </ChatStack.Navigator>
  );
}

function ProfileStackNavigator() {
  return (
    <ProfileStack.Navigator screenOptions={{ headerShown: false }}>
      <ProfileStack.Screen name="ProfileMain" component={ProfileScreen} />
      <ProfileStack.Screen name="Settings" component={SettingsScreen} />
    </ProfileStack.Navigator>
  );
}

export function MainNavigator() {
  const { t, isRTL } = useLanguage();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          switch (route.name) {
            case 'Home':
              iconName = focused ? 'home' : 'home-outline';
              break;
            case 'Learn':
              iconName = focused ? 'book' : 'book-outline';
              break;
            case 'Gym':
              iconName = focused ? 'mic' : 'mic-outline';
              break;
            case 'Chat':
              iconName = focused ? 'chatbubbles' : 'chatbubbles-outline';
              break;
            case 'Profile':
              iconName = focused ? 'person' : 'person-outline';
              break;
            default:
              iconName = 'help-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: colors.primary[700],
        tabBarInactiveTintColor: colors.neutral[500],
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
          // RTL support
          flexDirection: isRTL ? 'row-reverse' : 'row',
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontFamily: isRTL ? 'NotoSansArabic-Medium' : 'Inter-Medium',
        },
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeStackNavigator}
        options={{ tabBarLabel: t('tabs.home') }}
      />
      <Tab.Screen
        name="Learn"
        component={LearnStackNavigator}
        options={{ tabBarLabel: t('tabs.learn') }}
      />
      <Tab.Screen
        name="Gym"
        component={GymStackNavigator}
        options={{ tabBarLabel: t('tabs.gym') }}
      />
      <Tab.Screen
        name="Chat"
        component={ChatStackNavigator}
        options={{ tabBarLabel: t('tabs.chat') }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileStackNavigator}
        options={{ tabBarLabel: t('tabs.profile') }}
      />
    </Tab.Navigator>
  );
}
