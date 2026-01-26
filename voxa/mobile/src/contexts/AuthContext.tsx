import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { Session, User } from '@supabase/supabase-js';

import { supabase, authService, profileService } from '@/services/supabase';
import type { Database } from '@/types/database';

type Profile = Database['public']['Tables']['profiles']['Row'];
type UserSettings = Database['public']['Tables']['user_settings']['Row'];

interface AuthContextType {
  session: Session | null;
  user: User | null;
  profile: Profile | null;
  settings: UserSettings | null;
  isLoading: boolean;
  isAuthenticated: boolean;

  // Auth methods
  requestOTP: (email: string) => Promise<{ error: any }>;
  verifyOTP: (email: string, token: string) => Promise<{ error: any }>;
  signOut: () => Promise<void>;

  // Profile methods
  updateProfile: (updates: Partial<Profile>) => Promise<{ error: any }>;
  updateSettings: (updates: Partial<UserSettings>) => Promise<{ error: any }>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [settings, setSettings] = useState<UserSettings | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load profile and settings
  const loadUserData = useCallback(async (userId: string) => {
    try {
      const [profileResult, settingsResult] = await Promise.all([
        profileService.getProfile(userId),
        profileService.getSettings(userId),
      ]);

      if (profileResult.profile) {
        setProfile(profileResult.profile);
      }
      if (settingsResult.settings) {
        setSettings(settingsResult.settings);
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    }
  }, []);

  // Initialize auth state
  useEffect(() => {
    const initAuth = async () => {
      try {
        const { session: currentSession } = await authService.getSession();

        if (currentSession) {
          setSession(currentSession);
          setUser(currentSession.user);
          await loadUserData(currentSession.user.id);
        }
      } catch (error) {
        console.error('Error initializing auth:', error);
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();

    // Listen for auth changes
    const { data: { subscription } } = authService.onAuthStateChange(
      async (event, newSession) => {
        setSession(newSession);
        setUser(newSession?.user ?? null);

        if (newSession?.user) {
          await loadUserData(newSession.user.id);
        } else {
          setProfile(null);
          setSettings(null);
        }
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, [loadUserData]);

  // Auth methods
  const requestOTP = async (email: string) => {
    const { error } = await authService.requestOTP(email);
    return { error };
  };

  const verifyOTP = async (email: string, token: string) => {
    const { data, error } = await authService.verifyOTP(email, token);
    return { error };
  };

  const signOut = async () => {
    await authService.signOut();
    setSession(null);
    setUser(null);
    setProfile(null);
    setSettings(null);
  };

  // Profile methods
  const updateProfile = async (updates: Partial<Profile>) => {
    if (!user) return { error: new Error('No user logged in') };

    const { profile: updatedProfile, error } = await profileService.updateProfile(
      user.id,
      updates
    );

    if (updatedProfile) {
      setProfile(updatedProfile);
    }

    return { error };
  };

  const updateSettings = async (updates: Partial<UserSettings>) => {
    if (!user) return { error: new Error('No user logged in') };

    const { settings: updatedSettings, error } = await profileService.updateSettings(
      user.id,
      updates
    );

    if (updatedSettings) {
      setSettings(updatedSettings);
    }

    return { error };
  };

  const refreshProfile = async () => {
    if (user) {
      await loadUserData(user.id);
    }
  };

  const value: AuthContextType = {
    session,
    user,
    profile,
    settings,
    isLoading,
    isAuthenticated: !!session,
    requestOTP,
    verifyOTP,
    signOut,
    updateProfile,
    updateSettings,
    refreshProfile,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export default AuthContext;
