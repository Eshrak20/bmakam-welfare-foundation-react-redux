import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Outlet, useLocation, useParams } from "react-router-dom";
import Footer from "../components/layout/Footer";
import Header from "../components/layout/Header";
import LanguageTransitionOverlay from "../components/language/LanguageTransitionOverlay";
import "../components/layout/page-intro.css";
import "../components/layout/MainLayout.css";
import { getLanguage } from "../i18n/languages";
import { isLanguageNavigationState } from "../i18n/languageNavigation";

export default function MainLayout() {
  const { lang } = useParams();
  const { i18n } = useTranslation();
  const { state } = useLocation();
  const isLanguageChange = isLanguageNavigationState(state);

  useEffect(() => {
    const language = getLanguage(lang);
    document.documentElement.lang = lang || "en";
    document.documentElement.dir = language.dir;
  }, [lang]);

  useEffect(() => {
    if (lang && i18n.resolvedLanguage !== lang) {
      i18n.changeLanguage(lang);
    }
  }, [lang, i18n]);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className={`flex-1${isLanguageChange ? " main-layout__content--language-change" : ""}`}><Outlet /></main>
      <Footer />
      <LanguageTransitionOverlay />
    </div>
  );
}
