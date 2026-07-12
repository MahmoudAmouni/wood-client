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

// revalidate: 60 trades up-to-60s-stale homepage content for shared caching, instead
// of cache: 'no-store' which would hit the DB on every request but always be fresh.
export function get(): Promise<Homepage> {
  return httpClient<Homepage>("/homepage", {
    next: { revalidate: 60 },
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
