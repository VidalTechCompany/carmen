"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useContactForm } from "@/hooks/use-contact-form";
import { toast } from "sonner";

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.email("Enter a valid email"),
  phone: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactSchema = z.infer<typeof contactSchema>;

export function ContactForm() {
  const mutation = useContactForm();
  const form = useForm<ContactSchema>({ resolver: zodResolver(contactSchema) });

  const onSubmit = form.handleSubmit(async (values) => {
    await mutation.mutateAsync(values, {
      onSuccess: () => {
        toast.success("Message sent successfully");
        form.reset();
      },
      onError: () => toast.error("Unable to send message"),
    });
  });

  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <Input placeholder="Full name" {...form.register("name")} />
      {form.formState.errors.name && <p className="text-xs text-red-600">{form.formState.errors.name.message}</p>}
      <Input placeholder="Email address" type="email" {...form.register("email")} />
      {form.formState.errors.email && <p className="text-xs text-red-600">{form.formState.errors.email.message}</p>}
      <Input placeholder="Phone number" {...form.register("phone")} />
      <Textarea placeholder="How can we help you?" {...form.register("message")} />
      {form.formState.errors.message && <p className="text-xs text-red-600">{form.formState.errors.message.message}</p>}
      <Button type="submit" disabled={mutation.isPending}>
        {mutation.isPending ? "Sending..." : "Send Message"}
      </Button>
    </form>
  );
}
