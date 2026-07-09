import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Table, Td, Th } from "@/components/ui/table";

export function DashboardWidgets() {
  return (
    <div className="grid gap-5">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {["Revenue", "Orders", "Active Farmers", "Open Messages"].map((metric, idx) => (
          <Card key={metric}>
            <CardDescription>{metric}</CardDescription>
            <CardTitle className="mt-2 text-2xl">{["KES 2.4M", "482", "1,204", "18"][idx]}</CardTitle>
          </Card>
        ))}
      </div>
      <Card>
        <CardTitle>Recent Orders</CardTitle>
        <div className="mt-4 overflow-auto">
          <Table>
            <thead>
              <tr>
                <Th>Order ID</Th>
                <Th>Customer</Th>
                <Th>Status</Th>
                <Th>Total</Th>
              </tr>
            </thead>
            <tbody>
              {[
                ["ORD-1002", "Embu Supermarket", "Fulfilled", "KES 210,000"],
                ["ORD-1001", "Green Hotel Group", "Processing", "KES 138,000"],
              ].map((row) => (
                <tr key={row[0]} className="border-t border-slate-100">
                  {row.map((cell) => (
                    <Td key={cell}>{cell}</Td>
                  ))}
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
