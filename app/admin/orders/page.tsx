import { getOrders } from "@/lib/api"
import { Badge } from "@/components/ui/badge"
import { AdminOrderActions } from "./order-actions"

export const dynamic = "force-dynamic"

const statusColor: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  pending: "outline",
  paid: "default",
  processing: "default",
  shipped: "secondary",
  delivered: "default",
  cancelled: "destructive",
}

export default async function AdminOrdersPage() {
  const orders = await getOrders().catch(() => [])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Pedidos</h1>
        <p className="text-muted-foreground">{orders.length} pedidos</p>
      </div>
      <div className="rounded-md border bg-background overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b text-left text-muted-foreground">
              <th className="p-3">ID</th>
              <th className="p-3">Estado</th>
              <th className="p-3">Total</th>
              <th className="p-3">Ítems</th>
              <th className="p-3">Envío</th>
              <th className="p-3">Fecha</th>
              <th className="p-3">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} className="border-b align-top">
                <td className="p-3 font-mono text-xs">{o.id.slice(0, 8)}…</td>
                <td className="p-3"><Badge variant={statusColor[o.status] || "outline"}>{o.status}</Badge></td>
                <td className="p-3">${Number(o.total).toFixed(2)}</td>
                <td className="p-3">
                  <ul className="text-xs space-y-1">
                    {o.items?.map((i) => (
                      <li key={i.id}>{i.quantity}× {i.product_name}</li>
                    ))}
                  </ul>
                </td>
                <td className="p-3 text-xs">
                  {o.shipping_city}, {o.shipping_state}
                </td>
                <td className="p-3 text-xs">{new Date(o.created_at).toLocaleString("es-MX")}</td>
                <td className="p-3"><AdminOrderActions orderId={o.id} status={o.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
