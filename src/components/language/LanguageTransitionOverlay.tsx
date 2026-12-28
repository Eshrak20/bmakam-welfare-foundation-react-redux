import { useEffect, useState } from "react";
import { Globe2 } from "lucide-react";
import { useLocation, useNavigationType } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { isLanguageNavigationState } from "../../i18n/languageNavigation";
import { LANGUAGE_ANIMATION_DURATION_MS } from "./language-animation";

export default function LanguageTransitionOverlay() {
  const { state, key } = useLocation();
  const navigationType = useNavigationType();
  const { t } = useTranslation("common");
  const [dismissedKey, setDismissedKey] = useState<string | null>(null);
  const isLanguageChange = isLanguageNavigationState(state);
  const isVisible = navigationType === "PUSH"
    && isLanguageChange
    && state.showTransition
    && dismissedKey !== key;

  useEffect(() => {
    if (!isVisible) return;

    const timeout = window.setTimeout(
      () => setDismissedKey(key),
      LANGUAGE_ANIMATION_DURATION_MS,
    );
    return () => window.clearTimeout(timeout);
  }, [isVisible, key]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-[#082c22]/45 px-4 backdrop-blur-md">
      <div
        className="flex w-full max-w-sm flex-col items-center gap-5 rounded-3xl border border-white/70 bg-white/95 px-8 py-8 text-center shadow-2xl backdrop-blur-xl"
        role="status"
        aria-live="polite"
        aria-busy="true"
      >
        <div className="relative grid size-28 place-items-center" aria-hidden="true">
          <svg className="absolute inset-0 size-full -rotate-90" viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="45" stroke="#e5eee7" strokeWidth="5" />
            <circle
              cx="50"
              cy="50"
              r="45"
              stroke="#155c43"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray="283"
              strokeDashoffset="283"
            >
              <animate
                attributeName="stroke-dashoffset"
                from="283"
                to="0"
                dur={`${LANGUAGE_ANIMATION_DURATION_MS}ms`}
                fill="freeze"
              />
            </circle>
          </svg>
          <div className="grid size-20 place-items-center rounded-full bg-[#f0f5f0] shadow-inner">
            <Globe2 className="size-9 text-primary" />
          </div>
        </div>
        <div>
          <p className="text-lg font-bold text-[#103e30]">{t("language.switching")}</p>
          <p className="mt-1 text-sm text-muted-foreground">{t("language.pleaseWait")}</p>
        </div>
      </div>
    </div>
  );
}
