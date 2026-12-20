import { createDataSlice } from "../createDataSlice";
import type { ImpactData } from "../../types";

export const impactFeature = createDataSlice<ImpactData>("impact", "impact.json");
export const fetchImpact = impactFeature.fetchData;
export default impactFeature.reducer;
