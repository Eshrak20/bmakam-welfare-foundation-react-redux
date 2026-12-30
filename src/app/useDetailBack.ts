import { useCallback } from "react";
import { useNavigate } from "react-router-dom";

export default function useDetailBack(fallbackPath: string): () => void {
  const navigate = useNavigate();

  return useCallback(() => {
    const historyState: unknown = window.history.state;
    const index = typeof historyState === "object" && historyState !== null
      ? (historyState as { idx?: unknown }).idx
      : null;

    if (typeof index === "number" && index > 0) {
      navigate(-1);
      return;
    }

    navigate(fallbackPath, { replace: true });
  }, [fallbackPath, navigate]);
}
