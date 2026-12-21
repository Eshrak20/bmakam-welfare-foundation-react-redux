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
import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/HomePage";
import PortfolioPage from "./pages/PortfolioPage";
import { DonationDetailPage, InitiativeDetailPage, ProgramDetailPage } from "./pages/DetailPages";
import { updateSeoMetadata } from "./seo";

const DonationPage = lazy(() => import("./pages/DonationPage"));
const loadGenericPages = () => import("./pages/GenericPages");
const AboutPage = lazy(() => loadGenericPages().then(({ AboutPage }) => ({ default: AboutPage })));
const ContactPage = lazy(() => loadGenericPages().then(({ ContactPage }) => ({ default: ContactPage })));
const GetInvolvedPage = lazy(() => loadGenericPages().then(({ GetInvolvedPage }) => ({ default: GetInvolvedPage })));
const ImpactPage = lazy(() => loadGenericPages().then(({ ImpactPage }) => ({ default: ImpactPage })));
const InitiativesPage = lazy(() => loadGenericPages().then(({ InitiativesPage }) => ({ default: InitiativesPage })));
const ProgramsPage = lazy(() => loadGenericPages().then(({ ProgramsPage }) => ({ default: ProgramsPage })));
const PrivacyPage = lazy(() => import("./pages/legal/LegalPages").then(({ PrivacyPage }) => ({ default: PrivacyPage })));
const TermsPage = lazy(() => import("./pages/legal/LegalPages").then(({ TermsPage }) => ({ default: TermsPage })));

export default function App() {
  return (
    <BrowserRouter>
      <DataInitializer />
      <ScrollManager />

      <Routes>
        <Route path="/" element={<LanguageRedirect />} />

        <Route path="/:lang" element={<MainLayout />}>
          <Route index element={<LanguageRoute><HomePage /></LanguageRoute>} />
          <Route path="portfolio" element={<LanguageRoute><PortfolioPage /></LanguageRoute>} />
          <Route path="programs/:programId" element={<LanguageRoute><ProgramDetailPage /></LanguageRoute>} />
          <Route path="initiatives/:initiativeId" element={<LanguageRoute><InitiativeDetailPage /></LanguageRoute>} />
          <Route path="donation/:fundId" element={<LanguageRoute><DonationDetailPage /></LanguageRoute>} />
          <Route path="about" element={<LanguageRoute><AboutPage /></LanguageRoute>} />
          <Route path="programs" element={<LanguageRoute><ProgramsPage /></LanguageRoute>} />
          <Route path="initiatives" element={<LanguageRoute><InitiativesPage /></LanguageRoute>} />
          <Route path="get-involved" element={<LanguageRoute><GetInvolvedPage /></LanguageRoute>} />
          <Route path="impact" element={<LanguageRoute><ImpactPage /></LanguageRoute>} />
          <Route path="contact" element={<LanguageRoute><ContactPage /></LanguageRoute>} />
          <Route path="donation" element={<LanguageRoute><DonationPage /></LanguageRoute>} />
          <Route path="privacy" element={<LanguageRoute><PrivacyPage /></LanguageRoute>} />
          <Route path="terms" element={<LanguageRoute><TermsPage /></LanguageRoute>} />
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
  const { pathname, hash } = useLocation();

  useEffect(() => {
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
  }, [pathname, hash]);

  return null;
}
