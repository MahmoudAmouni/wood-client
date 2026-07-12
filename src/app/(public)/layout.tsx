import { Footer } from "@/components/public/Footer";
import { Header } from "@/components/public/Header";
import { NewsletterPopup } from "@/components/public/NewsletterPopup";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-espresso-950">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <NewsletterPopup />
    </div>
  );
}
