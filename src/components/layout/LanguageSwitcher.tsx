import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useLanguage, type Language } from "@/contexts/LanguageContext";

const languages: Language[] = ["fr", "en", "ar"];

interface LanguageSwitcherProps {
  variant?: "default" | "overlay";
}

const LanguageSwitcher = ({ variant = "default" }: LanguageSwitcherProps) => {
  const { language, setLanguage } = useLanguage();
  const { t } = useTranslation();
  const isOverlay = variant === "overlay";

  return (
    <div
      role="group"
      aria-label={t("header.languageLabel")}
      className={`relative flex items-center rounded-full p-1 ${
        isOverlay
          ? "border border-white/35 bg-white/10 backdrop-blur-sm"
          : "border border-border bg-white"
      }`}
    >
      {languages.map((lang) => {
        const isActive = language === lang;

        return (
          <button
            key={lang}
            type="button"
            onClick={() => setLanguage(lang)}
            aria-pressed={isActive}
            className={`relative z-10 min-w-[2.25rem] rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide transition-colors ${
              isActive
                ? "text-primary"
                : isOverlay
                  ? "text-white/75 hover:text-white"
                  : "text-muted-foreground hover:text-primary"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="language-pill"
                className="absolute inset-0 -z-10 rounded-full bg-[hsl(15_48%_68%)]"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            {lang}
          </button>
        );
      })}
    </div>
  );
};

export default LanguageSwitcher;
