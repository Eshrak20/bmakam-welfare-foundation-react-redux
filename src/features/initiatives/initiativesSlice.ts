import { createDataSlice } from "../createDataSlice";
import type { Initiative } from "../../types";

export const initiativesFeature = createDataSlice<Initiative[]>("initiatives", "initiatives.json");
export const fetchInitiatives = initiativesFeature.fetchData;
export default initiativesFeature.reducer;
