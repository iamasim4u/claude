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

export function LearnScreen() {
  const { isRTL } = useLanguage();
  const { profile } = useAuth();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.title, isRTL && styles.rtlText]}>Learn</Text>
        <Text style={[styles.subtitle, isRTL && styles.rtlText]}>
          Your language courses
        </Text>

        {/* Courses List Placeholder */}
        <View style={styles.card}>
          <View style={styles.courseItem}>
            <View style={styles.courseIcon}>
              <Text style={styles.iconText}>1</Text>
            </View>
            <View style={styles.courseInfo}>
              <Text style={[styles.courseName, isRTL && styles.rtlText]}>
                Business English Basics
              </Text>
              <Text style={[styles.courseProgress, isRTL && styles.rtlText]}>
                12 of 24 lessons completed
              </Text>
            </View>
          </View>

          <View style={styles.courseItem}>
            <View style={styles.courseIcon}>
              <Text style={styles.iconText}>2</Text>
            </View>
            <View style={styles.courseInfo}>
              <Text style={[styles.courseName, isRTL && styles.rtlText]}>
                Professional Conversations
              </Text>
              <Text style={[styles.courseProgress, isRTL && styles.rtlText]}>
                Not started
              </Text>
            </View>
          </View>

          <View style={styles.courseItem}>
            <View style={styles.courseIcon}>
              <Text style={styles.iconText}>3</Text>
            </View>
            <View style={styles.courseInfo}>
              <Text style={[styles.courseName, isRTL && styles.rtlText]}>
                Email Writing Mastery
              </Text>
              <Text style={[styles.courseProgress, isRTL && styles.rtlText]}>
                Coming soon
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.placeholderBox}>
          <Text style={styles.placeholderText}>
            Course list placeholder - Tap a course to view details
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
    fontSize: typography.fontSize.base,
    fontFamily: typography.fontFamily.regular,
    color: colors.textMuted,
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
  courseItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  courseIcon: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.md,
    backgroundColor: colors.primary[100],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  iconText: {
    fontSize: typography.fontSize.lg,
    fontFamily: typography.fontFamily.bold,
    color: colors.primary[700],
  },
  courseInfo: {
    flex: 1,
  },
  courseName: {
    fontSize: typography.fontSize.base,
    fontFamily: typography.fontFamily.semibold,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  courseProgress: {
    fontSize: typography.fontSize.sm,
    fontFamily: typography.fontFamily.regular,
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
