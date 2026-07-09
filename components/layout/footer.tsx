import Link from "next/link";
import { company, navItems } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-slate-200/70 bg-slate-900 text-slate-100">
      <div className="mx-auto grid w-[min(1200px,92%)] gap-10 py-14 md:grid-cols-3">
        <div>
          <h3 className="text-xl font-semibold">{company.name}</h3>
          <p className="mt-3 text-sm text-slate-300">{company.tagline}</p>
          <p className="mt-2 text-sm text-slate-400">{company.location}</p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-300">Explore</h4>
          <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="text-slate-200 transition hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-300">Contact</h4>
          <p className="mt-3 text-sm text-slate-200">{company.phone}</p>
          <p className="mt-1 text-sm text-slate-200">{company.email}</p>
          <p className="mt-1 text-sm text-slate-400">Mon-Fri: 8:00-18:00</p>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} Carmen Fruits Ltd. All rights reserved.
      </div>
    </footer>
  );
}
