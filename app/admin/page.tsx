import { getProducts, getOrders, getCustomers, getInventory } from "@/lib/api"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Package, ShoppingCart, Users, AlertTriangle } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export const dynamic = "force-dynamic"

export default async function AdminDashboard() {
  const [products, orders, customers, inventory] = await Promise.all([
    getProducts({ limit: 100, active_only: false }).catch(() => []),
    getOrders().catch(() => []),
    getCustomers().catch(() => []),
    getInventory({ low_stock_only: true }).catch(() => []),
  ])

  const revenue = orders
    .filter((o) => o.status !== "cancelled")
    .reduce((s, o) => s + Number(o.total), 0)
  const pending = orders.filter((o) => o.status === "pending").length
  const activeProducts = products.filter((p) => p.is_active).length

  const kpis = [
    { title: "Ingresos (no cancelados)", value: `$${revenue.toFixed(2)}`, icon: ShoppingCart, href: "/admin/orders" },
    { title: "Pedidos pendientes", value: String(pending), icon: ShoppingCart, href: "/admin/orders" },
    { title: "Productos activos", value: `${activeProducts} / ${products.length}`, icon: Package, href: "/admin/products" },
    { title: "Clientes", value: String(customers.length), icon: Users, href: "/admin/customers" },
  ]

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Resumen operativo de La Gran Huella</p>
        </div>
        <Button asChild><Link href="/admin/products">Gestionar productos</Link></Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k) => (
          <Link key={k.title} href={k.href}>
            <Card className="hover:border-primary transition-colors">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{k.title}</CardTitle>
                <k.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{k.value}</div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-amber-500" />
            Alertas de inventario bajo
          </CardTitle>
        </CardHeader>
        <CardContent>
          {inventory.length === 0 ? (
            <p className="text-sm text-muted-foreground">Sin alertas de stock bajo.</p>
          ) : (
            <ul className="space-y-2 text-sm">
              {inventory.slice(0, 10).map((i) => (
                <li key={i.id} className="flex justify-between border-b pb-2">
                  <span className="font-mono text-xs">{i.product_id.slice(0, 8)}…</span>
                  <span>
                    Stock: <strong>{i.quantity}</strong> (umbral {i.low_stock_threshold})
                  </span>
                </li>
              ))}
            </ul>
          )}
          <Button asChild variant="link" className="px-0 mt-2">
            <Link href="/admin/inventory">Ver inventario completo</Link>
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Últimos pedidos</CardTitle></CardHeader>
        <CardContent>
          {orders.length === 0 ? (
            <p className="text-sm text-muted-foreground">Aún no hay pedidos.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-muted-foreground border-b">
                    <th className="py-2">ID</th>
                    <th>Estado</th>
                    <th>Total</th>
                    <th>Fecha</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.slice(0, 8).map((o) => (
                    <tr key={o.id} className="border-b">
                      <td className="py-2 font-mono text-xs">{o.id.slice(0, 8)}</td>
                      <td><span className="capitalize">{o.status}</span></td>
                      <td>${Number(o.total).toFixed(2)}</td>
                      <td>{new Date(o.created_at).toLocaleString("es-MX")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
