import { clearSession, getAccessToken, setSession } from "@/lib/auth/session";
import type { AuthResponse } from "@/lib/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api";

export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

interface ErrorResponseBody {
  message?: string | string[];
}

let refreshPromise: Promise<boolean> | null = null;

async function refreshAccessToken(): Promise<boolean> {
  if (!refreshPromise) {
    refreshPromise = (async () => {
      try {
        const response = await fetch(`${API_URL}/auth/refresh`, {
          method: "POST",
          credentials: "include",
        });
        if (!response.ok) {
          clearSession();
          return false;
        }
        const data: AuthResponse = await response.json();
        setSession(data.accessToken, data.user);
        return true;
      } catch {
        clearSession();
        return false;
      }
    })();
  }

  const result = await refreshPromise;
  refreshPromise = null;
  return result;
}

async function parseErrorMessage(response: Response): Promise<string> {
  try {
    const body: ErrorResponseBody = await response.json();
    if (Array.isArray(body.message)) {
      return body.message.join(", ");
    }
    if (typeof body.message === "string") {
      return body.message;
    }
  } catch {
    // response had no JSON body
  }
  return response.statusText || "Something went wrong";
}

export interface HttpClientOptions extends Omit<RequestInit, "body"> {
  body?: unknown;
  skipAuthRetry?: boolean;
}

export async function httpClient<T>(
  path: string,
  options: HttpClientOptions = {},
): Promise<T> {
  const { body, skipAuthRetry, headers, ...rest } = options;
  const isFormData = body instanceof FormData;

  const requestHeaders = new Headers(headers);
  if (!isFormData && body !== undefined) {
    requestHeaders.set("Content-Type", "application/json");
  }

  const accessToken = getAccessToken();
  if (accessToken) {
    requestHeaders.set("Authorization", `Bearer ${accessToken}`);
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...rest,
    credentials: "include",
    headers: requestHeaders,
    body: isFormData ? (body as FormData) : body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (response.status === 401 && !skipAuthRetry && !path.startsWith("/auth/")) {
    const refreshed = await refreshAccessToken();
    if (refreshed) {
      return httpClient<T>(path, { ...options, skipAuthRetry: true });
    }
  }

  if (!response.ok) {
    throw new ApiError(response.status, await parseErrorMessage(response));
  }

  const rawBody = await response.text();
  if (!rawBody) {
    return undefined as T;
  }

  return JSON.parse(rawBody) as T;
}
