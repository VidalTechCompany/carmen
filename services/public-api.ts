import { apiClient } from "@/services/api-client";

export type ContactPayload = {
  name: string;
  email: string;
  phone?: string;
  message: string;
};

export type NewsletterPayload = {
  email: string;
};

export type QuotePayload = {
  product: string;
  quantity: string;
  company: string;
  email: string;
};

export async function submitContact(payload: ContactPayload) {
  const response = await apiClient.post("/contact", payload);
  return response.data;
}

export async function subscribeNewsletter(payload: NewsletterPayload) {
  const response = await apiClient.post("/newsletter", payload);
  return response.data;
}

export async function requestQuote(payload: QuotePayload) {
  const response = await apiClient.post("/quote", payload);
  return response.data;
}

export async function submitFarmerApplication(formData: FormData) {
  const response = await apiClient.post("/farmer-application", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
}
