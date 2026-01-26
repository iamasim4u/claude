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

export function SessionPlayerScreen() {
  const { isRTL } = useLanguage();
  const { profile } = useAuth();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={[styles.title, isRTL && styles.rtlText]}>Session Player</Text>
        <Text style={[styles.subtitle, isRTL && styles.rtlText]}>
          Lesson 3: Making Small Talk
        </Text>

        {/* Session Content Area */}
        <View style={styles.sessionArea}>
          <View style={styles.contentCard}>
            <Text style={[styles.instructionText, isRTL && styles.rtlText]}>
              Listen and repeat the following phrase:
            </Text>

            <View style={styles.phraseBox}>
              <Text style={styles.phraseText}>
                "It's nice to meet you!"
              </Text>
            </View>

            <View style={styles.translationBox}>
              <Text style={styles.translationText}>
                Translation: "Tasharrafna!"
              </Text>
            </View>
          </View>
        </View>

        {/* Player Controls Placeholder */}
        <View style={styles.controlsCard}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '35%' }]} />
          </View>
          <Text style={styles.timeText}>1:24 / 4:00</Text>

          <View style={styles.controls}>
            <View style={styles.controlButton}>
              <Text style={styles.controlIcon}>|{'<'}</Text>
            </View>
            <View style={[styles.controlButton, styles.playButton]}>
              <Text style={styles.playIcon}>||</Text>
            </View>
            <View style={styles.controlButton}>
              <Text style={styles.controlIcon}>{'>'}|</Text>
            </View>
          </View>

          <View style={styles.actionButtons}>
            <View style={styles.actionButton}>
              <Text style={styles.actionText}>Repeat</Text>
            </View>
            <View style={[styles.actionButton, styles.recordButton]}>
              <Text style={styles.recordText}>Record</Text>
            </View>
          </View>
        </View>

        <View style={styles.placeholderBox}>
          <Text style={styles.placeholderText}>
            Session player placeholder - Interactive lesson content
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
  title: {
    fontSize: typography.fontSize['2xl'],
    fontFamily: typography.fontFamily.bold,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: typography.fontSize.base,
    fontFamily: typography.fontFamily.medium,
    color: colors.primary[700],
    marginBottom: spacing.lg,
  },
  rtlText: {
    fontFamily: typography.fontFamily.arabicBold,
    textAlign: 'right',
  },
  sessionArea: {
    flex: 1,
    justifyContent: 'center',
  },
  contentCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadows.sm,
  },
  instructionText: {
    fontSize: typography.fontSize.base,
    fontFamily: typography.fontFamily.regular,
    color: colors.textMuted,
    marginBottom: spacing.md,
  },
  phraseBox: {
    backgroundColor: colors.primary[50],
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    marginBottom: spacing.md,
    alignItems: 'center',
  },
  phraseText: {
    fontSize: typography.fontSize.xl,
    fontFamily: typography.fontFamily.semibold,
    color: colors.primary[700],
  },
  translationBox: {
    alignItems: 'center',
  },
  translationText: {
    fontSize: typography.fontSize.sm,
    fontFamily: typography.fontFamily.regular,
    color: colors.textMuted,
  },
  controlsCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginTop: spacing.md,
    ...shadows.sm,
  },
  progressBar: {
    height: 4,
    backgroundColor: colors.neutral[200],
    borderRadius: borderRadius.full,
    marginBottom: spacing.xs,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary[500],
    borderRadius: borderRadius.full,
  },
  timeText: {
    fontSize: typography.fontSize.xs,
    fontFamily: typography.fontFamily.regular,
    color: colors.textMuted,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  controlButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.neutral[100],
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: spacing.sm,
  },
  playButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.primary[700],
  },
  controlIcon: {
    fontSize: typography.fontSize.lg,
    color: colors.text,
  },
  playIcon: {
    fontSize: typography.fontSize.xl,
    fontFamily: typography.fontFamily.bold,
    color: colors.surface,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  actionButton: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.md,
    backgroundColor: colors.neutral[100],
  },
  actionText: {
    fontSize: typography.fontSize.base,
    fontFamily: typography.fontFamily.medium,
    color: colors.text,
  },
  recordButton: {
    backgroundColor: colors.accent[600],
  },
  recordText: {
    fontSize: typography.fontSize.base,
    fontFamily: typography.fontFamily.medium,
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
    marginTop: spacing.md,
  },
  placeholderText: {
    fontSize: typography.fontSize.sm,
    fontFamily: typography.fontFamily.medium,
    color: colors.primary[700],
    textAlign: 'center',
  },
});
