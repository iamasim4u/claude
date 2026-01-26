import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from 'react-native';

import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { colors, spacing, typography, borderRadius, shadows } from '@/utils/theme';

export function SettingsScreen() {
  const { isRTL, language } = useLanguage();
  const { profile } = useAuth();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.title, isRTL && styles.rtlText]}>Settings</Text>

        {/* Account Section */}
        <View style={styles.card}>
          <Text style={[styles.sectionTitle, isRTL && styles.rtlText]}>
            Account
          </Text>

          <View style={styles.settingItem}>
            <Text style={[styles.settingLabel, isRTL && styles.rtlText]}>
              Email
            </Text>
            <Text style={[styles.settingValue, isRTL && styles.rtlText]}>
              user@example.com
            </Text>
          </View>

          <View style={styles.settingItem}>
            <Text style={[styles.settingLabel, isRTL && styles.rtlText]}>
              Name
            </Text>
            <Text style={[styles.settingValue, isRTL && styles.rtlText]}>
              {profile?.full_name || 'Not set'}
            </Text>
          </View>

          <View style={[styles.settingItem, styles.lastItem]}>
            <Text style={[styles.settingLabel, isRTL && styles.rtlText]}>
              Subscription
            </Text>
            <Text style={[styles.settingValue, styles.premiumText, isRTL && styles.rtlText]}>
              Premium
            </Text>
          </View>
        </View>

        {/* Preferences Section */}
        <View style={styles.card}>
          <Text style={[styles.sectionTitle, isRTL && styles.rtlText]}>
            Preferences
          </Text>

          <View style={styles.settingItem}>
            <Text style={[styles.settingLabel, isRTL && styles.rtlText]}>
              Language
            </Text>
            <Text style={[styles.settingValue, isRTL && styles.rtlText]}>
              {language === 'ar' ? 'Arabic' : 'English'}
            </Text>
          </View>

          <View style={styles.settingItem}>
            <Text style={[styles.settingLabel, isRTL && styles.rtlText]}>
              Daily Goal
            </Text>
            <Text style={[styles.settingValue, isRTL && styles.rtlText]}>
              15 minutes
            </Text>
          </View>

          <View style={[styles.settingItem, styles.lastItem]}>
            <Text style={[styles.settingLabel, isRTL && styles.rtlText]}>
              Notifications
            </Text>
            <View style={[styles.toggle, styles.toggleOn]}>
              <View style={[styles.toggleKnob, styles.toggleKnobOn]} />
            </View>
          </View>
        </View>

        {/* Support Section */}
        <View style={styles.card}>
          <Text style={[styles.sectionTitle, isRTL && styles.rtlText]}>
            Support
          </Text>

          <View style={styles.settingItem}>
            <Text style={[styles.settingLabel, isRTL && styles.rtlText]}>
              Help Center
            </Text>
          </View>

          <View style={styles.settingItem}>
            <Text style={[styles.settingLabel, isRTL && styles.rtlText]}>
              Privacy Policy
            </Text>
          </View>

          <View style={[styles.settingItem, styles.lastItem]}>
            <Text style={[styles.settingLabel, isRTL && styles.rtlText]}>
              Terms of Service
            </Text>
          </View>
        </View>

        {/* Sign Out */}
        <View style={styles.signOutButton}>
          <Text style={styles.signOutText}>Sign Out</Text>
        </View>

        <View style={styles.placeholderBox}>
          <Text style={styles.placeholderText}>
            Settings placeholder - Customize your experience
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.md,
    paddingBottom: spacing['2xl'],
  },
  title: {
    fontSize: typography.fontSize['2xl'],
    fontFamily: typography.fontFamily.bold,
    color: colors.text,
    marginBottom: spacing.lg,
  },
  rtlText: {
    fontFamily: typography.fontFamily.arabicBold,
    textAlign: 'right',
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...shadows.sm,
  },
  sectionTitle: {
    fontSize: typography.fontSize.sm,
    fontFamily: typography.fontFamily.semibold,
    color: colors.textMuted,
    textTransform: 'uppercase',
    marginBottom: spacing.md,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  lastItem: {
    borderBottomWidth: 0,
  },
  settingLabel: {
    fontSize: typography.fontSize.base,
    fontFamily: typography.fontFamily.regular,
    color: colors.text,
  },
  settingValue: {
    fontSize: typography.fontSize.base,
    fontFamily: typography.fontFamily.regular,
    color: colors.textMuted,
  },
  premiumText: {
    color: colors.secondary[600],
    fontFamily: typography.fontFamily.semibold,
  },
  toggle: {
    width: 48,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.neutral[300],
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  toggleOn: {
    backgroundColor: colors.primary[500],
  },
  toggleKnob: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.surface,
  },
  toggleKnobOn: {
    alignSelf: 'flex-end',
  },
  signOutButton: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    alignItems: 'center',
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.error[500],
  },
  signOutText: {
    fontSize: typography.fontSize.base,
    fontFamily: typography.fontFamily.semibold,
    color: colors.error[500],
  },
  placeholderBox: {
    backgroundColor: colors.primary[50],
    borderRadius: borderRadius.lg,
    padding: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.primary[200],
    borderStyle: 'dashed',
  },
  placeholderText: {
    fontSize: typography.fontSize.sm,
    fontFamily: typography.fontFamily.medium,
    color: colors.primary[700],
    textAlign: 'center',
  },
});
