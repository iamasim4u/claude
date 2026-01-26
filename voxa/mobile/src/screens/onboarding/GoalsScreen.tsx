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

export function GoalsScreen() {
  const { isRTL } = useLanguage();
  const { profile } = useAuth();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '60%' }]} />
        </View>

        <Text style={[styles.title, isRTL && styles.rtlText]}>Goals Selection</Text>
        <Text style={[styles.subtitle, isRTL && styles.rtlText]}>
          What do you want to achieve with English?
        </Text>

        {/* Goals Grid */}
        <View style={styles.goalsGrid}>
          <View style={[styles.goalCard, styles.selectedGoal]}>
            <View style={styles.goalIcon}>
              <Text style={styles.iconText}>B</Text>
            </View>
            <Text style={[styles.goalTitle, styles.selectedGoalText]}>
              Business Communication
            </Text>
            <Text style={styles.goalDesc}>
              Emails, meetings, presentations
            </Text>
          </View>

          <View style={styles.goalCard}>
            <View style={styles.goalIcon}>
              <Text style={styles.iconText}>T</Text>
            </View>
            <Text style={styles.goalTitle}>
              Travel & Tourism
            </Text>
            <Text style={styles.goalDesc}>
              Navigate, order, explore
            </Text>
          </View>

          <View style={[styles.goalCard, styles.selectedGoal]}>
            <View style={styles.goalIcon}>
              <Text style={styles.iconText}>C</Text>
            </View>
            <Text style={[styles.goalTitle, styles.selectedGoalText]}>
              Career Advancement
            </Text>
            <Text style={styles.goalDesc}>
              Interviews, networking
            </Text>
          </View>

          <View style={styles.goalCard}>
            <View style={styles.goalIcon}>
              <Text style={styles.iconText}>A</Text>
            </View>
            <Text style={styles.goalTitle}>
              Academic English
            </Text>
            <Text style={styles.goalDesc}>
              Study, research, exams
            </Text>
          </View>

          <View style={styles.goalCard}>
            <View style={styles.goalIcon}>
              <Text style={styles.iconText}>S</Text>
            </View>
            <Text style={styles.goalTitle}>
              Social Conversations
            </Text>
            <Text style={styles.goalDesc}>
              Friends, small talk
            </Text>
          </View>

          <View style={styles.goalCard}>
            <View style={styles.goalIcon}>
              <Text style={styles.iconText}>D</Text>
            </View>
            <Text style={styles.goalTitle}>
              Daily Life
            </Text>
            <Text style={styles.goalDesc}>
              Shopping, services
            </Text>
          </View>
        </View>

        <Text style={styles.selectionHint}>
          Select up to 3 goals
        </Text>

        <View style={styles.continueButton}>
          <Text style={styles.continueText}>Continue</Text>
        </View>

        <View style={styles.placeholderBox}>
          <Text style={styles.placeholderText}>
            Goals selection placeholder - Step 4 of onboarding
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
  progressBar: {
    height: 4,
    backgroundColor: colors.neutral[200],
    borderRadius: borderRadius.full,
    marginBottom: spacing.xl,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary[500],
    borderRadius: borderRadius.full,
  },
  title: {
    fontSize: typography.fontSize['2xl'],
    fontFamily: typography.fontFamily.bold,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: typography.fontSize.base,
    fontFamily: typography.fontFamily.regular,
    color: colors.textMuted,
    marginBottom: spacing.lg,
  },
  rtlText: {
    fontFamily: typography.fontFamily.arabicBold,
    textAlign: 'right',
  },
  goalsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  goalCard: {
    width: '48%',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 2,
    borderColor: colors.border,
    ...shadows.sm,
  },
  selectedGoal: {
    borderColor: colors.primary[500],
    backgroundColor: colors.primary[50],
  },
  goalIcon: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.md,
    backgroundColor: colors.primary[100],
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  iconText: {
    fontSize: typography.fontSize.lg,
    fontFamily: typography.fontFamily.bold,
    color: colors.primary[700],
  },
  goalTitle: {
    fontSize: typography.fontSize.base,
    fontFamily: typography.fontFamily.semibold,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  selectedGoalText: {
    color: colors.primary[700],
  },
  goalDesc: {
    fontSize: typography.fontSize.sm,
    fontFamily: typography.fontFamily.regular,
    color: colors.textMuted,
  },
  selectionHint: {
    fontSize: typography.fontSize.sm,
    fontFamily: typography.fontFamily.regular,
    color: colors.textMuted,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  continueButton: {
    backgroundColor: colors.primary[700],
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  continueText: {
    fontSize: typography.fontSize.base,
    fontFamily: typography.fontFamily.semibold,
    color: colors.surface,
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
