import type { AuthUser } from "@/lib/types";

let accessToken: string | null = null;
let currentUser: AuthUser | null = null;

export function getAccessToken(): string | null {
  return accessToken;
}

export function getCurrentUser(): AuthUser | null {
  return currentUser;
}

export function setSession(token: string, user: AuthUser): void {
  accessToken = token;
  currentUser = user;
}

export function clearSession(): void {
  accessToken = null;
  currentUser = null;
}
