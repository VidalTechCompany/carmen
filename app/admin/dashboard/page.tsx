import { AdminShell } from "@/components/dashboard/admin-shell";
import { DashboardWidgets } from "@/components/dashboard/dashboard-widgets";

export default function AdminDashboardPage() {
  return (
    <AdminShell title="Dashboard & Analytics">
      <DashboardWidgets />
    </AdminShell>
  );
}
