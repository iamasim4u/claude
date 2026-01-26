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

export function ThreadScreen() {
  const { isRTL } = useLanguage();
  const { profile } = useAuth();

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>AI</Text>
        </View>
        <View style={styles.headerInfo}>
          <Text style={[styles.headerTitle, isRTL && styles.rtlText]}>
            AI Coach
          </Text>
          <Text style={[styles.headerStatus, isRTL && styles.rtlText]}>
            Online
          </Text>
        </View>
      </View>

      {/* Messages Area */}
      <ScrollView
        style={styles.messagesArea}
        contentContainerStyle={styles.messagesContent}
        showsVerticalScrollIndicator={false}
      >
        {/* AI Message */}
        <View style={styles.messageRow}>
          <View style={[styles.messageBubble, styles.aiMessage]}>
            <Text style={styles.messageText}>
              Hello! How can I help you with your English learning today?
            </Text>
            <Text style={styles.messageTime}>10:30 AM</Text>
          </View>
        </View>

        {/* User Message */}
        <View style={[styles.messageRow, styles.userMessageRow]}>
          <View style={[styles.messageBubble, styles.userMessage]}>
            <Text style={[styles.messageText, styles.userMessageText]}>
              I'm having trouble with the /th/ sound. Can you help?
            </Text>
            <Text style={[styles.messageTime, styles.userMessageTime]}>10:31 AM</Text>
          </View>
        </View>

        {/* AI Message */}
        <View style={styles.messageRow}>
          <View style={[styles.messageBubble, styles.aiMessage]}>
            <Text style={styles.messageText}>
              Of course! The /th/ sound is challenging for Arabic speakers. Let me share some tips and exercises that will help you master it.
            </Text>
            <Text style={styles.messageTime}>10:32 AM</Text>
          </View>
        </View>

        <View style={styles.placeholderBox}>
          <Text style={styles.placeholderText}>
            Chat thread placeholder - Conversation with instructor
          </Text>
        </View>
      </ScrollView>

      {/* Input Area */}
      <View style={styles.inputArea}>
        <View style={styles.inputBox}>
          <Text style={styles.inputPlaceholder}>Type a message...</Text>
        </View>
        <View style={styles.sendButton}>
          <Text style={styles.sendIcon}>{'->'}</Text>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary[700],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  avatarText: {
    fontSize: typography.fontSize.base,
    fontFamily: typography.fontFamily.bold,
    color: colors.surface,
  },
  headerInfo: {
    flex: 1,
  },
  headerTitle: {
    fontSize: typography.fontSize.lg,
    fontFamily: typography.fontFamily.semibold,
    color: colors.text,
  },
  headerStatus: {
    fontSize: typography.fontSize.sm,
    fontFamily: typography.fontFamily.regular,
    color: colors.success[600],
  },
  rtlText: {
    fontFamily: typography.fontFamily.arabicBold,
    textAlign: 'right',
  },
  messagesArea: {
    flex: 1,
  },
  messagesContent: {
    padding: spacing.md,
    paddingBottom: spacing['2xl'],
  },
  messageRow: {
    marginBottom: spacing.md,
    alignItems: 'flex-start',
  },
  userMessageRow: {
    alignItems: 'flex-end',
  },
  messageBubble: {
    maxWidth: '80%',
    borderRadius: borderRadius.lg,
    padding: spacing.md,
  },
  aiMessage: {
    backgroundColor: colors.surface,
    borderBottomLeftRadius: borderRadius.sm,
    ...shadows.sm,
  },
  userMessage: {
    backgroundColor: colors.primary[700],
    borderBottomRightRadius: borderRadius.sm,
  },
  messageText: {
    fontSize: typography.fontSize.base,
    fontFamily: typography.fontFamily.regular,
    color: colors.text,
    lineHeight: typography.fontSize.base * typography.lineHeight.normal,
  },
  userMessageText: {
    color: colors.surface,
  },
  messageTime: {
    fontSize: typography.fontSize.xs,
    fontFamily: typography.fontFamily.regular,
    color: colors.textMuted,
    marginTop: spacing.xs,
  },
  userMessageTime: {
    color: colors.primary[200],
  },
  inputArea: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  inputBox: {
    flex: 1,
    backgroundColor: colors.neutral[100],
    borderRadius: borderRadius.full,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    marginRight: spacing.sm,
  },
  inputPlaceholder: {
    fontSize: typography.fontSize.base,
    fontFamily: typography.fontFamily.regular,
    color: colors.textMuted,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary[700],
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendIcon: {
    fontSize: typography.fontSize.lg,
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
    marginTop: spacing.lg,
  },
  placeholderText: {
    fontSize: typography.fontSize.sm,
    fontFamily: typography.fontFamily.medium,
    color: colors.primary[700],
    textAlign: 'center',
  },
});
