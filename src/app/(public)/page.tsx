import { Banners } from "@/components/public/Banners";
import { ContactSection } from "@/components/public/ContactSection";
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
    <div className="bg-espresso-950">
      <Header />
      <main className="flex-1">
        <Hero hero={homepage.hero} products={products} />
        <ServicesSection services={services} />
        <ProductsSection products={products} />
        <Banners banners={homepage.banners} />
        <TextSections sections={homepage.textSections} />
        <ContactSection />
      </main>
      <Footer />
      <NewsletterPopup />
    </div>
  );
}
