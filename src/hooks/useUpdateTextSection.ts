"use client";

import * as homepageApi from "@/lib/api/homepage.api";
import { useMutation } from "./useMutation";

export function useUpdateTextSection() {
  const { state, mutate } = useMutation(homepageApi.updateTextSection);
  return { state, updateTextSection: mutate };
}
