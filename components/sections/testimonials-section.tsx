import { Card } from "@/components/ui/card";

export function TestimonialsSection() {
  const testimonials = [
    { name: "County Procurement Team", quote: "Reliable weekly deliveries and consistent quality specifications." },
    { name: "Nairobi Supermarket Chain", quote: "Carmen Fruits has become one of our most dependable produce partners." },
    { name: "Partner Farmer Group", quote: "Training and fair buying terms improved our yield and income stability." },
  ];

  return (
    <div className="grid gap-5 md:grid-cols-3">
      {testimonials.map((item) => (
        <Card key={item.name}>
          <p className="text-sm text-slate-600">&quot;{item.quote}&quot;</p>
          <p className="mt-4 text-sm font-semibold text-slate-900">{item.name}</p>
        </Card>
      ))}
    </div>
  );
}
