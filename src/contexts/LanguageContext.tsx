import { createContext, useContext, ReactNode, useCallback } from "react";
import { useTranslation } from "react-i18next";

export type Language = "fr" | "en" | "ar";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const { i18n } = useTranslation();

  const language = (i18n.language?.startsWith("ar")
    ? "ar"
    : i18n.language?.startsWith("en")
      ? "en"
      : "fr") as Language;

  const setLanguage = useCallback(
    (lang: Language) => {
      void i18n.changeLanguage(lang);
    },
    [i18n]
  );

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
