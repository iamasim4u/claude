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

export function PermissionsScreen() {
  const { isRTL } = useLanguage();
  const { profile } = useAuth();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '95%' }]} />
        </View>

        <Text style={[styles.title, isRTL && styles.rtlText]}>Permissions</Text>
        <Text style={[styles.subtitle, isRTL && styles.rtlText]}>
          Enable these permissions for the best experience
        </Text>

        {/* Permissions List */}
        <View style={styles.permissionsCard}>
          <View style={styles.permissionItem}>
            <View style={styles.permissionIcon}>
              <Text style={styles.iconText}>MIC</Text>
            </View>
            <View style={styles.permissionContent}>
              <Text style={[styles.permissionTitle, isRTL && styles.rtlText]}>
                Microphone
              </Text>
              <Text style={[styles.permissionDesc, isRTL && styles.rtlText]}>
                Required for pronunciation practice
              </Text>
            </View>
            <View style={[styles.permissionStatus, styles.required]}>
              <Text style={styles.statusText}>Required</Text>
            </View>
          </View>

          <View style={styles.permissionItem}>
            <View style={styles.permissionIcon}>
              <Text style={styles.iconText}>BELL</Text>
            </View>
            <View style={styles.permissionContent}>
              <Text style={[styles.permissionTitle, isRTL && styles.rtlText]}>
                Notifications
              </Text>
              <Text style={[styles.permissionDesc, isRTL && styles.rtlText]}>
                Get reminders to practice daily
              </Text>
            </View>
            <View style={[styles.permissionStatus, styles.optional]}>
              <Text style={styles.statusTextOptional}>Optional</Text>
            </View>
          </View>

          <View style={styles.permissionItem}>
            <View style={styles.permissionIcon}>
              <Text style={styles.iconText}>IMG</Text>
            </View>
            <View style={styles.permissionContent}>
              <Text style={[styles.permissionTitle, isRTL && styles.rtlText]}>
                Photos
              </Text>
              <Text style={[styles.permissionDesc, isRTL && styles.rtlText]}>
                Upload mission screenshots
              </Text>
            </View>
            <View style={[styles.permissionStatus, styles.optional]}>
              <Text style={styles.statusTextOptional}>Optional</Text>
            </View>
          </View>
        </View>

        {/* Privacy Note */}
        <View style={styles.privacyNote}>
          <Text style={styles.privacyIcon}>!</Text>
          <Text style={[styles.privacyText, isRTL && styles.rtlText]}>
            Your privacy matters. Audio recordings are processed securely and never shared with third parties.
          </Text>
        </View>

        <View style={styles.buttonContainer}>
          <View style={styles.allowButton}>
            <Text style={styles.allowText}>Allow Permissions</Text>
          </View>

          <View style={styles.skipButton}>
            <Text style={styles.skipText}>Skip for Now</Text>
          </View>
        </View>

        <View style={styles.placeholderBox}>
          <Text style={styles.placeholderText}>
            Permissions request placeholder - Final step of onboarding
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
  permissionsCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...shadows.sm,
  },
  permissionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  permissionIcon: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    backgroundColor: colors.primary[100],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  iconText: {
    fontSize: typography.fontSize.xs,
    fontFamily: typography.fontFamily.bold,
    color: colors.primary[700],
  },
  permissionContent: {
    flex: 1,
  },
  permissionTitle: {
    fontSize: typography.fontSize.base,
    fontFamily: typography.fontFamily.semibold,
    color: colors.text,
  },
  permissionDesc: {
    fontSize: typography.fontSize.sm,
    fontFamily: typography.fontFamily.regular,
    color: colors.textMuted,
  },
  permissionStatus: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  required: {
    backgroundColor: colors.primary[100],
  },
  optional: {
    backgroundColor: colors.neutral[100],
  },
  statusText: {
    fontSize: typography.fontSize.xs,
    fontFamily: typography.fontFamily.semibold,
    color: colors.primary[700],
  },
  statusTextOptional: {
    fontSize: typography.fontSize.xs,
    fontFamily: typography.fontFamily.medium,
    color: colors.textMuted,
  },
  privacyNote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.primary[50],
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  privacyIcon: {
    fontSize: typography.fontSize.lg,
    fontFamily: typography.fontFamily.bold,
    color: colors.primary[700],
    marginRight: spacing.sm,
  },
  privacyText: {
    flex: 1,
    fontSize: typography.fontSize.sm,
    fontFamily: typography.fontFamily.regular,
    color: colors.primary[700],
    lineHeight: typography.fontSize.sm * typography.lineHeight.relaxed,
  },
  buttonContainer: {
    marginTop: 'auto',
  },
  allowButton: {
    backgroundColor: colors.primary[700],
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  allowText: {
    fontSize: typography.fontSize.base,
    fontFamily: typography.fontFamily.semibold,
    color: colors.surface,
  },
  skipButton: {
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  skipText: {
    fontSize: typography.fontSize.base,
    fontFamily: typography.fontFamily.medium,
    color: colors.textMuted,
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
