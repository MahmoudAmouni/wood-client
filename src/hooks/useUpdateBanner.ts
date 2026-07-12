"use client";

import * as homepageApi from "@/lib/api/homepage.api";
import { useMutation } from "./useMutation";

export function useUpdateBanner() {
  const { state, mutate } = useMutation(homepageApi.updateBanner);
  return { state, updateBanner: mutate };
}
