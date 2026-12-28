import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Outlet, useLocation, useParams } from "react-router-dom";
import Footer from "../components/layout/Footer";
import Header from "../components/layout/Header";
import LanguageTransitionOverlay from "../components/language/LanguageTransitionOverlay";
import { getLanguage } from "../i18n/languages";
import { isLanguageNavigationState } from "../i18n/languageNavigation";
import { motion, useReducedMotion } from "framer-motion";

export default function MainLayout() {
  const { lang } = useParams();
  const { i18n } = useTranslation();
  const { state } = useLocation();
  const isLanguageChange = isLanguageNavigationState(state);
  const reduceMotion = useReducedMotion();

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
      <motion.main
        className="flex-1"
        animate={isLanguageChange && !reduceMotion ? { opacity: [0.72, 1], y: [4, 0] } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
      >
        <Outlet />
      </motion.main>
      <Footer />
      <LanguageTransitionOverlay />
    </div>
  );
}
