function readAnimationEnabled(value: string | undefined): boolean {
  if (value === undefined) return true;

  const normalized = value.trim().toLowerCase();
  if (normalized === "true") return true;
  if (normalized === "false") return false;

  throw new Error("VITE_LANGUAGE_LOADING_ENABLED must be set to 'true' or 'false'.");
}

function readAnimationDuration(value: string | undefined): number {
  if (value === undefined) return 4000;

  const duration = Number(value.trim());
  if (!Number.isInteger(duration) || duration < 3000 || duration > 5000) {
    throw new Error("VITE_LANGUAGE_LOADING_DURATION_MS must be an integer between 3000 and 5000.");
  }

  return duration;
}

export const LANGUAGE_ANIMATION_ENABLED = readAnimationEnabled(import.meta.env.VITE_LANGUAGE_LOADING_ENABLED);
export const LANGUAGE_ANIMATION_DURATION_MS = readAnimationDuration(import.meta.env.VITE_LANGUAGE_LOADING_DURATION_MS);
