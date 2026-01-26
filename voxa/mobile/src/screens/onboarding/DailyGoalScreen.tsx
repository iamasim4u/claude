import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { colors, spacing, typography, borderRadius, shadows } from '@/utils/theme';

export function DailyGoalScreen() {
  const { isRTL } = useLanguage();
  const { profile } = useAuth();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '70%' }]} />
        </View>

        <Text style={[styles.title, isRTL && styles.rtlText]}>Daily Goal</Text>
        <Text style={[styles.subtitle, isRTL && styles.rtlText]}>
          How much time can you practice each day?
        </Text>

        {/* Goal Options */}
        <View style={styles.optionsContainer}>
          <View style={styles.goalOption}>
            <View style={styles.goalInfo}>
              <Text style={styles.goalTime}>5 min</Text>
              <Text style={styles.goalLabel}>Casual</Text>
            </View>
            <Text style={styles.goalDesc}>Perfect for busy days</Text>
          </View>

          <View style={[styles.goalOption, styles.selectedOption]}>
            <View style={styles.goalInfo}>
              <Text style={[styles.goalTime, styles.selectedText]}>15 min</Text>
              <Text style={[styles.goalLabel, styles.selectedText]}>Regular</Text>
            </View>
            <Text style={[styles.goalDesc, styles.selectedDesc]}>
              Recommended for steady progress
            </Text>
            <View style={styles.recommendedBadge}>
              <Text style={styles.recommendedText}>Recommended</Text>
            </View>
          </View>

          <View style={styles.goalOption}>
            <View style={styles.goalInfo}>
              <Text style={styles.goalTime}>30 min</Text>
              <Text style={styles.goalLabel}>Serious</Text>
            </View>
            <Text style={styles.goalDesc}>Fast track your learning</Text>
          </View>

          <View style={styles.goalOption}>
            <View style={styles.goalInfo}>
              <Text style={styles.goalTime}>60 min</Text>
              <Text style={styles.goalLabel}>Intensive</Text>
            </View>
            <Text style={styles.goalDesc}>Maximum results</Text>
          </View>
        </View>

        <View style={styles.motivationCard}>
          <Text style={[styles.motivationTitle, isRTL && styles.rtlText]}>
            Consistency is key!
          </Text>
          <Text style={[styles.motivationText, isRTL && styles.rtlText]}>
            15 minutes daily is more effective than 2 hours once a week.
          </Text>
        </View>

        <View style={styles.continueButton}>
          <Text style={styles.continueText}>Continue</Text>
        </View>

        <View style={styles.placeholderBox}>
          <Text style={styles.placeholderText}>
            Daily goal setting placeholder - Step 5 of onboarding
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    padding: spacing.md,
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
  optionsContainer: {
    marginBottom: spacing.md,
  },
  goalOption: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.border,
    ...shadows.sm,
  },
  selectedOption: {
    borderColor: colors.primary[500],
    backgroundColor: colors.primary[50],
  },
  goalInfo: {
    marginRight: spacing.md,
    alignItems: 'center',
    minWidth: 70,
  },
  goalTime: {
    fontSize: typography.fontSize.xl,
    fontFamily: typography.fontFamily.bold,
    color: colors.text,
  },
  goalLabel: {
    fontSize: typography.fontSize.sm,
    fontFamily: typography.fontFamily.medium,
    color: colors.textMuted,
  },
  selectedText: {
    color: colors.primary[700],
  },
  goalDesc: {
    flex: 1,
    fontSize: typography.fontSize.sm,
    fontFamily: typography.fontFamily.regular,
    color: colors.textMuted,
  },
  selectedDesc: {
    color: colors.primary[600],
  },
  recommendedBadge: {
    backgroundColor: colors.secondary[500],
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  recommendedText: {
    fontSize: typography.fontSize.xs,
    fontFamily: typography.fontFamily.semibold,
    color: colors.surface,
  },
  motivationCard: {
    backgroundColor: colors.primary[700],
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  motivationTitle: {
    fontSize: typography.fontSize.base,
    fontFamily: typography.fontFamily.semibold,
    color: colors.surface,
    marginBottom: spacing.xs,
  },
  motivationText: {
    fontSize: typography.fontSize.sm,
    fontFamily: typography.fontFamily.regular,
    color: colors.primary[100],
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
    padding: spacing.md,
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
