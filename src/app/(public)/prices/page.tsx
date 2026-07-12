import { ContactSection } from "@/components/public/ContactSection";
import { PriceListSection } from "@/components/public/PriceListSection";
import * as priceListApi from "@/lib/api/price-list.api";

export const metadata = { title: "Prices for services — BIO CWT" };

export default async function PricesPage() {
  const items = await priceListApi.list();

  return (
    <>
      <PriceListSection items={items} />
      <ContactSection />
    </>
  );
}
