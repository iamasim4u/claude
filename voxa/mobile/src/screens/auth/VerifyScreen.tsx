import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { colors, spacing, typography, borderRadius } from '@/utils/theme';
import { AuthStackParamList } from '@/navigation/AuthNavigator';

type NavigationProp = NativeStackNavigationProp<AuthStackParamList, 'Verify'>;
type RouteType = RouteProp<AuthStackParamList, 'Verify'>;

const CODE_LENGTH = 6;

export function VerifyScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteType>();
  const { t, isRTL } = useLanguage();
  const { verifyOTP, requestOTP } = useAuth();

  const { email } = route.params;

  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [resendCountdown, setResendCountdown] = useState(60);
  const inputRef = useRef<TextInput>(null);

  // Countdown timer for resend
  useEffect(() => {
    if (resendCountdown > 0) {
      const timer = setTimeout(() => setResendCountdown(resendCountdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendCountdown]);

  // Auto-focus input
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleCodeChange = (text: string) => {
    // Only allow numbers
    const cleaned = text.replace(/[^0-9]/g, '');
    if (cleaned.length <= CODE_LENGTH) {
      setCode(cleaned);
    }
  };

  const handleVerify = async () => {
    if (code.length !== CODE_LENGTH) return;

    setIsLoading(true);
    try {
      const { error } = await verifyOTP(email, code);
      if (error) {
        Alert.alert(t('common.error'), t('auth.invalidCode'));
        setCode('');
      }
      // If successful, AuthContext will handle navigation
    } catch (err) {
      Alert.alert(t('common.error'), t('errors.unknown'));
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    if (resendCountdown > 0) return;

    setIsLoading(true);
    try {
      const { error } = await requestOTP(email);
      if (error) {
        Alert.alert(t('common.error'), error.message);
      } else {
        setResendCountdown(60);
        Alert.alert(t('common.success'), t('auth.codeSent', { email }));
      }
    } catch (err) {
      Alert.alert(t('common.error'), t('errors.unknown'));
    } finally {
      setIsLoading(false);
    }
  };

  // Auto-verify when code is complete
  useEffect(() => {
    if (code.length === CODE_LENGTH) {
      handleVerify();
    }
  }, [code]);

  return (
    <SafeAreaView style={styles.container}>
      {/* Back Button */}
      <TouchableOpacity
        style={[styles.backButton, isRTL && styles.backButtonRTL]}
        onPress={() => navigation.goBack()}
      >
        <Ionicons
          name={isRTL ? 'arrow-forward' : 'arrow-back'}
          size={24}
          color={colors.text}
        />
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={[styles.title, isRTL && styles.rtlText]}>
          {t('auth.enterCode')}
        </Text>

        <Text style={[styles.subtitle, isRTL && styles.rtlText]}>
          {t('auth.codeSent', { email })}
        </Text>

        {/* Code Input */}
        <View style={styles.codeContainer}>
          <TextInput
            ref={inputRef}
            style={styles.hiddenInput}
            value={code}
            onChangeText={handleCodeChange}
            keyboardType="number-pad"
            maxLength={CODE_LENGTH}
            autoComplete="sms-otp"
            textContentType="oneTimeCode"
          />
          <View style={styles.codeBoxes}>
            {Array.from({ length: CODE_LENGTH }).map((_, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.codeBox,
                  code.length === index && styles.codeBoxActive,
                ]}
                onPress={() => inputRef.current?.focus()}
              >
                <Text style={styles.codeDigit}>{code[index] || ''}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Verify Button */}
        <TouchableOpacity
          style={[
            styles.button,
            (code.length !== CODE_LENGTH || isLoading) && styles.buttonDisabled,
          ]}
          onPress={handleVerify}
          disabled={code.length !== CODE_LENGTH || isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color={colors.surface} />
          ) : (
            <Text style={styles.buttonText}>{t('auth.verifyCode')}</Text>
          )}
        </TouchableOpacity>

        {/* Resend */}
        <TouchableOpacity
          style={styles.resendButton}
          onPress={handleResend}
          disabled={resendCountdown > 0 || isLoading}
        >
          <Text
            style={[
              styles.resendText,
              resendCountdown > 0 && styles.resendTextDisabled,
            ]}
          >
            {resendCountdown > 0
              ? t('auth.resendIn', { seconds: resendCountdown })
              : t('auth.resendCode')}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  backButton: {
    position: 'absolute',
    top: spacing.lg,
    left: spacing.lg,
    zIndex: 1,
    padding: spacing.sm,
  },
  backButtonRTL: {
    left: undefined,
    right: spacing.lg,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
  title: {
    fontSize: typography.fontSize['2xl'],
    fontFamily: typography.fontFamily.bold,
    color: colors.text,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: typography.fontSize.base,
    fontFamily: typography.fontFamily.regular,
    color: colors.textMuted,
    marginBottom: spacing.xl,
    textAlign: 'center',
  },
  rtlText: {
    fontFamily: typography.fontFamily.arabicBold,
  },
  codeContainer: {
    marginBottom: spacing.xl,
  },
  hiddenInput: {
    position: 'absolute',
    opacity: 0,
  },
  codeBoxes: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  codeBox: {
    width: 48,
    height: 56,
    borderRadius: borderRadius.md,
    borderWidth: 2,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  codeBoxActive: {
    borderColor: colors.primary[700],
  },
  codeDigit: {
    fontSize: typography.fontSize['2xl'],
    fontFamily: typography.fontFamily.bold,
    color: colors.text,
  },
  button: {
    backgroundColor: colors.primary[700],
    paddingVertical: spacing.md,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  buttonDisabled: {
    backgroundColor: colors.neutral[300],
  },
  buttonText: {
    fontSize: typography.fontSize.lg,
    fontFamily: typography.fontFamily.semibold,
    color: colors.surface,
  },
  resendButton: {
    alignItems: 'center',
    padding: spacing.sm,
  },
  resendText: {
    fontSize: typography.fontSize.base,
    fontFamily: typography.fontFamily.medium,
    color: colors.primary[700],
  },
  resendTextDisabled: {
    color: colors.textMuted,
  },
});
