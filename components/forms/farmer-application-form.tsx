"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { submitFarmerApplication } from "@/services/public-api";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";

export function FarmerApplicationForm() {
  const [document, setDocument] = useState<File | null>(null);
  const mutation = useMutation({ mutationFn: submitFarmerApplication });

  async function onSubmit(formData: FormData) {
    if (!document) {
      toast.error("Please upload a document");
      return;
    }

    formData.append("document", document);

    await mutation.mutateAsync(formData, {
      onSuccess: () => toast.success("Application submitted"),
      onError: () => toast.error("Submission failed"),
    });
  }

  return (
    <form
      className="space-y-3"
      action={async (formData) => {
        await onSubmit(formData);
      }}
    >
      <Input name="name" placeholder="Farmer full name" required />
      <Input name="phone" placeholder="Phone number" required />
      <Input name="location" placeholder="Farm location" required />
      <Input name="acreage" placeholder="Farm acreage" required />
      <Input
        type="file"
        name="document"
        accept=".pdf,.jpg,.jpeg,.png"
        required
        onChange={(event) => setDocument(event.target.files?.[0] ?? null)}
      />
      <Button type="submit" disabled={mutation.isPending}>
        {mutation.isPending ? "Submitting..." : "Submit Application"}
      </Button>
    </form>
  );
}
