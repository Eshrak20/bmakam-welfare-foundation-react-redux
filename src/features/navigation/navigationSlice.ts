import type { NavigationItem } from "../../types";
import { createDataSlice } from "../createDataSlice";

export const navigationFeature = createDataSlice<NavigationItem[]>("navigation", "navigation.json");
export const fetchNavigation = navigationFeature.fetchData;
export default navigationFeature.reducer;
