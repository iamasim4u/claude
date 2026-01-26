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

export function DiagnosticScreen() {
  const { isRTL } = useLanguage();
  const { profile } = useAuth();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '40%' }]} />
        </View>

        <Text style={[styles.title, isRTL && styles.rtlText]}>Diagnostic Test</Text>
        <Text style={[styles.subtitle, isRTL && styles.rtlText]}>
          Let's assess your current English level
        </Text>

        {/* Test Content Area */}
        <View style={styles.testArea}>
          <View style={styles.questionCard}>
            <Text style={styles.questionNumber}>Question 1 of 10</Text>
            <Text style={[styles.questionText, isRTL && styles.rtlText]}>
              Listen to the audio and select the correct response:
            </Text>

            <View style={styles.audioPlayer}>
              <View style={styles.playButton}>
                <Text style={styles.playIcon}>{'>'}</Text>
              </View>
              <View style={styles.audioWave}>
                <Text style={styles.waveText}>Audio waveform</Text>
              </View>
            </View>

            <View style={styles.optionsList}>
              <View style={styles.option}>
                <View style={styles.optionRadio} />
                <Text style={styles.optionText}>A) Hello, nice to meet you too.</Text>
              </View>
              <View style={[styles.option, styles.selectedOption]}>
                <View style={[styles.optionRadio, styles.selectedRadio]}>
                  <View style={styles.radioDot} />
                </View>
                <Text style={[styles.optionText, styles.selectedOptionText]}>
                  B) I'm fine, thank you.
                </Text>
              </View>
              <View style={styles.option}>
                <View style={styles.optionRadio} />
                <Text style={styles.optionText}>C) Yes, I understand.</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.footer}>
          <View style={styles.skipButton}>
            <Text style={styles.skipText}>Skip Test</Text>
          </View>
          <View style={styles.nextButton}>
            <Text style={styles.nextText}>Next</Text>
          </View>
        </View>

        <View style={styles.placeholderBox}>
          <Text style={styles.placeholderText}>
            Diagnostic test placeholder - Step 3 of onboarding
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
  testArea: {
    flex: 1,
  },
  questionCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    ...shadows.sm,
  },
  questionNumber: {
    fontSize: typography.fontSize.sm,
    fontFamily: typography.fontFamily.medium,
    color: colors.primary[700],
    marginBottom: spacing.sm,
  },
  questionText: {
    fontSize: typography.fontSize.lg,
    fontFamily: typography.fontFamily.medium,
    color: colors.text,
    marginBottom: spacing.md,
  },
  audioPlayer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary[50],
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  playButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary[700],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  playIcon: {
    fontSize: typography.fontSize.lg,
    color: colors.surface,
  },
  audioWave: {
    flex: 1,
    height: 32,
    backgroundColor: colors.primary[100],
    borderRadius: borderRadius.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  waveText: {
    fontSize: typography.fontSize.xs,
    color: colors.primary[500],
  },
  optionsList: {
    marginTop: spacing.sm,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.md,
    marginBottom: spacing.sm,
    backgroundColor: colors.neutral[50],
  },
  selectedOption: {
    backgroundColor: colors.primary[50],
    borderWidth: 2,
    borderColor: colors.primary[500],
  },
  optionRadio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.neutral[300],
    marginRight: spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedRadio: {
    borderColor: colors.primary[500],
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.primary[500],
  },
  optionText: {
    fontSize: typography.fontSize.base,
    fontFamily: typography.fontFamily.regular,
    color: colors.text,
    flex: 1,
  },
  selectedOptionText: {
    fontFamily: typography.fontFamily.medium,
    color: colors.primary[700],
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: spacing.md,
  },
  skipButton: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  skipText: {
    fontSize: typography.fontSize.base,
    fontFamily: typography.fontFamily.medium,
    color: colors.textMuted,
  },
  nextButton: {
    backgroundColor: colors.primary[700],
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: borderRadius.md,
  },
  nextText: {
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
    marginTop: spacing.md,
  },
  placeholderText: {
    fontSize: typography.fontSize.sm,
    fontFamily: typography.fontFamily.medium,
    color: colors.primary[700],
    textAlign: 'center',
  },
});
