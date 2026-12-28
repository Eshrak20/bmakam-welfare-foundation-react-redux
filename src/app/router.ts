import { createElement, lazy, type ComponentType } from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import { DonationDetailPage, InitiativeDetailPage, ProgramDetailPage } from "../pages/DetailPages";
import HomePage from "../pages/HomePage";
import { PrivacyPage, TermsPage } from "../pages/legal/LegalPages";
import {
  LanguageHomeRedirect,
  LanguageRedirect,
  LanguageRoute,
  RouterShell,
} from "./router-components";

const DonationPage = lazy(() => import("../pages/DonationPage"));
const MediaShowcasePage = lazy(() => import("../pages/MediaShowcasePage"));
const MediaAlbumDetailPage = lazy(
  () => import("../pages/media/MediaAlbumDetailPage")
);

const MediaVideoDetailPage = lazy(
  () => import("../pages/media/MediaVideoDetailPage")
);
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
          { path: "donation", element: localizedRoute(DonationPage) },
          { path: "donation/:fundId", element: localizedRoute(DonationDetailPage) },
          { path: "programs/:programId", element: localizedRoute(ProgramDetailPage) },
          { path: "initiatives/:initiativeId", element: localizedRoute(InitiativeDetailPage) },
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
