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

export function CourseDetailScreen() {
  const { isRTL } = useLanguage();
  const { profile } = useAuth();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.title, isRTL && styles.rtlText]}>Course Detail</Text>
        <Text style={[styles.subtitle, isRTL && styles.rtlText]}>
          Business English Basics
        </Text>

        {/* Course Info Card */}
        <View style={styles.card}>
          <View style={styles.courseHeader}>
            <View style={styles.courseBadge}>
              <Text style={styles.badgeText}>A1-A2</Text>
            </View>
            <Text style={[styles.duration, isRTL && styles.rtlText]}>
              24 lessons - 12 hours
            </Text>
          </View>

          <Text style={[styles.description, isRTL && styles.rtlText]}>
            Master the fundamentals of business English communication. Learn essential vocabulary, phrases, and expressions for professional settings.
          </Text>

          <View style={styles.progressSection}>
            <Text style={styles.progressLabel}>Progress: 50%</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '50%' }]} />
            </View>
          </View>
        </View>

        {/* Lessons List Placeholder */}
        <View style={styles.card}>
          <Text style={[styles.sectionTitle, isRTL && styles.rtlText]}>
            Lessons
          </Text>

          <View style={styles.lessonItem}>
            <View style={[styles.lessonStatus, styles.completed]} />
            <Text style={[styles.lessonTitle, isRTL && styles.rtlText]}>
              1. Introduction to Business English
            </Text>
          </View>

          <View style={styles.lessonItem}>
            <View style={[styles.lessonStatus, styles.completed]} />
            <Text style={[styles.lessonTitle, isRTL && styles.rtlText]}>
              2. Professional Greetings
            </Text>
          </View>

          <View style={styles.lessonItem}>
            <View style={[styles.lessonStatus, styles.current]} />
            <Text style={[styles.lessonTitle, isRTL && styles.rtlText]}>
              3. Making Small Talk
            </Text>
          </View>

          <View style={styles.lessonItem}>
            <View style={[styles.lessonStatus, styles.locked]} />
            <Text style={[styles.lessonTitle, styles.lockedText, isRTL && styles.rtlText]}>
              4. Email Basics
            </Text>
          </View>
        </View>

        <View style={styles.placeholderBox}>
          <Text style={styles.placeholderText}>
            Course detail placeholder - Tap a lesson to start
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
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: typography.fontSize.lg,
    fontFamily: typography.fontFamily.medium,
    color: colors.primary[700],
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
  courseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  courseBadge: {
    backgroundColor: colors.primary[100],
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
    marginRight: spacing.md,
  },
  badgeText: {
    fontSize: typography.fontSize.sm,
    fontFamily: typography.fontFamily.semibold,
    color: colors.primary[700],
  },
  duration: {
    fontSize: typography.fontSize.sm,
    fontFamily: typography.fontFamily.regular,
    color: colors.textMuted,
  },
  description: {
    fontSize: typography.fontSize.base,
    fontFamily: typography.fontFamily.regular,
    color: colors.text,
    lineHeight: typography.fontSize.base * typography.lineHeight.relaxed,
    marginBottom: spacing.md,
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
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary[500],
    borderRadius: borderRadius.full,
  },
  sectionTitle: {
    fontSize: typography.fontSize.lg,
    fontFamily: typography.fontFamily.semibold,
    color: colors.text,
    marginBottom: spacing.md,
  },
  lessonItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  lessonStatus: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: spacing.md,
  },
  completed: {
    backgroundColor: colors.success[500],
  },
  current: {
    backgroundColor: colors.primary[500],
  },
  locked: {
    backgroundColor: colors.neutral[300],
  },
  lessonTitle: {
    fontSize: typography.fontSize.base,
    fontFamily: typography.fontFamily.regular,
    color: colors.text,
    flex: 1,
  },
  lockedText: {
    color: colors.textMuted,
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
