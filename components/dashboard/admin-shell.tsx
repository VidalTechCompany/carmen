"use client";

import Link from "next/link";
import { adminNav } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";

export function AdminShell({ title, children }: { title: string; children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="mx-auto grid w-[min(1400px,96%)] grid-cols-1 gap-6 py-6 lg:grid-cols-[280px_1fr]">
        <aside className="rounded-3xl border border-white/50 bg-white p-5 shadow-lg">
          <h2 className="text-lg font-bold text-slate-900">Carmen Admin</h2>
          <p className="mt-1 text-xs text-slate-500">Operations Console</p>
          <div className="mt-5 space-y-1">
            {adminNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "block rounded-xl px-3 py-2 text-sm font-medium transition",
                  pathname === item.href ? "bg-primary text-white" : "text-slate-700 hover:bg-slate-100"
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </aside>
        <main>
          <div className="mb-5 rounded-3xl bg-white p-6 shadow-sm">
            <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}
