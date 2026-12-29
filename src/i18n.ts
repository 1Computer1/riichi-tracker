import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import Backend from "i18next-http-backend";
import { initReactI18next } from "react-i18next";

void i18n
  .use(Backend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    supportedLngs: ["en", "weeb", "ja", "zh-CN"],
    detection: {
      convertDetectedLanguage: (lng: string) =>
        lng === "zh" || lng === "zh-SG" || lng.startsWith("zh-Hans")
          ? "zh-CN"
          : lng,
    },
    fallbackLng: "en",
    returnEmptyString: false,
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
