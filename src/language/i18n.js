import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { english } from "./en";
import { bengali } from "./bn";
import { arabic } from "./ar";
import { spain } from "./es";
import { french } from "./fr";
import { german } from "./de";
import { italian } from "./it";
import { portuguese } from "./pt";
import { russian } from "./ru";
import { japanese } from "./ja";
import { korean } from "./ko";
import { chinese } from "./zh";
import { hindi } from "./hi";
import { urdu } from "./ur";
import { thai } from "./th";
import { vietnamese } from "./vi";
import { indonesian } from "./id";
import { malay } from "./ms";
import { turkish } from "./tr";
import { dutch } from "./nl";

// the translations
// (tip move them in a JSON file and import them,
// or even better, manage them separated from your code: https://react.i18next.com/guides/multiple-translation-files)
const resources = {
  en: {
    translation: english,
  },
  es: {
    translation: spain,
  },
  bn: {
    translation: bengali,
  },
  ar: {
    translation: arabic,
  },
  fr: {
    translation: french || english, // Fallback to English if not available
  },
  de: {
    translation: german || english,
  },
  it: {
    translation: italian || english,
  },
  pt: {
    translation: portuguese || english,
  },
  ru: {
    translation: russian || english,
  },
  ja: {
    translation: japanese || english,
  },
  ko: {
    translation: korean || english,
  },
  zh: {
    translation: chinese || english,
  },
  hi: {
    translation: hindi || english,
  },
  ur: {
    translation: urdu || english,
  },
  th: {
    translation: thai || english,
  },
  vi: {
    translation: vietnamese || english,
  },
  id: {
    translation: indonesian || english,
  },
  ms: {
    translation: malay || english,
  },
  tr: {
    translation: turkish || english,
  },
  nl: {
    translation: dutch || english,
  },
};

i18n
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    resources,
    lng: "en", // language to use, more information here: https://www.i18next.com/overview/configuration-options#languages-namespaces-resources
    fallbackLng: "en",
    interpolation: {
      escapeValue: false, // react already safes from xss
    },
  });

export default i18n;
