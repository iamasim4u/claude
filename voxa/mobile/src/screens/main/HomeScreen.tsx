import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { colors, spacing, typography, borderRadius, shadows } from '@/utils/theme';

export function HomeScreen() {
  const { t, isRTL } = useLanguage();
  const { profile } = useAuth();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return t('home.greeting.morning');
    if (hour < 17) return t('home.greeting.afternoon');
    return t('home.greeting.evening');
  };

  const firstName = profile?.full_name?.split(' ')[0] || '';

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={[styles.header, isRTL && styles.headerRTL]}>
          <View>
            <Text style={[styles.greeting, isRTL && styles.rtlText]}>
              {getGreeting()}, {firstName}!
            </Text>
          </View>
          <TouchableOpacity style={styles.notificationButton}>
            <Ionicons name="notifications-outline" size={24} color={colors.text} />
            <View style={styles.notificationBadge} />
          </TouchableOpacity>
        </View>

        {/* Streak Card */}
        <View style={[styles.card, styles.streakCard]}>
          <View style={[styles.streakHeader, isRTL && styles.rowRTL]}>
            <View style={styles.streakIcon}>
              <Text style={styles.fireEmoji}>🔥</Text>
            </View>
            <View>
              <Text style={[styles.streakNumber, isRTL && styles.rtlText]}>5</Text>
              <Text style={[styles.streakLabel, isRTL && styles.rtlText]}>
                {t('home.streak.title')}
              </Text>
            </View>
          </View>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '65%' }]} />
          </View>
          <Text style={[styles.progressText, isRTL && styles.rtlText]}>
            65% to next level
          </Text>
        </View>

        {/* Today's Plan */}
        <View style={styles.card}>
          <Text style={[styles.sectionTitle, isRTL && styles.rtlText]}>
            📋 {t('home.todaysPlan.title')}
          </Text>

          <View style={styles.planItem}>
            <View style={styles.planCheckbox} />
            <Text style={[styles.planText, isRTL && styles.rtlText]}>
              Lesson: Greetings Part 2
            </Text>
          </View>

          <View style={styles.planItem}>
            <View style={styles.planCheckbox} />
            <Text style={[styles.planText, isRTL && styles.rtlText]}>
              Pronunciation: /th/ sounds
            </Text>
          </View>

          <View style={styles.planItem}>
            <View style={styles.planCheckbox} />
            <Text style={[styles.planText, isRTL && styles.rtlText]}>
              Review: 12 words due
            </Text>
          </View>

          <TouchableOpacity style={styles.startButton}>
            <Text style={styles.startButtonText}>
              {t('home.todaysPlan.start')}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Active Mission */}
        <View style={styles.card}>
          <Text style={[styles.sectionTitle, isRTL && styles.rtlText]}>
            🎯 {t('home.activeMission.title')}
          </Text>

          <Text style={[styles.missionTitle, isRTL && styles.rtlText]}>
            Send a professional greeting WhatsApp message
          </Text>

          <View style={[styles.missionFooter, isRTL && styles.rowRTL]}>
            <Text style={[styles.missionDue, isRTL && styles.rtlText]}>
              {t('home.activeMission.dueIn', { days: 2 })}
            </Text>
            <TouchableOpacity style={styles.submitButton}>
              <Text style={styles.submitButtonText}>
                {t('home.activeMission.submit')}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Instructor Card */}
        <View style={styles.card}>
          <Text style={[styles.sectionTitle, isRTL && styles.rtlText]}>
            💬 {t('home.instructor.title')}
          </Text>

          <View style={[styles.instructorMessage, isRTL && styles.rowRTL]}>
            <View style={styles.instructorAvatar}>
              <Text style={styles.avatarText}>👩‍🏫</Text>
            </View>
            <View style={styles.messageContent}>
              <Text style={[styles.messageSender, isRTL && styles.rtlText]}>
                Coach replied to your message
              </Text>
              <Text style={[styles.messageTime, isRTL && styles.rtlText]}>
                2 hours ago
              </Text>
            </View>
          </View>

          <TouchableOpacity style={styles.viewChatButton}>
            <Text style={styles.viewChatText}>
              {t('home.instructor.viewChat')}
            </Text>
            <Ionicons
              name={isRTL ? 'chevron-back' : 'chevron-forward'}
              size={20}
              color={colors.primary[700]}
            />
          </TouchableOpacity>
        </View>

        {/* Progress This Week */}
        <View style={styles.card}>
          <Text style={[styles.sectionTitle, isRTL && styles.rtlText]}>
            📊 {t('home.progress.title')}
          </Text>

          <View style={styles.progressItem}>
            <Text style={[styles.progressLabel, isRTL && styles.rtlText]}>
              {t('home.progress.speaking')}
            </Text>
            <View style={styles.progressBarSmall}>
              <View style={[styles.progressFillSmall, { width: '60%' }]} />
            </View>
            <Text style={styles.progressPercent}>60%</Text>
          </View>

          <View style={styles.progressItem}>
            <Text style={[styles.progressLabel, isRTL && styles.rtlText]}>
              {t('home.progress.listening')}
            </Text>
            <View style={styles.progressBarSmall}>
              <View style={[styles.progressFillSmall, { width: '80%' }]} />
            </View>
            <Text style={styles.progressPercent}>80%</Text>
          </View>

          <View style={styles.progressItem}>
            <Text style={[styles.progressLabel, isRTL && styles.rtlText]}>
              {t('home.progress.vocabulary')}
            </Text>
            <View style={styles.progressBarSmall}>
              <View style={[styles.progressFillSmall, { width: '70%' }]} />
            </View>
            <Text style={styles.progressPercent}>70%</Text>
          </View>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  headerRTL: {
    flexDirection: 'row-reverse',
  },
  greeting: {
    fontSize: typography.fontSize.xl,
    fontFamily: typography.fontFamily.bold,
    color: colors.text,
  },
  rtlText: {
    fontFamily: typography.fontFamily.arabicBold,
    textAlign: 'right',
  },
  notificationButton: {
    position: 'relative',
    padding: spacing.sm,
  },
  notificationBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.accent[600],
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...shadows.sm,
  },
  streakCard: {
    backgroundColor: colors.primary[700],
  },
  streakHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  rowRTL: {
    flexDirection: 'row-reverse',
  },
  streakIcon: {
    marginRight: spacing.md,
  },
  fireEmoji: {
    fontSize: 32,
  },
  streakNumber: {
    fontSize: typography.fontSize['3xl'],
    fontFamily: typography.fontFamily.bold,
    color: colors.surface,
  },
  streakLabel: {
    fontSize: typography.fontSize.sm,
    fontFamily: typography.fontFamily.medium,
    color: colors.primary[100],
  },
  progressBar: {
    height: 8,
    backgroundColor: colors.primary[600],
    borderRadius: borderRadius.full,
    marginBottom: spacing.xs,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.secondary[400],
    borderRadius: borderRadius.full,
  },
  progressText: {
    fontSize: typography.fontSize.sm,
    fontFamily: typography.fontFamily.regular,
    color: colors.primary[100],
  },
  sectionTitle: {
    fontSize: typography.fontSize.lg,
    fontFamily: typography.fontFamily.semibold,
    color: colors.text,
    marginBottom: spacing.md,
  },
  planItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  planCheckbox: {
    width: 20,
    height: 20,
    borderRadius: borderRadius.sm,
    borderWidth: 2,
    borderColor: colors.neutral[300],
    marginRight: spacing.sm,
  },
  planText: {
    fontSize: typography.fontSize.base,
    fontFamily: typography.fontFamily.regular,
    color: colors.text,
    flex: 1,
  },
  startButton: {
    backgroundColor: colors.primary[700],
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    marginTop: spacing.md,
  },
  startButtonText: {
    fontSize: typography.fontSize.base,
    fontFamily: typography.fontFamily.semibold,
    color: colors.surface,
  },
  missionTitle: {
    fontSize: typography.fontSize.base,
    fontFamily: typography.fontFamily.medium,
    color: colors.text,
    marginBottom: spacing.md,
  },
  missionFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  missionDue: {
    fontSize: typography.fontSize.sm,
    fontFamily: typography.fontFamily.regular,
    color: colors.textMuted,
  },
  submitButton: {
    backgroundColor: colors.accent[600],
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.md,
  },
  submitButtonText: {
    fontSize: typography.fontSize.sm,
    fontFamily: typography.fontFamily.semibold,
    color: colors.surface,
  },
  instructorMessage: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  instructorAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary[100],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  avatarText: {
    fontSize: 24,
  },
  messageContent: {
    flex: 1,
  },
  messageSender: {
    fontSize: typography.fontSize.base,
    fontFamily: typography.fontFamily.medium,
    color: colors.text,
  },
  messageTime: {
    fontSize: typography.fontSize.sm,
    fontFamily: typography.fontFamily.regular,
    color: colors.textMuted,
  },
  viewChatButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  viewChatText: {
    fontSize: typography.fontSize.base,
    fontFamily: typography.fontFamily.semibold,
    color: colors.primary[700],
    marginRight: spacing.xs,
  },
  progressItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  progressLabel: {
    fontSize: typography.fontSize.sm,
    fontFamily: typography.fontFamily.medium,
    color: colors.text,
    width: 80,
  },
  progressBarSmall: {
    flex: 1,
    height: 6,
    backgroundColor: colors.neutral[200],
    borderRadius: borderRadius.full,
    marginHorizontal: spacing.sm,
  },
  progressFillSmall: {
    height: '100%',
    backgroundColor: colors.primary[500],
    borderRadius: borderRadius.full,
  },
  progressPercent: {
    fontSize: typography.fontSize.sm,
    fontFamily: typography.fontFamily.semibold,
    color: colors.text,
    width: 40,
    textAlign: 'right',
  },
});
