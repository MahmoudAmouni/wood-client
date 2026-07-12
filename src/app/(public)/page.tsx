import { Banners } from "@/components/public/Banners";
import { ContactSection } from "@/components/public/ContactSection";
import { Hero } from "@/components/public/Hero";
import { ProductsSection } from "@/components/public/ProductsSection";
import { ServicesSection } from "@/components/public/ServicesSection";
import { TextSections } from "@/components/public/TextSections";
import * as homepageApi from "@/lib/api/homepage.api";
import * as productsApi from "@/lib/api/products.api";
import * as servicesApi from "@/lib/api/services.api";

export default async function HomePage() {
  const [homepage, services, products] = await Promise.all([
    homepageApi.get(),
    servicesApi.list(),
    productsApi.list(),
  ]);

  return (
    <>
      <Hero hero={homepage.hero} />
      <ServicesSection services={services} />
      <ProductsSection products={products} />
      <Banners banners={homepage.banners} />
      <TextSections sections={homepage.textSections} />
      <ContactSection />
    </>
  );
}
