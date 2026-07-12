"use client";

import * as homepageApi from "@/lib/api/homepage.api";
import { useMutation } from "./useMutation";

export function useUpdateHero() {
  const { state, mutate } = useMutation(homepageApi.updateHero);
  return { state, updateHero: mutate };
}
