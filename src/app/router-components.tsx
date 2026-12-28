import { Suspense, useEffect, type ReactNode } from "react";
import { Navigate, Outlet, useLocation, useParams } from "react-router-dom";
import { isLanguageNavigationState } from "../i18n/languageNavigation";
import { languages } from "../i18n/languages";
import { updateSeoMetadata } from "../seo";

export function RouterShell() {
  return (
    <>
      <ScrollManager />
      <Outlet />
    </>
  );
}

export function LanguageRedirect() {
  const saved = localStorage.getItem("bmakam_language");
  const isAvailable = (code: string) => languages.some((item) => item.code === code && item.available);
  const fallback = saved && isAvailable(saved) ? saved : "bn";
  return <Navigate to={`/${fallback}`} replace />;
}

export function LanguageHomeRedirect() {
  const { lang = "bn" } = useParams();
  return <Navigate to={`/${lang}`} replace />;
}

export function LanguageRoute({ children }: { children: ReactNode }) {
  const { lang } = useParams();
  const location = useLocation();
  const language = languages.find((item) => item.code === lang);

  useEffect(() => {
    if (language?.available) {
      updateSeoMetadata(language.code, location.pathname);
    }
  }, [language, location.pathname]);

  if (!language?.available) return <Navigate to="/en" replace />;
  return <Suspense fallback={<div className="min-h-48" aria-busy="true" />}>{children}</Suspense>;
}

function ScrollManager() {
  const { pathname, hash, state } = useLocation();

  useEffect(() => {
    if (isLanguageNavigationState(state)) {
      const languageNavigation = state;
      let secondFrame = 0;
      const firstFrame = requestAnimationFrame(() => {
        secondFrame = requestAnimationFrame(() => {
          const savedAnchor = languageNavigation.anchor;
          const anchor = savedAnchor ? document.getElementById(savedAnchor.id) : null;
          const top = anchor && savedAnchor
            ? window.scrollY + anchor.getBoundingClientRect().top - savedAnchor.top
            : languageNavigation.scrollY;

          window.scrollTo({ top: Math.max(0, top), left: 0, behavior: "instant" });
        });
      });

      return () => {
        cancelAnimationFrame(firstFrame);
        if (secondFrame) cancelAnimationFrame(secondFrame);
      };
    }

    if (hash) {
      requestAnimationFrame(() => {
        const target = document.querySelector(hash);
        if (target) target.scrollIntoView({ behavior: "smooth" });
      });
      return;
    }

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash, state]);

  return null;
}
