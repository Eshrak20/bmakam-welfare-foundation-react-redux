export interface ApiValidationErrors {
  [field: string]: string[];
}

export interface ApiErrorPayload {
  message?: string;
  errors?: ApiValidationErrors;
}

export class ApiRequestError extends Error {
  readonly status: number;
  readonly errors: ApiValidationErrors;

  constructor(status: number, payload: ApiErrorPayload = {}) {
    super(payload.message ?? `API request failed with status ${status}.`);
    this.name = "ApiRequestError";
    this.status = status;
    this.errors = payload.errors ?? {};
  }
}

const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL ?? "https://admin.bmakam.org/api").replace(/\/$/, "");

export async function apiRequest<T = unknown>(path: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers);
  headers.set("Accept", "application/json");
  headers.set("Content-Type", "application/json");

  let response: Response;
  try {
    response = await fetch(`${apiBaseUrl}${path}`, { ...options, headers });
  } catch {
    throw new Error("Unable to reach the server. Please check your connection and try again.");
  }

  const payload = await response.json().catch(() => ({})) as ApiErrorPayload & T;
  if (!response.ok) throw new ApiRequestError(response.status, payload);
  return payload as T;
}
