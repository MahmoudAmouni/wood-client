import { httpClient } from "@/lib/http/client";
import type { AuthResponse, LoginInput } from "@/lib/types";

export function login(input: LoginInput): Promise<AuthResponse> {
  return httpClient<AuthResponse>("/auth/login", {
    method: "POST",
    body: input,
  });
}

export function refresh(): Promise<AuthResponse> {
  return httpClient<AuthResponse>("/auth/refresh", {
    method: "POST",
    skipAuthRetry: true,
  });
}

export function logout(): Promise<{ success: true }> {
  return httpClient<{ success: true }>("/auth/logout", {
    method: "POST",
  });
}
