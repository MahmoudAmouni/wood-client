import { ContactSection } from "@/components/public/ContactSection";
import { ProductsSection } from "@/components/public/ProductsSection";
import { TextSections } from "@/components/public/TextSections";
import * as homepageApi from "@/lib/api/homepage.api";
import * as productsApi from "@/lib/api/products.api";

export const metadata = { title: "About us — BIO CWT" };

export default async function AboutPage() {
  const [homepage, products] = await Promise.all([homepageApi.get(), productsApi.list()]);

  return (
    <>
      <div className="pt-10">
        <TextSections sections={homepage.textSections} />
      </div>
      <ProductsSection products={products} />
      <ContactSection />
    </>
  );
}
