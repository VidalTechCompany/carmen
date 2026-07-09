"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useNewsletter } from "@/hooks/use-newsletter";
import { toast } from "sonner";

const schema = z.object({
  email: z.email("Enter a valid email"),
});

type NewsletterSchema = z.infer<typeof schema>;

export function NewsletterForm() {
  const mutation = useNewsletter();
  const form = useForm<NewsletterSchema>({ resolver: zodResolver(schema) });

  const onSubmit = form.handleSubmit(async (values) => {
    await mutation.mutateAsync(values, {
      onSuccess: () => {
        toast.success("Subscribed to newsletter");
        form.reset();
      },
      onError: () => toast.error("Subscription failed"),
    });
  });

  return (
    <form className="flex flex-col gap-3 sm:flex-row" onSubmit={onSubmit}>
      <Input type="email" placeholder="Enter your email" {...form.register("email")} className="bg-white/90" />
      <Button type="submit" disabled={mutation.isPending}>
        {mutation.isPending ? "Submitting..." : "Subscribe"}
      </Button>
    </form>
  );
}
