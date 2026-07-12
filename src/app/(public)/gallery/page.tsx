import { ContactSection } from "@/components/public/ContactSection";
import { ProductsSection } from "@/components/public/ProductsSection";
import { ServicesSection } from "@/components/public/ServicesSection";
import * as productsApi from "@/lib/api/products.api";
import * as servicesApi from "@/lib/api/services.api";

export const metadata = { title: "Gallery — BIO CWT" };

export default async function GalleryPage() {
  const [services, products] = await Promise.all([servicesApi.list(), productsApi.list()]);

  return (
    <>
      <ProductsSection products={products} />
      <ServicesSection services={services} />
      <ContactSection />
    </>
  );
}
