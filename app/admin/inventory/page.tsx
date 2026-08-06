"use client"

import { useEffect, useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useToast } from "@/components/ui/use-toast"
import {
  getInventory,
  getProducts,
  updateInventory,
  type Inventory,
  type Product,
  ApiError,
} from "@/lib/api"
import { Loader2, Save } from "lucide-react"

export default function AdminInventoryPage() {
  const { toast } = useToast()
  const [inventory, setInventory] = useState<Inventory[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [edits, setEdits] = useState<Record<string, { quantity: string; threshold: string }>>({})
  const [savingId, setSavingId] = useState<string | null>(null)

  const load = async () => {
    setLoading(true)
    try {
      const [inv, prods] = await Promise.all([
        getInventory(),
        getProducts({ limit: 100, active_only: false }),
      ])
      setInventory(inv)
      setProducts(prods)
      const initial: Record<string, { quantity: string; threshold: string }> = {}
      inv.forEach((i) => {
        initial[i.product_id] = {
          quantity: String(i.quantity),
          threshold: String(i.low_stock_threshold),
        }
      })
      setEdits(initial)
    } catch {
      toast({ title: "Error", description: "No se pudo cargar inventario", variant: "destructive" })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const nameById = Object.fromEntries(products.map((p) => [p.id, p.name]))

  const save = async (productId: string) => {
    const edit = edits[productId]
    if (!edit) return
    setSavingId(productId)
    try {
      await updateInventory(productId, {
        quantity: Number(edit.quantity),
        low_stock_threshold: Number(edit.threshold),
      })
      toast({ title: "Inventario actualizado" })
      await load()
    } catch (err) {
      const msg = err instanceof ApiError ? err.message : "Error al guardar"
      toast({ title: "Error", description: msg, variant: "destructive" })
    } finally {
      setSavingId(null)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Inventario</h1>
        <p className="text-muted-foreground">{inventory.length} SKUs · edita y guarda por fila</p>
      </div>

      {loading ? (
        <div className="py-16 text-center text-muted-foreground">
          <Loader2 className="h-6 w-6 animate-spin mx-auto mb-2" />
          Cargando…
        </div>
      ) : (
        <div className="rounded-md border bg-background overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-muted-foreground">
                <th className="p-3">Producto</th>
                <th className="p-3">Cantidad</th>
                <th className="p-3">Disponible</th>
                <th className="p-3">Umbral bajo</th>
                <th className="p-3">Estado</th>
                <th className="p-3">Acción</th>
              </tr>
            </thead>
            <tbody>
              {inventory.map((i) => {
                const edit = edits[i.product_id] || {
                  quantity: String(i.quantity),
                  threshold: String(i.low_stock_threshold),
                }
                const qty = Number(edit.quantity)
                const low = qty <= Number(edit.threshold)
                return (
                  <tr key={i.id} className="border-b">
                    <td className="p-3 font-medium max-w-[200px] truncate">
                      {nameById[i.product_id] || i.product_id.slice(0, 8)}
                    </td>
                    <td className="p-3">
                      <Input
                        type="number"
                        min="0"
                        className="w-24 h-8"
                        value={edit.quantity}
                        onChange={(e) =>
                          setEdits((prev) => ({
                            ...prev,
                            [i.product_id]: { ...edit, quantity: e.target.value },
                          }))
                        }
                      />
                    </td>
                    <td className="p-3">{i.available}</td>
                    <td className="p-3">
                      <Input
                        type="number"
                        min="0"
                        className="w-20 h-8"
                        value={edit.threshold}
                        onChange={(e) =>
                          setEdits((prev) => ({
                            ...prev,
                            [i.product_id]: { ...edit, threshold: e.target.value },
                          }))
                        }
                      />
                    </td>
                    <td className="p-3">
                      <Badge variant={low ? "destructive" : "secondary"}>
                        {low ? "Stock bajo" : "OK"}
                      </Badge>
                    </td>
                    <td className="p-3">
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={savingId === i.product_id}
                        onClick={() => save(i.product_id)}
                      >
                        {savingId === i.product_id ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <>
                            <Save className="h-3.5 w-3.5 mr-1" />
                            Guardar
                          </>
                        )}
                      </Button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
