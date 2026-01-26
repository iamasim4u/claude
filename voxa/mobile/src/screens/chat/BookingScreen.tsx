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

export function BookingScreen() {
  const { isRTL } = useLanguage();
  const { profile } = useAuth();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.title, isRTL && styles.rtlText]}>Booking</Text>
        <Text style={[styles.subtitle, isRTL && styles.rtlText]}>
          Schedule a live session with your instructor
        </Text>

        {/* Instructor Card */}
        <View style={styles.card}>
          <View style={styles.instructorRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>JD</Text>
            </View>
            <View style={styles.instructorInfo}>
              <Text style={[styles.instructorName, isRTL && styles.rtlText]}>
                John Davis
              </Text>
              <Text style={[styles.instructorTitle, isRTL && styles.rtlText]}>
                Business English Specialist
              </Text>
            </View>
          </View>
        </View>

        {/* Date Selection */}
        <View style={styles.card}>
          <Text style={[styles.sectionTitle, isRTL && styles.rtlText]}>
            Select Date
          </Text>

          <View style={styles.dateRow}>
            <View style={styles.dateItem}>
              <Text style={styles.dayName}>Mon</Text>
              <Text style={styles.dayNumber}>15</Text>
            </View>
            <View style={styles.dateItem}>
              <Text style={styles.dayName}>Tue</Text>
              <Text style={styles.dayNumber}>16</Text>
            </View>
            <View style={[styles.dateItem, styles.selectedDate]}>
              <Text style={[styles.dayName, styles.selectedText]}>Wed</Text>
              <Text style={[styles.dayNumber, styles.selectedText]}>17</Text>
            </View>
            <View style={styles.dateItem}>
              <Text style={styles.dayName}>Thu</Text>
              <Text style={styles.dayNumber}>18</Text>
            </View>
            <View style={styles.dateItem}>
              <Text style={styles.dayName}>Fri</Text>
              <Text style={styles.dayNumber}>19</Text>
            </View>
          </View>
        </View>

        {/* Time Selection */}
        <View style={styles.card}>
          <Text style={[styles.sectionTitle, isRTL && styles.rtlText]}>
            Available Times
          </Text>

          <View style={styles.timeGrid}>
            <View style={styles.timeSlot}>
              <Text style={styles.timeText}>9:00 AM</Text>
            </View>
            <View style={[styles.timeSlot, styles.selectedTime]}>
              <Text style={[styles.timeText, styles.selectedTimeText]}>10:00 AM</Text>
            </View>
            <View style={styles.timeSlot}>
              <Text style={styles.timeText}>11:00 AM</Text>
            </View>
            <View style={[styles.timeSlot, styles.unavailableTime]}>
              <Text style={[styles.timeText, styles.unavailableText]}>2:00 PM</Text>
            </View>
            <View style={styles.timeSlot}>
              <Text style={styles.timeText}>3:00 PM</Text>
            </View>
            <View style={styles.timeSlot}>
              <Text style={styles.timeText}>4:00 PM</Text>
            </View>
          </View>
        </View>

        {/* Confirm Button */}
        <View style={styles.confirmButton}>
          <Text style={styles.confirmText}>Confirm Booking</Text>
        </View>

        <View style={styles.placeholderBox}>
          <Text style={styles.placeholderText}>
            Booking placeholder - Select date and time for live session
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
  instructorRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary[700],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  avatarText: {
    fontSize: typography.fontSize.xl,
    fontFamily: typography.fontFamily.bold,
    color: colors.surface,
  },
  instructorInfo: {
    flex: 1,
  },
  instructorName: {
    fontSize: typography.fontSize.lg,
    fontFamily: typography.fontFamily.semibold,
    color: colors.text,
  },
  instructorTitle: {
    fontSize: typography.fontSize.sm,
    fontFamily: typography.fontFamily.regular,
    color: colors.textMuted,
  },
  sectionTitle: {
    fontSize: typography.fontSize.lg,
    fontFamily: typography.fontFamily.semibold,
    color: colors.text,
    marginBottom: spacing.md,
  },
  dateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dateItem: {
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.md,
  },
  selectedDate: {
    backgroundColor: colors.primary[700],
  },
  dayName: {
    fontSize: typography.fontSize.sm,
    fontFamily: typography.fontFamily.regular,
    color: colors.textMuted,
    marginBottom: spacing.xs,
  },
  dayNumber: {
    fontSize: typography.fontSize.lg,
    fontFamily: typography.fontFamily.semibold,
    color: colors.text,
  },
  selectedText: {
    color: colors.surface,
  },
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  timeSlot: {
    width: '30%',
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    backgroundColor: colors.neutral[100],
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  selectedTime: {
    backgroundColor: colors.primary[700],
  },
  unavailableTime: {
    backgroundColor: colors.neutral[50],
  },
  timeText: {
    fontSize: typography.fontSize.sm,
    fontFamily: typography.fontFamily.medium,
    color: colors.text,
  },
  selectedTimeText: {
    color: colors.surface,
  },
  unavailableText: {
    color: colors.neutral[400],
  },
  confirmButton: {
    backgroundColor: colors.primary[700],
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  confirmText: {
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
