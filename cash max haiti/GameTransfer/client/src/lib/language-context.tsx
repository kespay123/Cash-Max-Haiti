import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Translation, translations, Language } from './translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translation;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = 'cashmax-language';

interface LanguageProviderProps {
  children: ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  // Try to get saved language from localStorage, default to Creole
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return (saved as Language) || 'ht';
    } catch {
      return 'ht';
    }
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore localStorage errors
    }
  };

  // Get current translation with fallback
  const t = translations[language] || translations.ht;

  const value: LanguageContextType = {
    language,
    setLanguage,
    t,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextType {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

// Language options for dropdowns
export const languageOptions = [
  { value: 'ht' as Language, label: '🇭🇹 Kreyòl Ayisyen', flag: '🇭🇹' },
  { value: 'fr' as Language, label: '🇫🇷 Français', flag: '🇫🇷' },
  { value: 'en' as Language, label: '🇺🇸 English', flag: '🇺🇸' },
  { value: 'es' as Language, label: '🇪🇸 Español', flag: '🇪🇸' },
];