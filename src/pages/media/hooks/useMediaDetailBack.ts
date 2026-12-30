
import useDetailBack from "../../../app/useDetailBack";
import { useMediaLanguage } from "./useMediaLanguage";

export function useMediaDetailBack() {
  const { prefix } = useMediaLanguage();
  return useDetailBack(`${prefix}/media`);
}
