import { useTranslation } from "react-i18next";

export default function LanguageSelector() {
  const { i18n } = useTranslation(); // ✅ i18n comes from useTranslation

  const languages = [
    { code: "en", label: "English", emoji: "🌐" },
    { code: "fr", label: "Français", emoji: "🇫🇷" },
    { code: "es", label: "Español", emoji: "🇪🇸" },
    { code: "de", label: "Deutsch", emoji: "🇩🇪" },
  ];

  return (
    <div className="flex gap-2">
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => i18n.changeLanguage(lang.code)}
          className="px-2 py-1 hover:bg-red-500 hover:text-white rounded"
        >
          {lang.emoji} {lang.label}
        </button>
      ))}
    </div>
  );
}
