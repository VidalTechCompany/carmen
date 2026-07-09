"use client";

import Link from "next/link";
import { Menu, SunMoon } from "lucide-react";
import { navItems } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { setTheme } = useTheme();

  return (
    <header className="sticky top-4 z-50 mx-auto w-[min(1200px,92%)] rounded-3xl border border-white/40 bg-white/70 px-5 py-3 shadow-xl shadow-slate-900/5 backdrop-blur-xl">
      <nav className="flex items-center justify-between gap-4">
        <Link href="/" className="text-lg font-bold text-slate-900">
          Carmen Fruits Ltd
        </Link>

        <button
          className="inline-flex rounded-xl p-2 text-slate-700 md:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="hidden items-center gap-5 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-slate-700 transition hover:text-primary">
              {item.label}
            </Link>
          ))}
          <button onClick={() => setTheme("dark")} className="rounded-full p-2 text-slate-700" aria-label="Enable dark mode">
            <SunMoon className="h-4 w-4" />
          </button>
          <Link href="/contact">
            <Button size="sm">Request Quote</Button>
          </Link>
        </div>
      </nav>

      <div className={cn("grid overflow-hidden transition-all md:hidden", open ? "grid-rows-[1fr] pt-3" : "grid-rows-[0fr]")}>
        <div className="min-h-0 space-y-2">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="block rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-primary/5">
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
