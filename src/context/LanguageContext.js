import AsyncStorage from '@react-native-async-storage/async-storage';
import i18n from 'i18next';
import { createContext, useContext, useEffect, useState } from 'react';
import { initReactI18next } from 'react-i18next';
import { DEFAULTS, STORAGE_KEYS } from '../configs/constants';
import en from '../locales/en.json';
import fr from '../locales/fr.json';

// Initialize i18n
i18n.use(initReactI18next).init({
  compatibilityJSON: 'v3',
  resources: {
    en: { translation: en },
    fr: { translation: fr },
  },
  lng: DEFAULTS.LANGUAGE,
  fallbackLng: DEFAULTS.LANGUAGE,
  interpolation: {
    escapeValue: false,
  },
});

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState(DEFAULTS.LANGUAGE);
  const [isLoading, setIsLoading] = useState(true);

  // Load saved language on mount
  useEffect(() => {
    loadSavedLanguage();
  }, []);

  const loadSavedLanguage = async () => {
    try {
      const savedLanguage = await AsyncStorage.getItem(STORAGE_KEYS.LANGUAGE);
      if (savedLanguage) {
        await changeLanguage(savedLanguage);
      }
    } catch (error) {
      console.error('Error loading language:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const changeLanguage = async (languageCode) => {
    try {
      await i18n.changeLanguage(languageCode);
      await AsyncStorage.setItem(STORAGE_KEYS.LANGUAGE, languageCode);
      setCurrentLanguage(languageCode);
    } catch (error) {
      console.error('Error changing language:', error);
      throw error;
    }
  };

  const value = {
    currentLanguage,
    changeLanguage,
    isLoading,
    t: i18n.t, // Translation function
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

// Custom hook to use language context
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};

export default LanguageContext;