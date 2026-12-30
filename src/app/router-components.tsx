import { Suspense, useEffect, type ReactNode } from "react";
import { Navigate, Outlet, useLocation, useNavigationType, useParams } from "react-router-dom";
import { isLanguageNavigationState } from "../i18n/languageNavigation";
import { languages } from "../i18n/languages";
import { updateSeoMetadata } from "../seo";

interface ScrollPosition {
  top: number;
  anchorId: string | null;
  anchorOffset: number | null;
}

const scrollPositions = new Map<number, ScrollPosition>();

function currentHistoryIndex(): number | null {
  const historyState: unknown = window.history.state;
  if (typeof historyState !== "object" || historyState === null) return null;
  const index = (historyState as { idx?: unknown }).idx;
  return typeof index === "number" ? index : null;
}

function saveCurrentScrollPosition(): void {
  const index = currentHistoryIndex();
  if (index === null) return;

  const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
  const visibleSections = sections
    .map((element) => ({ element, rect: element.getBoundingClientRect() }))
    .filter(({ rect }) => rect.bottom > 0 && rect.top < window.innerHeight);
  const anchor = visibleSections.reduce<(typeof visibleSections)[number] | null>(
    (closest, section) => {
      if (!closest) return section;
      return Math.abs(section.rect.top) < Math.abs(closest.rect.top) ? section : closest;
    },
    null,
  );

  scrollPositions.set(index, {
    top: window.scrollY,
    anchorId: anchor?.element.id ?? null,
    anchorOffset: anchor?.rect.top ?? null,
  });
}

function restoreScrollPosition(position: ScrollPosition): void {
  const anchor = position.anchorId
    ? document.getElementById(position.anchorId)
    : null;
  if (!anchor || position.anchorOffset === null) {
    window.scrollTo({ top: position.top, left: 0, behavior: "instant" });
    return;
  }

  const anchorTop = anchor.getBoundingClientRect().top;
  window.scrollTo({
    top: Math.max(0, window.scrollY + anchorTop - position.anchorOffset),
    left: 0,
    behavior: "instant",
  });
}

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
  const navigationType = useNavigationType();

  useEffect(() => {
    window.history.scrollRestoration = "manual";
    saveCurrentScrollPosition();
    let frame = 0;
    const scheduleSave = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(saveCurrentScrollPosition);
    };
    window.addEventListener("scroll", scheduleSave, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleSave);
    };
  }, []);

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
      const frame = requestAnimationFrame(() => {
        const target = document.querySelector(hash);
        if (target) target.scrollIntoView({ behavior: "smooth" });
      });
      return () => cancelAnimationFrame(frame);
    }

    const historyIndex = currentHistoryIndex();
    const position = navigationType === "POP" && historyIndex !== null
      ? scrollPositions.get(historyIndex)
      : null;
    if (!position) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      return;
    }

    let stableTimer = 0;
    let maxTimer = 0;
    const scheduleRestore = () => {
      window.clearTimeout(stableTimer);
      stableTimer = window.setTimeout(() => observer.disconnect(), 3500);
      requestAnimationFrame(() => restoreScrollPosition(position));
    };
    const observer = new MutationObserver(scheduleRestore);
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });

    let secondFrame = 0;
    const firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => {
        restoreScrollPosition(position);
      });
    });
    maxTimer = window.setTimeout(() => observer.disconnect(), 5000);

    return () => {
      cancelAnimationFrame(firstFrame);
      if (secondFrame) cancelAnimationFrame(secondFrame);
      window.clearTimeout(stableTimer);
      window.clearTimeout(maxTimer);
      observer.disconnect();
    };
  }, [navigationType, pathname, hash, state]);

  return null;
}
