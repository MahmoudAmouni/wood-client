import { httpClient } from "@/lib/http/client";
import type {
  Banner,
  Hero,
  Homepage,
  TextSection,
  UpdateBannerInput,
  UpdateHeroInput,
  UpdateTextSectionInput,
} from "@/lib/types";

// no-store keeps edits from the dashboard visible immediately; adding a
// cache would require wiring revalidateTag into every mutation hook.
export function get(): Promise<Homepage> {
  return httpClient<Homepage>("/homepage", {
    cache: "no-store",
  });
}

export function updateHero(input: UpdateHeroInput): Promise<Hero> {
  return httpClient<Hero>("/homepage/hero", {
    method: "PATCH",
    body: input,
  });
}

export function updateBanner(id: string, input: UpdateBannerInput): Promise<Banner> {
  return httpClient<Banner>(`/homepage/banners/${id}`, {
    method: "PATCH",
    body: input,
  });
}

export function updateTextSection(
  id: string,
  input: UpdateTextSectionInput,
): Promise<TextSection> {
  return httpClient<TextSection>(`/homepage/text-sections/${id}`, {
    method: "PATCH",
    body: input,
  });
}
