"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Drawer({ open, children, onClose }: { open: boolean; children: ReactNode; onClose: () => void }) {
  return (
    <div className={cn("fixed inset-0 z-[90] transition", open ? "pointer-events-auto" : "pointer-events-none")}>
      <button className={cn("absolute inset-0 bg-slate-900/35 transition", open ? "opacity-100" : "opacity-0")} onClick={onClose} aria-label="Close drawer" />
      <aside className={cn("absolute right-0 top-0 h-full w-[320px] bg-white p-5 shadow-2xl transition-transform", open ? "translate-x-0" : "translate-x-full")}>
        {children}
      </aside>
    </div>
  );
}
