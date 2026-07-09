import { PageHero } from "@/components/layout/page-hero";
import { Card } from "@/components/ui/card";
import { QuoteForm } from "@/components/forms/quote-form";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Compost Manure | Carmen Fruits Ltd",
  description: "Learn about compost manure benefits, production process, environmental impact, and pricing inquiries.",
  path: "/compost-manure",
});

export default function CompostManurePage() {
  return (
    <div className="space-y-12 py-8">
      <PageHero
        title="Organic Compost Manure for Healthy Soils"
        subtitle="Produced from agricultural waste streams to support regenerative farming and reduce environmental impact."
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <Card>
            <h2 className="text-xl font-bold text-slate-900">Benefits</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600">
              <li>Improves soil structure and moisture retention</li>
              <li>Boosts microbial activity for stronger crops</li>
              <li>Reduces dependence on synthetic fertilizers</li>
            </ul>
          </Card>
          <Card>
            <h2 className="text-xl font-bold text-slate-900">How It Is Produced</h2>
            <p className="mt-3 text-sm text-slate-600">Sorted organic matter is composted under monitored temperature and moisture cycles, matured, then quality-tested before packaging.</p>
          </Card>
          <Card>
            <h2 className="text-xl font-bold text-slate-900">Environmental Impact</h2>
            <p className="mt-3 text-sm text-slate-600">Our compost program helps divert biodegradable waste from landfills while enriching Kenyan farms with circular nutrients.</p>
          </Card>
        </div>
        <Card className="h-fit">
          <h3 className="text-xl font-bold text-slate-900">Order / Pricing Inquiry</h3>
          <p className="mt-2 text-sm text-slate-600">Share quantity and location for a custom quote.</p>
          <div className="mt-4">
            <QuoteForm />
          </div>
        </Card>
      </div>
    </div>
  );
}
