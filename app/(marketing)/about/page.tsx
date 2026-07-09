import { PageHero } from "@/components/layout/page-hero";
import { Card } from "@/components/ui/card";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About Carmen Fruits Ltd",
  description: "Our story, mission, vision, values, management team, and growth journey in Kenya's fruit value chain.",
  path: "/about",
});

const values = ["Integrity", "Farmer Prosperity", "Food Safety", "Sustainability", "Operational Excellence"];

export default function AboutPage() {
  return (
    <div className="space-y-12 py-8">
      <PageHero
        title="Building a trusted fruit ecosystem from Embu to the world"
        subtitle="Carmen Fruits Ltd connects farmers, institutions, retailers, and exporters through quality-first sourcing, training, and transparent delivery systems."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="text-2xl font-bold text-slate-900">Company Story</h2>
          <p className="mt-3 text-slate-600">Started as a small aggregation initiative in Embu, Carmen Fruits Ltd has evolved into a multi-channel agricultural supplier serving wholesale, retail, and institutions.</p>
          <h3 className="mt-6 text-lg font-semibold">Mission</h3>
          <p className="mt-2 text-slate-600">Deliver consistent, high-quality produce while increasing farmer incomes through fair and transparent market access.</p>
          <h3 className="mt-6 text-lg font-semibold">Vision</h3>
          <p className="mt-2 text-slate-600">To become East Africa&apos;s most trusted fruit supply and farmer partnership brand.</p>
        </Card>
        <Card>
          <h2 className="text-2xl font-bold text-slate-900">Core Values</h2>
          <ul className="mt-4 grid gap-2">
            {values.map((value) => (
              <li key={value} className="rounded-xl bg-slate-50 px-4 py-3 text-slate-700">{value}</li>
            ))}
          </ul>
          <h3 className="mt-6 text-lg font-semibold">Company Culture</h3>
          <p className="mt-2 text-slate-600">Human-centered teamwork, practical innovation, and long-term partnerships with growers and buyers.</p>
        </Card>
      </div>

      <Card>
        <h2 className="text-2xl font-bold text-slate-900">Our Journey Timeline</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-4">
          {[
            "2017 - Farmer network formed",
            "2020 - Institutional contracts launched",
            "2023 - Expanded to multi-county sourcing",
            "2026 - Building scalable agri-commerce foundation",
          ].map((item) => (
            <div key={item} className="rounded-2xl border border-slate-100 bg-white p-4 text-sm text-slate-700">{item}</div>
          ))}
        </div>
      </Card>
    </div>
  );
}
