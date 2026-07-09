"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function Carousel({ slides }: { slides: string[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 3500);

    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="relative overflow-hidden rounded-3xl">
      {slides.map((slide, idx) => (
        <div key={slide} className={cn("absolute inset-0 transition-opacity duration-500", idx === index ? "opacity-100" : "opacity-0")}>
          <div className="flex h-56 items-end bg-gradient-to-br from-primary/30 to-gold/30 p-6 text-2xl font-bold text-slate-900">{slide}</div>
        </div>
      ))}
      <div className="h-56" />
    </div>
  );
}
