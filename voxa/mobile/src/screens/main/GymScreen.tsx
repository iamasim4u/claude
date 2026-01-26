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

export function GymScreen() {
  const { isRTL } = useLanguage();
  const { profile } = useAuth();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.title, isRTL && styles.rtlText]}>Pronunciation Gym</Text>
        <Text style={[styles.subtitle, isRTL && styles.rtlText]}>
          Master your pronunciation with targeted practice
        </Text>

        {/* Phoneme Heatmap Placeholder */}
        <View style={styles.card}>
          <Text style={[styles.sectionTitle, isRTL && styles.rtlText]}>
            Phoneme Heatmap
          </Text>

          <View style={styles.heatmapGrid}>
            <View style={[styles.phonemeCell, styles.struggling]}>
              <Text style={styles.phonemeText}>/th/</Text>
            </View>
            <View style={[styles.phonemeCell, styles.improving]}>
              <Text style={styles.phonemeText}>/r/</Text>
            </View>
            <View style={[styles.phonemeCell, styles.mastered]}>
              <Text style={styles.phonemeText}>/s/</Text>
            </View>
            <View style={[styles.phonemeCell, styles.improving]}>
              <Text style={styles.phonemeText}>/v/</Text>
            </View>
            <View style={[styles.phonemeCell, styles.struggling]}>
              <Text style={styles.phonemeText}>/w/</Text>
            </View>
            <View style={[styles.phonemeCell, styles.mastered]}>
              <Text style={styles.phonemeText}>/p/</Text>
            </View>
          </View>

          <View style={styles.legend}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, styles.struggling]} />
              <Text style={styles.legendText}>Needs Work</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, styles.improving]} />
              <Text style={styles.legendText}>Improving</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, styles.mastered]} />
              <Text style={styles.legendText}>Mastered</Text>
            </View>
          </View>
        </View>

        <View style={styles.placeholderBox}>
          <Text style={styles.placeholderText}>
            Phoneme heatmap placeholder - Tap a phoneme to practice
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
  sectionTitle: {
    fontSize: typography.fontSize.lg,
    fontFamily: typography.fontFamily.semibold,
    color: colors.text,
    marginBottom: spacing.md,
  },
  heatmapGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  phonemeCell: {
    width: '30%',
    aspectRatio: 1,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  phonemeText: {
    fontSize: typography.fontSize.lg,
    fontFamily: typography.fontFamily.bold,
    color: colors.surface,
  },
  struggling: {
    backgroundColor: colors.phoneme.struggling,
  },
  improving: {
    backgroundColor: colors.phoneme.improving,
  },
  mastered: {
    backgroundColor: colors.phoneme.mastered,
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: spacing.xs,
  },
  legendText: {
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
