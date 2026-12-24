export interface LanguageNavigationState {
  languageChange: true;
  showTransition: boolean;
  scrollY: number;
  anchor: {
    id: string;
    top: number;
  } | null;
}

export function isLanguageNavigationState(value: unknown): value is LanguageNavigationState {
  if (typeof value !== "object" || value === null) return false;

  const state = value as Record<string, unknown>;
  if (
    state.languageChange !== true
    || typeof state.showTransition !== "boolean"
    || typeof state.scrollY !== "number"
  ) return false;
  if (state.anchor === null) return true;
  if (typeof state.anchor !== "object" || state.anchor === null) return false;

  const anchor = state.anchor as Record<string, unknown>;
  return typeof anchor.id === "string" && typeof anchor.top === "number";
}
