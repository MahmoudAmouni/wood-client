import { Banners } from "@/components/public/Banners";
import { Footer } from "@/components/public/Footer";
import { Header } from "@/components/public/Header";
import { Hero } from "@/components/public/Hero";
import { NewsletterPopup } from "@/components/public/NewsletterPopup";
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
      <Header />
      <main className="flex-1">
        <Hero hero={homepage.hero} />
        <Banners banners={homepage.banners} />
        <ServicesSection services={services} />
        <ProductsSection products={products} />
        <TextSections sections={homepage.textSections} />
      </main>
      <Footer />
      <NewsletterPopup />
    </>
  );
}
