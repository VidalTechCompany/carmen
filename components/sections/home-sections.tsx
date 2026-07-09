"use client";

import { motion } from "framer-motion";
import { Leaf, ShieldCheck, Truck, Users, CheckCircle2 } from "lucide-react";
import { company, featuredProducts, services, stats } from "@/lib/constants";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AnimatedSection } from "@/components/layout/animated-section";
import { useCounter } from "@/hooks/use-counter";
import Link from "next/link";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { FaqSection } from "@/components/sections/faq-section";

function StatCard({ label, value, suffix }: { label: string; value: number; suffix?: string }) {
  const count = useCounter(value, 1400);
  return (
    <Card className="bg-white/80">
      <p className="text-3xl font-bold text-slate-900">
        {count}
        {suffix}
      </p>
      <p className="mt-1 text-sm text-slate-600">{label}</p>
    </Card>
  );
}

export function HomeSections() {
  return (
    <>
      <section className="relative mt-10 overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-primary via-[#4CAF50] to-[#2E7D32] px-8 py-16 text-white md:px-14 md:py-24">
        <div className="absolute -left-20 top-8 h-56 w-56 rounded-full bg-white/20 blur-3xl" />
        <div className="absolute -right-24 bottom-4 h-56 w-56 rounded-full bg-[#FFC107]/30 blur-3xl" />
        <Badge className="border-white/20 bg-white/20 text-white">Premium Fruit Supply</Badge>
        <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
          Fresh Fruits Direct from Trusted Kenyan Farmers
        </h1>
        <p className="mt-5 max-w-2xl text-base text-emerald-50 md:text-lg">
          {company.name} powers wholesale, retail, and institutional fruit supply through verified farmer partnerships, quality control, and modern logistics across Kenya.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/products">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90">
              Explore Products
            </Button>
          </Link>
          <Link href="/farmers">
            <Button size="lg" variant="outline" className="border-white/40 bg-white/10 text-white hover:bg-white/20">
              Become a Supplier
            </Button>
          </Link>
        </div>
      </section>

      <AnimatedSection className="mt-16 grid gap-6 md:grid-cols-3">
        <Card>
          <Leaf className="h-8 w-8 text-primary" />
          <CardTitle className="mt-3">Farm-to-Market Freshness</CardTitle>
          <CardDescription className="mt-2">Cold-chain aware handling and fast movement from farm clusters to buyers.</CardDescription>
        </Card>
        <Card>
          <ShieldCheck className="h-8 w-8 text-primary" />
          <CardTitle className="mt-3">Quality Assurance</CardTitle>
          <CardDescription className="mt-2">Sorting, grading, and traceability processes designed for institutional trust.</CardDescription>
        </Card>
        <Card>
          <Truck className="h-8 w-8 text-primary" />
          <CardTitle className="mt-3">Reliable Distribution</CardTitle>
          <CardDescription className="mt-2">Scheduled deliveries for schools, hospitals, hotels, supermarkets, and exporters.</CardDescription>
        </Card>
      </AnimatedSection>

      <AnimatedSection className="mt-20">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">Featured Fruits</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">Premium produce categories</h2>
          </div>
          <Link href="/products" className="text-sm font-semibold text-primary">
            View all products
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
            >
              <Card className="h-full">
                <p className="text-xs font-semibold uppercase tracking-wide text-primary">{product.category}</p>
                <CardTitle className="mt-2">{product.name}</CardTitle>
                <CardDescription className="mt-3">{product.description}</CardDescription>
                <ul className="mt-4 space-y-2 text-sm text-slate-600">
                  {product.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary" /> {benefit}
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="mt-20">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">Our Services</p>
        <h2 className="mt-2 text-3xl font-bold text-slate-900">Built for growth from farm to enterprise buyers</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card key={service.id}>
              <CardTitle>{service.title}</CardTitle>
              <CardDescription className="mt-2">{service.description}</CardDescription>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-slate-500">{service.audience.join(" • ")}</p>
            </Card>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="mt-20">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">Statistics</p>
        <h2 className="mt-2 text-3xl font-bold text-slate-900">Trusted by farmers and large buyers</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => (
            <StatCard key={item.label} {...item} />
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="mt-20 rounded-[2rem] bg-slate-900 px-8 py-12 text-white">
        <p className="text-sm font-semibold uppercase tracking-wider text-[#FFC107]">Newsletter</p>
        <h3 className="mt-2 text-3xl font-bold">Get market trends and fruit supply updates</h3>
        <p className="mt-3 max-w-2xl text-slate-300">Join procurement leads, supermarkets, and farmer groups receiving our weekly update.</p>
        <div className="mt-6 max-w-xl">
          <NewsletterForm />
        </div>
      </AnimatedSection>

      <AnimatedSection className="mt-20">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">Testimonials</p>
        <h3 className="mt-2 text-3xl font-bold text-slate-900">What our partners say</h3>
        <div className="mt-6">
          <TestimonialsSection />
        </div>
      </AnimatedSection>

      <AnimatedSection className="mt-20">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">Partners</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
          {["County Governments", "Hotels", "Supermarkets", "NGO Programs"].map((partner) => (
            <Card key={partner} className="text-center text-sm font-semibold text-slate-700">
              {partner}
            </Card>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="mt-20">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">FAQ</p>
        <h3 className="mt-2 text-3xl font-bold text-slate-900">Common buyer questions</h3>
        <div className="mt-6">
          <FaqSection
            faqs={[
              {
                q: "Do you supply on recurring weekly schedules?",
                a: "Yes. We support standing orders for institutions and chain retailers with agreed delivery windows.",
              },
              {
                q: "Can Carmen Fruits support multi-county delivery?",
                a: "Yes. Our sourcing and dispatch model serves multiple counties with route-based logistics.",
              },
            ]}
          />
        </div>
      </AnimatedSection>

      <AnimatedSection className="mt-20 rounded-[2rem] bg-gradient-to-r from-primary to-fresh px-8 py-12 text-white">
        <h3 className="text-3xl font-bold">Ready to partner with Carmen Fruits?</h3>
        <p className="mt-3 max-w-2xl text-emerald-50">Talk to our team for wholesale contracts, farmer partnerships, and institutional supply models.</p>
        <div className="mt-6">
          <Link href="/contact">
            <Button className="bg-white text-primary hover:bg-white/90">Contact Sales Team</Button>
          </Link>
        </div>
      </AnimatedSection>

      <AnimatedSection className="mt-20 grid gap-6 md:grid-cols-3">
        <Card>
          <Users className="h-7 w-7 text-primary" />
          <CardTitle className="mt-3">Farmer Partnerships</CardTitle>
          <CardDescription className="mt-2">Training, off-take contracts, and fair buying models for long-term rural prosperity.</CardDescription>
        </Card>
        <Card>
          <CardTitle>How We Work</CardTitle>
          <CardDescription className="mt-2">Source from vetted farmers, grade to specification, and dispatch with transparent communication.</CardDescription>
        </Card>
        <Card>
          <CardTitle>Latest News</CardTitle>
          <CardDescription className="mt-2">Track seasonal availability, nutrition education, and our impact across Kenyan farming communities.</CardDescription>
        </Card>
      </AnimatedSection>
    </>
  );
}
