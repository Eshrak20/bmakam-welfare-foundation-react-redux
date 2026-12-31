import { createElement, lazy, type ComponentType } from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import {
  LanguageHomeRedirect,
  LanguageRedirect,
  LanguageRoute,
  RouterShell,
} from "./router-components";

const HomePage = lazy(() => import("../pages/HomePage"));
const DonationPage = lazy(() => import("../pages/DonationPage"));
const DonationDetailPage = lazy(() => import("../pages/details/pages/DonationDetailPage"));
const SectionEntryDetailPage = lazy(() => import("../pages/SectionEntryDetailPage"));
const PrivacyPage = lazy(() =>
  import("../pages/legal/LegalPages").then((page) => ({ default: page.PrivacyPage })),
);
const TermsPage = lazy(() =>
  import("../pages/legal/LegalPages").then((page) => ({ default: page.TermsPage })),
);
const MediaShowcasePage = lazy(() => import("../pages/MediaShowcasePage"));
const MediaAlbumDetailPage = lazy(
  () => import("../pages/media/MediaAlbumDetailPage")
);

const MediaVideoDetailPage = lazy(
  () => import("../pages/media/MediaVideoDetailPage")
);
const TreatmentCasesPage = lazy(() => import("../pages/TreatmentCasesPage"));
const TreatmentCaseDetailPage = lazy(() => import("../pages/TreatmentCaseDetailPage"));
const SpeechesPage = lazy(() => import("../pages/SpeechesPage").then((page) => ({ default: page.SpeechesPage })));
const SpeechDetailPage = lazy(() => import("../pages/SpeechesPage").then((page) => ({ default: page.SpeechDetailPage })));

export const router = createBrowserRouter([
  {
    path: "/",
    element: createElement(RouterShell),
    children: [
      { index: true, element: createElement(LanguageRedirect) },
      {
        path: ":lang",
        element: createElement(MainLayout),
        children: [
          { index: true, element: localizedRoute(HomePage) },
          { path: "media", element: localizedRoute(MediaShowcasePage) },
          { path: "media/albums/:albumSlug", element: localizedRoute(MediaAlbumDetailPage) },
          { path: "media/videos/:videoSlug", element: localizedRoute(MediaVideoDetailPage) },
          { path: "speeches", element: localizedRoute(SpeechesPage) },
          { path: "speeches/:speechId", element: localizedRoute(SpeechDetailPage) },
          { path: "treatment-cases", element: localizedRoute(TreatmentCasesPage) },
          { path: "treatment-cases/:slug", element: localizedRoute(TreatmentCaseDetailPage) },
          { path: "donation", element: localizedRoute(DonationPage) },
          { path: "donation/:fundId", element: localizedRoute(DonationDetailPage) },
          { path: "sections/:sectionSlug/:entrySlug", element: localizedRoute(SectionEntryDetailPage) },
          { path: "privacy", element: localizedRoute(PrivacyPage) },
          { path: "terms", element: localizedRoute(TermsPage) },
          { path: "*", element: createElement(LanguageHomeRedirect) },
        ],
      },
      { path: "*", element: createElement(Navigate, { to: "/bn", replace: true }) },
    ],
  },
]);

function localizedRoute(page: ComponentType) {
  return createElement(LanguageRoute, null, createElement(page));
}
