import { PageHero } from "@/components/layout/page-hero";
import { Card } from "@/components/ui/card";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Gallery | Carmen Fruits Ltd",
  description: "Farm photos, harvests, packaging, transport, events, and operation highlights.",
  path: "/gallery",
});

const sections = ["Farm Photos", "Products", "Harvest", "Packaging", "Transport", "Events", "Videos"];

export default function GalleryPage() {
  return (
    <div className="space-y-12 py-8">
      <PageHero
        title="Inside our fields, facilities, and distribution network"
        subtitle="Visual stories from our farmers, harvesting cycles, packaging stations, and logistics operations."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {sections.map((section, idx) => (
          <Card key={section} className="relative min-h-52 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-[#FFC107]/20" />
            <div className="relative z-10">
              <p className="text-xs font-semibold uppercase tracking-wide text-primary">Gallery Category</p>
              <h3 className="mt-2 text-2xl font-bold text-slate-900">{section}</h3>
              <p className="mt-3 text-sm text-slate-600">Collection {idx + 1} with optimized media slots for Supabase Storage integration.</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
