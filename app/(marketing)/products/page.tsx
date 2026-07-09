import { PageHero } from "@/components/layout/page-hero";
import { Card } from "@/components/ui/card";
import { QuoteForm } from "@/components/forms/quote-form";
import { productCatalog } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Products | Carmen Fruits Ltd",
  description: "Explore avocados, mangoes, bananas, citrus, sweet potatoes, and future products with packaging and availability details.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <div className="space-y-12 py-8">
      <PageHero
        title="Enterprise-ready fruit catalog"
        subtitle="Fresh fruits and crop categories tailored for wholesale, retail, institutions, and export workflows."
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="grid gap-5 md:grid-cols-2">
          {productCatalog.map((product) => (
            <Card key={product.id}>
              <p className="text-xs font-semibold uppercase tracking-wide text-primary">{product.category}</p>
              <h3 className="mt-2 text-xl font-bold text-slate-900">{product.name}</h3>
              <p className="mt-2 text-sm text-slate-600">{product.description}</p>
              <p className="mt-3 text-sm text-slate-700"><span className="font-semibold">Availability:</span> {product.availability}</p>
              <p className="mt-1 text-sm text-slate-700"><span className="font-semibold">Packaging:</span> {product.packaging}</p>
              <ul className="mt-3 list-disc pl-5 text-sm text-slate-600">
                {product.benefits.map((benefit) => (
                  <li key={benefit}>{benefit}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        <Card className="h-fit lg:sticky lg:top-28">
          <h3 className="text-2xl font-bold text-slate-900">Request a Quote</h3>
          <p className="mt-2 text-sm text-slate-600">Tell us your quantity and delivery needs.</p>
          <div className="mt-4">
            <QuoteForm />
          </div>
        </Card>
      </div>
    </div>
  );
}
