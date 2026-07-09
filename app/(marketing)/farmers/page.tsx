import { PageHero } from "@/components/layout/page-hero";
import { Card } from "@/components/ui/card";
import { FarmerApplicationForm } from "@/components/forms/farmer-application-form";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Farmers | Carmen Fruits Ltd",
  description: "Become a supplier with requirements, benefits, training details, and an application upload form.",
  path: "/farmers",
});

export default function FarmersPage() {
  return (
    <div className="space-y-12 py-8">
      <PageHero
        title="Become a Carmen Fruits Supplier"
        subtitle="Join our farmer partnership network and access reliable offtake, training, and market support."
      />
      <div className="grid gap-6 lg:grid-cols-[1fr_420px]">
        <div className="space-y-6">
          <Card>
            <h3 className="text-xl font-bold text-slate-900">Requirements</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600">
              <li>National ID and farm location details</li>
              <li>Crop type and acreage information</li>
              <li>Commitment to quality and post-harvest standards</li>
            </ul>
          </Card>
          <Card>
            <h3 className="text-xl font-bold text-slate-900">Benefits</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600">
              <li>Contract farming opportunities</li>
              <li>Guaranteed market access during agreed periods</li>
              <li>Training on handling, grading, and yield improvement</li>
            </ul>
          </Card>
          <Card>
            <h3 className="text-xl font-bold text-slate-900">Frequently Asked Questions</h3>
            <p className="mt-3 text-sm text-slate-600">How often are payments processed? Weekly for approved deliveries based on quality inspections and agreed terms.</p>
          </Card>
        </div>
        <Card className="h-fit">
          <h3 className="text-xl font-bold text-slate-900">Supplier Registration</h3>
          <p className="mt-2 text-sm text-slate-600">Complete the form and upload required documents.</p>
          <div className="mt-4">
            <FarmerApplicationForm />
          </div>
        </Card>
      </div>
    </div>
  );
}
