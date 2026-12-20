import { createDataSlice } from "../createDataSlice";
import type { DonationCategory } from "../../types";

export const donationsFeature = createDataSlice<DonationCategory[]>("donations", "donations.json");
export const fetchDonations = donationsFeature.fetchData;
export default donationsFeature.reducer;
