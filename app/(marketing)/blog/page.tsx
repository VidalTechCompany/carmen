import { PageHero } from "@/components/layout/page-hero";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Blog | Carmen Fruits Ltd",
  description: "Healthy eating, agriculture, fruit benefits, farmer tips, and company news.",
  path: "/blog",
});

const posts = [
  { title: "Top 7 Nutritional Benefits of Avocados", category: "Fruit Benefits" },
  { title: "How Farmers Can Reduce Post-Harvest Loss", category: "Farmer Tips" },
  { title: "Institutional Fruit Procurement Checklist", category: "Agriculture" },
  { title: "Company Update: New Supply Nodes in Eastern Kenya", category: "Company News" },
];

export default function BlogPage() {
  return (
    <div className="space-y-12 py-8">
      <PageHero
        title="Insights for healthier communities and stronger agricultural systems"
        subtitle="Browse expert articles across healthy eating, crop value chains, and practical farmer education."
      />
      <Card>
        <h2 className="text-xl font-bold text-slate-900">Search Articles</h2>
        <div className="mt-3 max-w-md">
          <Input placeholder="Search by topic or keyword" />
        </div>
      </Card>
      <div className="grid gap-6 md:grid-cols-2">
        {posts.map((post) => (
          <Card key={post.title}>
            <p className="text-xs font-semibold uppercase tracking-wide text-primary">{post.category}</p>
            <h3 className="mt-2 text-xl font-bold text-slate-900">{post.title}</h3>
            <p className="mt-3 text-sm text-slate-600">Structured for future CMS integration with Supabase and admin content workflows.</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
