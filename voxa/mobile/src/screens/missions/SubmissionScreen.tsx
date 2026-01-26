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

export function SubmissionScreen() {
  const { isRTL } = useLanguage();
  const { profile } = useAuth();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.title, isRTL && styles.rtlText]}>Submission</Text>
        <Text style={[styles.subtitle, isRTL && styles.rtlText]}>
          Submit proof of your mission completion
        </Text>

        {/* Mission Summary */}
        <View style={styles.card}>
          <Text style={[styles.missionName, isRTL && styles.rtlText]}>
            Send a Professional Greeting
          </Text>
          <Text style={[styles.missionDesc, isRTL && styles.rtlText]}>
            Upload a screenshot of your WhatsApp message
          </Text>
        </View>

        {/* Upload Area */}
        <View style={styles.uploadCard}>
          <View style={styles.uploadIcon}>
            <Text style={styles.uploadIconText}>+</Text>
          </View>
          <Text style={[styles.uploadTitle, isRTL && styles.rtlText]}>
            Upload Screenshot
          </Text>
          <Text style={[styles.uploadHint, isRTL && styles.rtlText]}>
            Tap to select an image from your gallery
          </Text>
        </View>

        {/* Notes Section */}
        <View style={styles.card}>
          <Text style={[styles.sectionTitle, isRTL && styles.rtlText]}>
            Add Notes (Optional)
          </Text>
          <View style={styles.notesInput}>
            <Text style={styles.notesPlaceholder}>
              Describe what you learned from this mission...
            </Text>
          </View>
        </View>

        {/* Checklist */}
        <View style={styles.card}>
          <Text style={[styles.sectionTitle, isRTL && styles.rtlText]}>
            Requirements Checklist
          </Text>

          <View style={styles.checkItem}>
            <View style={[styles.checkBox, styles.checked]}>
              <Text style={styles.checkMark}>OK</Text>
            </View>
            <Text style={[styles.checkText, isRTL && styles.rtlText]}>
              Screenshot uploaded
            </Text>
          </View>

          <View style={styles.checkItem}>
            <View style={styles.checkBox} />
            <Text style={[styles.checkText, isRTL && styles.rtlText]}>
              Shows formal greeting phrase
            </Text>
          </View>

          <View style={styles.checkItem}>
            <View style={styles.checkBox} />
            <Text style={[styles.checkText, isRTL && styles.rtlText]}>
              Includes polite closing
            </Text>
          </View>
        </View>

        {/* Submit Button */}
        <View style={styles.submitButton}>
          <Text style={styles.submitText}>Submit for Review</Text>
        </View>

        <View style={styles.placeholderBox}>
          <Text style={styles.placeholderText}>
            Submission placeholder - Upload proof and submit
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
  missionName: {
    fontSize: typography.fontSize.lg,
    fontFamily: typography.fontFamily.semibold,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  missionDesc: {
    fontSize: typography.fontSize.sm,
    fontFamily: typography.fontFamily.regular,
    color: colors.textMuted,
  },
  uploadCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.xl,
    marginBottom: spacing.md,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.primary[300],
    borderStyle: 'dashed',
  },
  uploadIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.primary[100],
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  uploadIconText: {
    fontSize: typography.fontSize['3xl'],
    fontFamily: typography.fontFamily.bold,
    color: colors.primary[700],
  },
  uploadTitle: {
    fontSize: typography.fontSize.lg,
    fontFamily: typography.fontFamily.semibold,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  uploadHint: {
    fontSize: typography.fontSize.sm,
    fontFamily: typography.fontFamily.regular,
    color: colors.textMuted,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: typography.fontSize.base,
    fontFamily: typography.fontFamily.semibold,
    color: colors.text,
    marginBottom: spacing.md,
  },
  notesInput: {
    backgroundColor: colors.neutral[100],
    borderRadius: borderRadius.md,
    padding: spacing.md,
    minHeight: 100,
  },
  notesPlaceholder: {
    fontSize: typography.fontSize.base,
    fontFamily: typography.fontFamily.regular,
    color: colors.textMuted,
  },
  checkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  checkBox: {
    width: 24,
    height: 24,
    borderRadius: borderRadius.sm,
    borderWidth: 2,
    borderColor: colors.neutral[300],
    marginRight: spacing.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checked: {
    backgroundColor: colors.success[500],
    borderColor: colors.success[500],
  },
  checkMark: {
    fontSize: typography.fontSize.xs,
    fontFamily: typography.fontFamily.bold,
    color: colors.surface,
  },
  checkText: {
    fontSize: typography.fontSize.base,
    fontFamily: typography.fontFamily.regular,
    color: colors.text,
    flex: 1,
  },
  submitButton: {
    backgroundColor: colors.primary[700],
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
