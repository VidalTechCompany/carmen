import { Product } from "@/types";
import { Card } from "@/components/ui/card";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Card>
      <p className="text-xs font-semibold uppercase tracking-wide text-primary">{product.category}</p>
      <h3 className="mt-2 text-xl font-bold text-slate-900">{product.name}</h3>
      <p className="mt-2 text-sm text-slate-600">{product.description}</p>
    </Card>
  );
}
