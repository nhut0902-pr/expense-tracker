import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { translations, Language } from '../constants/translations';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useColorScheme } from '@/components/useColorScheme';

type TranslationKeys = keyof typeof translations.en;

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  theme: 'light' | 'dark' | 'system';
  toggleTheme: () => void;
  t: (key: TranslationKeys) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const colorScheme = useColorScheme();
  const [language, setLanguageState] = useState<Language>('vi');
  const [theme, setThemeState] = useState<'light' | 'dark' | 'system'>('system');

  // Load saved preferences
  useEffect(() => {
    const loadPreferences = async () => {
      try {
        const savedLanguage = await AsyncStorage.getItem('@app_language');
        const savedTheme = await AsyncStorage.getItem('@app_theme');
        
        if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'vi')) {
          setLanguageState(savedLanguage);
        }
        
        if (savedTheme && (savedTheme === 'light' || savedTheme === 'dark' || savedTheme === 'system')) {
          setThemeState(savedTheme);
        }
      } catch (error) {
        console.error('Error loading preferences:', error);
      }
    };
    
    loadPreferences();
  }, []);

  const setLanguage = async (language: Language) => {
    try {
      await AsyncStorage.setItem('@app_language', language);
      setLanguageState(language);
    } catch (error) {
      console.error('Error saving language preference:', error);
    }
  };

  const toggleTheme = async () => {
    try {
      let newTheme: 'light' | 'dark' | 'system' = 'system';
      if (theme === 'system') {
        newTheme = colorScheme === 'dark' ? 'light' : 'dark';
      } else if (theme === 'light') {
        newTheme = 'dark';
      } else {
        newTheme = 'light';
      }
      await AsyncStorage.setItem('@app_theme', newTheme);
      setThemeState(newTheme);
    } catch (error) {
      console.error('Error saving theme preference:', error);
    }
  };

  const t = (key: TranslationKeys): string => {
    return translations[language][key] || translations.en[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, theme, toggleTheme, t }}>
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