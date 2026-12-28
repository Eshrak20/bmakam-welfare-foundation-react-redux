
import { useLocation, useNavigate } from "react-router-dom";
import { useMediaLanguage } from "./useMediaLanguage";

type DetailNavigationState = {
  from?: string;
};

export function useMediaDetailBack() {
  const location = useLocation();
  const navigate = useNavigate();
  const { prefix } = useMediaLanguage();

  const handleBack = () => {
    const state = location.state as DetailNavigationState | null;
    const from = state?.from;

    const homePath = prefix;
    const mediaPath = `${prefix}/media`;

    const validDestination =
      from === homePath ||
      from === `${homePath}/` ||
      from === mediaPath;

    navigate(validDestination ? from! : mediaPath);
  };

  return handleBack;
}
