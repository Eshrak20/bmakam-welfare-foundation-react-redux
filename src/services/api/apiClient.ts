export type ApiValidationErrors = Record<string, string[]>;

export interface ApiFailure {
  success?: false;
  message: string;
  errors?: ApiValidationErrors;
  data?: null;
}

export class ApiRequestError extends Error {
  readonly status: number;
  readonly errors: ApiValidationErrors;

  constructor(status: number, payload: Partial<ApiFailure> = {}) {
    const message = status === 429
      ? `${payload.message ?? "Too many requests."} Please wait a minute before trying again.`
      : payload.message ?? `API request failed with status ${status}.`;
    super(message);
    this.name = "ApiRequestError";
    this.status = status;
    this.errors = payload.errors ?? {};
  }
}

const apiBaseUrl = (
  import.meta.env.VITE_API_BASE_URL ??
  (import.meta.env.DEV ? "http://localhost:8000/api" : "")
).replace(/\/+$/, "");

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readFailure(payload: unknown): Partial<ApiFailure> {
  if (!isRecord(payload)) return {};

  const errors: ApiValidationErrors = {};
  if (isRecord(payload.errors)) {
    for (const [field, messages] of Object.entries(payload.errors)) {
      if (Array.isArray(messages) && messages.every((message) => typeof message === "string")) {
        errors[field] = messages;
      }
    }
  }

  return {
    ...(typeof payload.message === "string" ? { message: payload.message } : {}),
    ...(Object.keys(errors).length ? { errors } : {}),
  };
}

export async function apiRequest(path: string, options: RequestInit = {}): Promise<unknown> {
  if (!apiBaseUrl) throw new Error("VITE_API_BASE_URL is not configured.");

  const headers = new Headers(options.headers);
  headers.set("Accept", "application/json");
  if (options.body !== undefined) headers.set("Content-Type", "application/json");

  let response: Response;
  try {
    response = await fetch(`${apiBaseUrl}/${path.replace(/^\/+/, "")}`, { ...options, headers });
  } catch {
    throw new Error("Unable to reach the server. Please check your connection and try again.");
  }

  const responseText = await response.text();
  let payload: unknown;
  if (responseText) {
    try {
      payload = JSON.parse(responseText) as unknown;
    } catch {
      if (response.ok) throw new Error("The server returned an invalid response. Please try again.");
    }
  }

  if (!response.ok) {
    throw new ApiRequestError(response.status, readFailure(payload));
  }
  if (payload === undefined) {
    throw new Error("The server returned an empty response. Please try again.");
  }

  return payload;
}
