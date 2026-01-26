import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { I18nManager } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Localization from 'expo-localization';
import i18n from '@/i18n';

type Language = 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  isRTL: boolean;
  setLanguage: (lang: Language) => Promise<void>;
  t: (key: string, options?: object) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const LANGUAGE_STORAGE_KEY = '@voxa_language';

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('ar'); // Default to Arabic
  const [isRTL, setIsRTL] = useState(true);
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize language from storage or device settings
  useEffect(() => {
    const initLanguage = async () => {
      try {
        const storedLanguage = await AsyncStorage.getItem(LANGUAGE_STORAGE_KEY);

        if (storedLanguage && (storedLanguage === 'en' || storedLanguage === 'ar')) {
          await applyLanguage(storedLanguage as Language);
        } else {
          // Check device locale
          const deviceLocale = Localization.locale.split('-')[0];
          const defaultLang: Language = deviceLocale === 'ar' ? 'ar' : 'ar'; // Default to Arabic for this app
          await applyLanguage(defaultLang);
        }
      } catch (error) {
        console.error('Error initializing language:', error);
        await applyLanguage('ar');
      } finally {
        setIsInitialized(true);
      }
    };

    initLanguage();
  }, []);

  const applyLanguage = async (lang: Language) => {
    const rtl = lang === 'ar';

    // Update i18n
    await i18n.changeLanguage(lang);

    // Update RTL layout
    if (I18nManager.isRTL !== rtl) {
      I18nManager.allowRTL(rtl);
      I18nManager.forceRTL(rtl);
      // Note: RTL changes require app restart to take full effect
    }

    setLanguageState(lang);
    setIsRTL(rtl);
  };

  const setLanguage = useCallback(async (lang: Language) => {
    try {
      await AsyncStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
      await applyLanguage(lang);
    } catch (error) {
      console.error('Error setting language:', error);
    }
  }, []);

  const t = useCallback((key: string, options?: object) => {
    return i18n.t(key, options);
  }, [language]);

  if (!isInitialized) {
    return null; // Or a loading spinner
  }

  return (
    <LanguageContext.Provider value={{ language, isRTL, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

// Hook for getting text direction style
export function useTextDirection() {
  const { isRTL } = useLanguage();

  return {
    textAlign: isRTL ? 'right' : 'left' as 'right' | 'left',
    writingDirection: isRTL ? 'rtl' : 'ltr' as 'rtl' | 'ltr',
    flexDirection: isRTL ? 'row-reverse' : 'row' as 'row-reverse' | 'row',
  };
}

export default LanguageContext;
