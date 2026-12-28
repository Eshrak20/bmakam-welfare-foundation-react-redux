import { configureStore } from "@reduxjs/toolkit";
import site from "../features/site/siteSlice";
import navigation from "../features/navigation/navigationSlice";
import programs from "../features/programs/programsSlice";
import initiatives from "../features/initiatives/initiativesSlice";
import donations from "../features/donations/donationsSlice";
import impact from "../features/impact/impactSlice";
import footer from "../features/footer/footerSlice";
import media from "../features/media/mediaSlice";
import aboutSpeeches from "../features/aboutSpeeches/aboutSpeechesSlice";

export const store = configureStore({
  reducer: { site, navigation, programs, initiatives, donations, impact, footer, media, aboutSpeeches },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
