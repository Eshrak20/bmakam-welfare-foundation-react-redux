import { createDataSlice } from "../createDataSlice";
import type { Program } from "../../types";

export const programsFeature = createDataSlice<Program[]>("programs", "programs.json");
export const fetchPrograms = programsFeature.fetchData;
export default programsFeature.reducer;
