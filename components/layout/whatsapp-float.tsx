import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { company } from "@/lib/constants";

export function WhatsAppFloat() {
  const href = `https://wa.me/${company.whatsapp.replace(/[^\\d]/g, "")}`;
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-2xl shadow-emerald-600/30 transition hover:scale-105"
    >
      <MessageCircle className="h-4 w-4" /> WhatsApp
    </Link>
  );
}
