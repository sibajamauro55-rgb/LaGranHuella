"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Package, Search, Loader2 } from "lucide-react"
import { getCustomerByEmail, getOrders, type Order, type Customer, ApiError } from "@/lib/api"

const statusLabel: Record<string, string> = {
  pending: "Pendiente",
  paid: "Pagado",
  processing: "En proceso",
  shipped: "Enviado",
  delivered: "Entregado",
  cancelled: "Cancelado",
}

const statusVariant: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  pending: "outline",
  paid: "default",
  processing: "default",
  shipped: "secondary",
  delivered: "default",
  cancelled: "destructive",
}

export default function MisPedidosPage() {
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [customer, setCustomer] = useState<Customer | null>(null)
  const [orders, setOrders] = useState<Order[]>([])
  const [searched, setSearched] = useState(false)

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    const q = email.trim().toLowerCase()
    if (!q) return

    setLoading(true)
    setError(null)
    setCustomer(null)
    setOrders([])
    setSearched(true)

    try {
      const found = await getCustomerByEmail(q)
      setCustomer(found)
      const list = await getOrders({ customer_id: found.id })
      setOrders(list)
    } catch (err) {
      if (err instanceof ApiError && err.status === 404) {
        setError("No encontramos pedidos asociados a este correo.")
      } else {
        const msg =
          err instanceof ApiError
            ? err.message
            : err instanceof Error
              ? err.message
              : "Error al consultar pedidos"
        setError(msg)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container px-4 py-8 md:py-12 max-w-3xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Package className="h-8 w-8 text-primary" />
          Mis pedidos
        </h1>
        <p className="text-muted-foreground mt-2">
          Consulta el estado de tus compras con el correo que usaste en el checkout.
        </p>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="text-lg">Buscar por correo</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 space-y-2">
              <Label htmlFor="email" className="sr-only">
                Correo electrónico
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="tu@correo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <Button type="submit" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Buscando…
                </>
              ) : (
                <>
                  <Search className="mr-2 h-4 w-4" />
                  Consultar
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {error && (
        <div className="rounded-md border border-destructive/50 bg-destructive/10 p-4 text-sm text-destructive mb-6">
          {error}
        </div>
      )}

      {searched && !error && customer && (
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Pedidos de <strong>{customer.name}</strong> ({customer.email})
          </p>

          {orders.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center text-muted-foreground">
                Aún no tienes pedidos registrados.
              </CardContent>
            </Card>
          ) : (
            orders.map((o) => (
              <Card key={o.id}>
                <CardContent className="p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-mono text-xs text-muted-foreground">
                        #{o.id.slice(0, 8).toUpperCase()}
                      </p>
                      <p className="text-sm">
                        {new Date(o.created_at).toLocaleString("es-MX", {
                          dateStyle: "medium",
                          timeStyle: "short",
                        })}
                      </p>
                    </div>
                    <Badge variant={statusVariant[o.status] || "outline"}>
                      {statusLabel[o.status] || o.status}
                    </Badge>
                  </div>

                  <ul className="text-sm space-y-1 border-t pt-3">
                    {o.items?.map((item) => (
                      <li key={item.id} className="flex justify-between">
                        <span>
                          {item.quantity}× {item.product_name}
                        </span>
                        <span className="text-muted-foreground">
                          ${Number(item.subtotal).toFixed(2)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex justify-between items-center border-t pt-3 font-medium">
                    <span>
                      Envío: {o.shipping_city}, {o.shipping_state}
                    </span>
                    <span>${Number(o.total).toFixed(2)} MXN</span>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      )}

      <div className="mt-10 text-center">
        <Button asChild variant="outline">
          <Link href="/shop">Volver a la tienda</Link>
        </Button>
      </div>
    </div>
  )
}
