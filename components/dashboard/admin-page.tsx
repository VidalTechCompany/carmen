import { AdminShell } from "@/components/dashboard/admin-shell";
import { Card } from "@/components/ui/card";

export function AdminPage({ title, description }: { title: string; description: string }) {
  return (
    <AdminShell title={title}>
      <Card>
        <h2 className="text-xl font-bold text-slate-900">{title}</h2>
        <p className="mt-2 text-sm text-slate-600">{description}</p>
      </Card>
    </AdminShell>
  );
}
