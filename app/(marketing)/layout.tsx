import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { WhatsAppFloat } from "@/components/layout/whatsapp-float";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative overflow-x-hidden bg-[radial-gradient(circle_at_15%_0%,rgba(76,175,80,0.18),transparent_38%),radial-gradient(circle_at_85%_12%,rgba(255,193,7,0.16),transparent_35%),linear-gradient(#f8f9fa,#ffffff)]">
      <Navbar />
      <main className="mx-auto w-[min(1200px,92%)] pb-12">{children}</main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
