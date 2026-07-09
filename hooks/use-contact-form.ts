"use client";

import { useMutation } from "@tanstack/react-query";
import { submitContact } from "@/services/public-api";

export function useContactForm() {
  return useMutation({
    mutationFn: submitContact,
  });
}
