import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import HttpBackend from "i18next-http-backend";
import enCommon from "./locales/en/common.json";
import enHome from "./locales/en/home.json";
import enLegal from "./locales/en/legal.json";
import bnCommon from "./locales/bn/common.json";
import bnHome from "./locales/bn/home.json";
import bnLegal from "./locales/bn/legal.json";
import arCommon from "./locales/ar/common.json";
import arHome from "./locales/ar/home.json";
import arLegal from "./locales/ar/legal.json";
import { languages } from "./languages";

i18n.use(HttpBackend).use(initReactI18next).init({
  resources: {
    en: { common: enCommon, home: enHome, legal: enLegal },
    bn: { common: bnCommon, home: bnHome, legal: bnLegal },
    ar: { common: arCommon, home: arHome, legal: arLegal },
  },
  fallbackLng: { ar: ["en"], default: ["bn"] },
  supportedLngs: languages.filter((language) => language.available).map((language) => language.code),
  ns: ["common", "home", "legal"],
  defaultNS: "common",
  interpolation: { escapeValue: false },
  react: { useSuspense: false },
});

export default i18n;
