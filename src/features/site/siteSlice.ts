import { createDataSlice } from "../createDataSlice";
import type { SiteData } from "../../types";

export const siteFeature = createDataSlice<SiteData>("site", "site.json");
export const fetchSite = siteFeature.fetchData;
export default siteFeature.reducer;
