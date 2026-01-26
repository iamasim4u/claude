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

export function MissionDetailScreen() {
  const { isRTL } = useLanguage();
  const { profile } = useAuth();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.title, isRTL && styles.rtlText]}>Mission Detail</Text>

        {/* Mission Card */}
        <View style={styles.missionCard}>
          <View style={styles.missionBadge}>
            <Text style={styles.badgeIcon}>!</Text>
          </View>
          <Text style={[styles.missionTitle, isRTL && styles.rtlText]}>
            Send a Professional Greeting
          </Text>
          <Text style={[styles.missionType, isRTL && styles.rtlText]}>
            Real-World Mission
          </Text>
        </View>

        {/* Description Card */}
        <View style={styles.card}>
          <Text style={[styles.sectionTitle, isRTL && styles.rtlText]}>
            Mission Objective
          </Text>
          <Text style={[styles.description, isRTL && styles.rtlText]}>
            Send a WhatsApp message to a colleague or friend using a professional English greeting. Use at least 2 phrases from your recent lessons.
          </Text>

          <View style={styles.requirementsList}>
            <View style={styles.requirementItem}>
              <View style={styles.checkBox} />
              <Text style={[styles.requirementText, isRTL && styles.rtlText]}>
                Use a formal greeting phrase
              </Text>
            </View>
            <View style={styles.requirementItem}>
              <View style={styles.checkBox} />
              <Text style={[styles.requirementText, isRTL && styles.rtlText]}>
                Include a polite closing
              </Text>
            </View>
            <View style={styles.requirementItem}>
              <View style={styles.checkBox} />
              <Text style={[styles.requirementText, isRTL && styles.rtlText]}>
                Take a screenshot as proof
              </Text>
            </View>
          </View>
        </View>

        {/* Status Card */}
        <View style={styles.card}>
          <Text style={[styles.sectionTitle, isRTL && styles.rtlText]}>
            Status
          </Text>

          <View style={styles.statusRow}>
            <View style={styles.statusItem}>
              <Text style={styles.statusLabel}>Due Date</Text>
              <Text style={styles.statusValue}>In 2 days</Text>
            </View>
            <View style={styles.statusItem}>
              <Text style={styles.statusLabel}>Reward</Text>
              <Text style={[styles.statusValue, styles.rewardText]}>+50 XP</Text>
            </View>
          </View>

          <View style={styles.progressSection}>
            <Text style={styles.progressLabel}>Progress</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '0%' }]} />
            </View>
            <Text style={styles.progressText}>Not started</Text>
          </View>
        </View>

        {/* Action Button */}
        <View style={styles.submitButton}>
          <Text style={styles.submitText}>Submit Mission</Text>
        </View>

        <View style={styles.placeholderBox}>
          <Text style={styles.placeholderText}>
            Mission detail placeholder - Complete real-world tasks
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
  missionCard: {
    backgroundColor: colors.accent[600],
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  missionBadge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  badgeIcon: {
    fontSize: typography.fontSize['2xl'],
    fontFamily: typography.fontFamily.bold,
    color: colors.accent[600],
  },
  missionTitle: {
    fontSize: typography.fontSize.xl,
    fontFamily: typography.fontFamily.bold,
    color: colors.surface,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  missionType: {
    fontSize: typography.fontSize.sm,
    fontFamily: typography.fontFamily.medium,
    color: colors.accent[100],
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...shadows.sm,
  },
  sectionTitle: {
    fontSize: typography.fontSize.lg,
    fontFamily: typography.fontFamily.semibold,
    color: colors.text,
    marginBottom: spacing.md,
  },
  description: {
    fontSize: typography.fontSize.base,
    fontFamily: typography.fontFamily.regular,
    color: colors.text,
    lineHeight: typography.fontSize.base * typography.lineHeight.relaxed,
    marginBottom: spacing.md,
  },
  requirementsList: {
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  requirementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  checkBox: {
    width: 20,
    height: 20,
    borderRadius: borderRadius.sm,
    borderWidth: 2,
    borderColor: colors.neutral[300],
    marginRight: spacing.sm,
  },
  requirementText: {
    fontSize: typography.fontSize.base,
    fontFamily: typography.fontFamily.regular,
    color: colors.text,
    flex: 1,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: spacing.md,
  },
  statusItem: {
    alignItems: 'center',
  },
  statusLabel: {
    fontSize: typography.fontSize.sm,
    fontFamily: typography.fontFamily.regular,
    color: colors.textMuted,
    marginBottom: spacing.xs,
  },
  statusValue: {
    fontSize: typography.fontSize.lg,
    fontFamily: typography.fontFamily.semibold,
    color: colors.text,
  },
  rewardText: {
    color: colors.secondary[600],
  },
  progressSection: {
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  progressLabel: {
    fontSize: typography.fontSize.sm,
    fontFamily: typography.fontFamily.medium,
    color: colors.textMuted,
    marginBottom: spacing.xs,
  },
  progressBar: {
    height: 8,
    backgroundColor: colors.neutral[200],
    borderRadius: borderRadius.full,
    marginBottom: spacing.xs,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.accent[500],
    borderRadius: borderRadius.full,
  },
  progressText: {
    fontSize: typography.fontSize.sm,
    fontFamily: typography.fontFamily.regular,
    color: colors.textMuted,
  },
  submitButton: {
    backgroundColor: colors.accent[600],
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  submitText: {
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
