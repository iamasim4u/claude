import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { LanguageSelectScreen } from '@/screens/onboarding/LanguageSelectScreen';
import { DiagnosticScreen } from '@/screens/onboarding/DiagnosticScreen';
import { GoalsScreen } from '@/screens/onboarding/GoalsScreen';
import { DailyGoalScreen } from '@/screens/onboarding/DailyGoalScreen';
import { InstructorIntroScreen } from '@/screens/onboarding/InstructorIntroScreen';
import { PermissionsScreen } from '@/screens/onboarding/PermissionsScreen';
import { ProfileSetupScreen } from '@/screens/onboarding/ProfileSetupScreen';

export type OnboardingStackParamList = {
  LanguageSelect: undefined;
  ProfileSetup: undefined;
  Diagnostic: undefined;
  Goals: undefined;
  DailyGoal: undefined;
  InstructorIntro: undefined;
  Permissions: undefined;
};

const Stack = createNativeStackNavigator<OnboardingStackParamList>();

export function OnboardingNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="LanguageSelect" component={LanguageSelectScreen} />
      <Stack.Screen name="ProfileSetup" component={ProfileSetupScreen} />
      <Stack.Screen name="Diagnostic" component={DiagnosticScreen} />
      <Stack.Screen name="Goals" component={GoalsScreen} />
      <Stack.Screen name="DailyGoal" component={DailyGoalScreen} />
      <Stack.Screen name="InstructorIntro" component={InstructorIntroScreen} />
      <Stack.Screen name="Permissions" component={PermissionsScreen} />
    </Stack.Navigator>
  );
}
