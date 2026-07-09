import { Card } from "@/components/ui/card";

export function StatisticCard({ label, value }: { label: string; value: string }) {
  return (
    <Card>
      <p className="text-3xl font-bold text-slate-900">{value}</p>
      <p className="mt-1 text-sm text-slate-600">{label}</p>
    </Card>
  );
}
