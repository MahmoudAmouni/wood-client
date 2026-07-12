"use client";

import * as authApi from "@/lib/api/auth.api";
import { setSession } from "@/lib/auth/session";
import { useMutation } from "./useMutation";
import type { LoginInput } from "@/lib/types";

export function useLogin() {
  const { state, mutate } = useMutation(async (input: LoginInput) => {
    const response = await authApi.login(input);
    setSession(response.accessToken, response.user);
    return response;
  });

  return { state, login: mutate };
}
