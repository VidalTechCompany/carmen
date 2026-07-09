import { Badge } from "@/components/ui/badge";

export function PageHero({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <section className="relative overflow-hidden rounded-[2.2rem] bg-gradient-to-br from-primary via-[#4CAF50] to-[#2E7D32] px-8 py-16 text-white shadow-2xl shadow-primary/20">
      <div className="absolute -left-24 top-6 h-44 w-44 rounded-full bg-white/20 blur-2xl" />
      <div className="absolute -right-20 bottom-0 h-52 w-52 rounded-full bg-[#FFC107]/25 blur-2xl" />
      <Badge className="border-white/25 bg-white/20 text-white">Carmen Fruits Ltd</Badge>
      <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-tight md:text-5xl">{title}</h1>
      <p className="mt-4 max-w-2xl text-base text-emerald-50 md:text-lg">{subtitle}</p>
    </section>
  );
}
