import { useEffect } from "react";
import { RouterProvider } from "react-router-dom";
import { useAppDispatch } from "./app/hooks";
import { router } from "./app/router";
import { fetchDonations } from "./features/donations/donationsSlice";
import { fetchImpact } from "./features/impact/impactSlice";
import { fetchNavigation } from "./features/navigation/navigationSlice";
import { fetchSite } from "./features/site/siteSlice";

export default function App() {
  return (
    <>
      <DataInitializer />
      <RouterProvider router={router} />
    </>
  );
}

function DataInitializer() {
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(fetchSite());
    dispatch(fetchNavigation());
    dispatch(fetchDonations());
    dispatch(fetchImpact());
  }, [dispatch]);
  return null;
}
