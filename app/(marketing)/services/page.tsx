import { PageHero } from "@/components/layout/page-hero";
import { Card } from "@/components/ui/card";
import { services } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Services | Carmen Fruits Ltd",
  description: "Wholesale, retail, institutional supply, NGO partnerships, consultancy, and fruit sourcing services.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <div className="space-y-12 py-8">
      <PageHero
        title="Strategic supply services for every buyer profile"
        subtitle="From schools and hospitals to supermarkets and county governments, we deliver flexible fruit supply systems."
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <Card key={service.id}>
            <h3 className="text-xl font-bold text-slate-900">{service.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{service.description}</p>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-primary">{service.audience.join(" • ")}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
