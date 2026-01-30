import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

// Import JSON translation files
import en from "./locales/en/translation.json";
import fr from "./locales/fr/translation.json";

// Initialize i18next
i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      fr: { translation: fr },
      es: { translation: es },
      de: { translation: de },
    },
    fallbackLng: "en",
    interpolation: { escapeValue: false },
  });

export default i18n; // ✅ make sure to export it
