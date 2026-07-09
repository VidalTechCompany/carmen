import Link from "next/link";

export function Sidebar({ items }: { items: { label: string; href: string }[] }) {
  return (
    <aside className="rounded-3xl border border-slate-200 bg-white p-4">
      <ul className="space-y-1">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="block rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-slate-100">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
