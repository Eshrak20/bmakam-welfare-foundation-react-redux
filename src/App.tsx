import { lazy, Suspense, useEffect, type ReactNode } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation, useParams } from "react-router-dom";
import { useAppDispatch } from "./app/hooks";
import { fetchDonations } from "./features/donations/donationsSlice";
import { fetchImpact } from "./features/impact/impactSlice";
import { fetchInitiatives } from "./features/initiatives/initiativesSlice";
import { fetchNavigation } from "./features/navigation/navigationSlice";
import { fetchPrograms } from "./features/programs/programsSlice";
import { fetchSite } from "./features/site/siteSlice";
import { languages } from "./i18n/languages";
import { isLanguageNavigationState } from "./i18n/languageNavigation";
import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/HomePage";
import { DonationDetailPage, InitiativeDetailPage, ProgramDetailPage } from "./pages/DetailPages";
import { PrivacyPage, TermsPage } from "./pages/legal/LegalPages";
import { updateSeoMetadata } from "./seo";

const DonationPage = lazy(() => import("./pages/DonationPage"));
const MediaShowcasePage = lazy(() => import("./pages/MediaShowcasePage"));
const MediaAlbumDetailPage = lazy(() => import("./pages/MediaDetailsPage").then((page) => ({ default: page.MediaAlbumDetailPage })));
const MediaVideoDetailPage = lazy(() => import("./pages/MediaDetailsPage").then((page) => ({ default: page.MediaVideoDetailPage })));
const SpeechesPage = lazy(() => import("./pages/SpeechesPage").then((page) => ({ default: page.SpeechesPage })));
const SpeechDetailPage = lazy(() => import("./pages/SpeechesPage").then((page) => ({ default: page.SpeechDetailPage })));

export default function App() {
  return (
    <BrowserRouter>
      <DataInitializer />
      <ScrollManager />

      <Routes>
        <Route path="/" element={<LanguageRedirect />} />

        <Route path="/:lang" element={<MainLayout />}>
          <Route index element={<LanguageRoute><HomePage /></LanguageRoute>} />
          <Route path="media" element={<LanguageRoute><MediaShowcasePage /></LanguageRoute>} />
          <Route path="media/albums/:albumSlug" element={<LanguageRoute><MediaAlbumDetailPage /></LanguageRoute>} />
          <Route path="media/videos/:videoSlug" element={<LanguageRoute><MediaVideoDetailPage /></LanguageRoute>} />
          <Route path="speeches" element={<LanguageRoute><SpeechesPage /></LanguageRoute>} />
          <Route path="speeches/:speechId" element={<LanguageRoute><SpeechDetailPage /></LanguageRoute>} />
          <Route path="donation" element={<LanguageRoute><DonationPage /></LanguageRoute>} />
          <Route path="donation/:fundId" element={<LanguageRoute><DonationDetailPage /></LanguageRoute>} />
          <Route path="programs/:programId" element={<LanguageRoute><ProgramDetailPage /></LanguageRoute>} />
          <Route path="initiatives/:initiativeId" element={<LanguageRoute><InitiativeDetailPage /></LanguageRoute>} />
          <Route path="privacy" element={<LanguageRoute><PrivacyPage /></LanguageRoute>} />
          <Route path="terms" element={<LanguageRoute><TermsPage /></LanguageRoute>} />
          <Route path="*" element={<LanguageHomeRedirect />} />
        </Route>

        <Route path="*" element={<Navigate to="/bn" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

function DataInitializer() {
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(fetchSite());
    dispatch(fetchNavigation());
    dispatch(fetchPrograms());
    dispatch(fetchInitiatives());
    dispatch(fetchDonations());
    dispatch(fetchImpact());
  }, [dispatch]);
  return null;
}

function LanguageRedirect() {
  const saved = localStorage.getItem("bmakam_language");
  const isAvailable = (code: string) => languages.some((item) => item.code === code && item.available);
  const fallback = saved && isAvailable(saved)
    ? saved
    : "bn";
  return <Navigate to={`/${fallback}`} replace />;
}

function LanguageHomeRedirect() {
  const { lang = "bn" } = useParams();
  return <Navigate to={`/${lang}`} replace />;
}

function LanguageRoute({ children }: { children: ReactNode }) {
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
      // Wait for the new page content to render
      requestAnimationFrame(() => {
        const target = document.querySelector(hash);

        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
        }
      });

      return;
    }

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname, hash, state]);

  return null;
}
