import { PageHero } from "@/components/layout/page-hero";
import { Card } from "@/components/ui/card";
import { ContactForm } from "@/components/forms/contact-form";
import { company } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact | Carmen Fruits Ltd",
  description: "Contact Carmen Fruits Ltd in Embu, Kenya for wholesale, retail, institutional supply, and farmer partnerships.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="space-y-12 py-8">
      <PageHero
        title="Let us build your fruit supply strategy"
        subtitle="Reach our operations team for contracts, institutional orders, and supplier partnerships."
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <Card>
          <h2 className="text-2xl font-bold text-slate-900">Contact Details</h2>
          <p className="mt-4 text-sm text-slate-700">Address: Embu, Kenya</p>
          <p className="mt-1 text-sm text-slate-700">Phone: {company.phone}</p>
          <p className="mt-1 text-sm text-slate-700">WhatsApp: {company.whatsapp}</p>
          <p className="mt-1 text-sm text-slate-700">Email: {company.email}</p>
          <p className="mt-1 text-sm text-slate-700">Office Hours: Monday-Friday, 8:00-18:00</p>

          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200">
            <iframe
              title="Carmen Fruits Location"
              src="https://www.google.com/maps?q=Embu%2C%20Kenya&output=embed"
              className="h-72 w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Card>

        <Card>
          <h2 className="text-2xl font-bold text-slate-900">Send a Message</h2>
          <p className="mt-2 text-sm text-slate-600">We respond quickly to procurement and partnership inquiries.</p>
          <div className="mt-4">
            <ContactForm />
          </div>
        </Card>
      </div>
    </div>
  );
}
