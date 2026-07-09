"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { requestQuote } from "@/services/public-api";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

const schema = z.object({
  product: z.string().min(2, "Product is required"),
  quantity: z.string().min(1, "Quantity is required"),
  company: z.string().min(2, "Company is required"),
  email: z.email("Enter a valid email"),
});

type QuoteFormValues = z.infer<typeof schema>;

export function QuoteForm() {
  const mutation = useMutation({ mutationFn: requestQuote });
  const form = useForm<QuoteFormValues>({ resolver: zodResolver(schema) });

  const onSubmit = form.handleSubmit(async (values) => {
    await mutation.mutateAsync(values, {
      onSuccess: () => {
        toast.success("Quote request sent");
        form.reset();
      },
      onError: () => toast.error("Could not send quote request"),
    });
  });

  return (
    <form className="space-y-3" onSubmit={onSubmit}>
      <Input placeholder="Product" {...form.register("product")} />
      <Input placeholder="Quantity (e.g. 2 tons/week)" {...form.register("quantity")} />
      <Input placeholder="Company" {...form.register("company")} />
      <Input type="email" placeholder="Email" {...form.register("email")} />
      <Button type="submit" disabled={mutation.isPending} className="w-full">
        {mutation.isPending ? "Submitting..." : "Request Quote"}
      </Button>
    </form>
  );
}
