"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";

export function FaqSection({ faqs }: { faqs: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {faqs.map((faq, idx) => (
        <Card key={faq.q}>
          <button className="w-full text-left text-lg font-semibold text-slate-900" onClick={() => setOpen(open === idx ? null : idx)}>
            {faq.q}
          </button>
          {open === idx && <p className="mt-3 text-sm text-slate-600">{faq.a}</p>}
        </Card>
      ))}
    </div>
  );
}
