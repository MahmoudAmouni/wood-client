import { BannerCard } from "@/components/dashboard/homepage/BannerCard";
import { HeroForm } from "@/components/dashboard/homepage/HeroForm";
import { TextSectionCard } from "@/components/dashboard/homepage/TextSectionCard";
import * as homepageApi from "@/lib/api/homepage.api";

export default async function DashboardHomepagePage() {
  const homepage = await homepageApi.get();

  return (
    <div className="flex flex-col gap-8">
      {homepage.hero && <HeroForm hero={homepage.hero} />}

      <section className="flex flex-col gap-4">
        <h2 className="font-display text-xl font-semibold text-wood-800">Banners</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {homepage.banners.map((banner) => (
            <BannerCard key={banner.id} banner={banner} />
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="font-display text-xl font-semibold text-wood-800">Text Sections</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {homepage.textSections.map((section) => (
            <TextSectionCard key={section.id} textSection={section} />
          ))}
        </div>
      </section>
    </div>
  );
}
