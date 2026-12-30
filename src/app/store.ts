import { configureStore } from "@reduxjs/toolkit";
import site from "../features/site/siteSlice";
import navigation from "../features/navigation/navigationSlice";
import donations from "../features/donations/donationsSlice";
import impact from "../features/impact/impactSlice";
import footer from "../features/footer/footerSlice";
import media from "../features/media/mediaSlice";
import aboutSpeeches from "../features/aboutSpeeches/aboutSpeechesSlice";
import sections from "../features/sections/sectionsSlice";

export const store = configureStore({
  reducer: { site, navigation, donations, impact, footer, media, aboutSpeeches, sections },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
