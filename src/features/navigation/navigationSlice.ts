import { createDataSlice } from "../createDataSlice";
import type { NavigationItem } from "../../types";

export const navigationFeature = createDataSlice<NavigationItem[]>("navigation", "navigation.json");
export const fetchNavigation = navigationFeature.fetchData;
export default navigationFeature.reducer;
