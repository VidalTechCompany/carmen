"use client";

import { useMutation } from "@tanstack/react-query";
import { subscribeNewsletter } from "@/services/public-api";

export function useNewsletter() {
  return useMutation({
    mutationFn: subscribeNewsletter,
  });
}
