"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useCart } from "@/components/cart-provider"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { ShieldCheck, Truck, ArrowLeft, CheckCircle2, Loader2 } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"
import {
  getOrCreateCustomer,
  createOrder,
  createPaymentPreference,
  ApiError,
} from "@/lib/api"

const FREE_SHIPPING_THRESHOLD = 500
const SHIPPING_COST = 99

export default function CheckoutPage() {
  const { cartItems, clearCart, subtotal } = useCart()
  const { toast } = useToast()
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [orderId, setOrderId] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [payWithMP, setPayWithMP] = useState(true)

  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : SHIPPING_COST
  const total = subtotal + shipping

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (submitting || cartItems.length === 0) return
    setSubmitting(true)
    const fd = new FormData(e.currentTarget)
    const firstName = String(fd.get("firstName") || "").trim()
    const lastName = String(fd.get("lastName") || "").trim()
    const email = String(fd.get("email") || "").trim().toLowerCase()
    const phone = String(fd.get("phone") || "").trim()
    const street = String(fd.get("address") || "").trim()
    const city = String(fd.get("city") || "").trim()
    const state = String(fd.get("state") || "").trim()
    const zipCode = String(fd.get("zipCode") || "").trim()
    const country = String(fd.get("country") || "México").trim()
    const notes = String(fd.get("notes") || "").trim()

    try {
      const customer = await getOrCreateCustomer({
        email,
        name: `${firstName} ${lastName}`.trim(),
        phone: phone || undefined,
        addresses: [{ street, city, state, zip_code: zipCode, country, is_default: true }],
      })

      const order = await createOrder({
        customer_id: customer.id,
        items: cartItems.map((item) => ({ product_id: item.id, quantity: item.quantity })),
        shipping_address: { street, city, state, zip_code: zipCode, country },
        notes: notes || undefined,
      })

      clearCart()
      setOrderId(order.id)

      if (payWithMP) {
        try {
          const pref = await createPaymentPreference(order.id)
          const url = pref.sandbox_init_point || pref.init_point
          if (url) {
            toast({
              title: "Redirigiendo a Mercado Pago…",
              description: "Completa el pago de forma segura.",
            })
            window.location.href = url
            return
          }
        } catch (mpErr) {
          // MP not configured — fall back to pending confirmation
          console.warn("MP preference failed, order stays pending", mpErr)
          toast({
            title: "Pedido creado (pago pendiente)",
            description:
              "Mercado Pago no está configurado aún. Tu pedido quedó registrado y el stock se descontó.",
          })
        }
      }

      setOrderPlaced(true)
      toast({
        title: "Pedido creado",
        description: `Pedido #${order.id.slice(0, 8)} registrado. Stock actualizado.`,
      })
    } catch (err) {
      const message =
        err instanceof ApiError
          ? err.message
          : err instanceof Error
            ? err.message
            : "Error al crear el pedido"
      toast({
        title: "No se pudo procesar el pedido",
        description: message,
        variant: "destructive",
      })
    } finally {
      setSubmitting(false)
    }
  }

  if (orderPlaced) {
    return (
      <div className="container px-4 py-16 text-center">
        <CheckCircle2 className="h-16 w-16 mx-auto text-green-500" />
        <h1 className="mt-6 text-3xl font-bold">¡Pedido confirmado!</h1>
        <p className="mt-2 text-muted-foreground max-w-md mx-auto">
          Gracias por tu compra. El inventario se actualizó automáticamente.
          {orderId && (
            <>
              <br />
              <span className="font-mono text-sm">ID: {orderId}</span>
            </>
          )}
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild>
            <Link href="/shop">Seguir comprando</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/mis-pedidos">Ver mis pedidos</Link>
          </Button>
        </div>
      </div>
    )
  }

  if (cartItems.length === 0) {
    return (
      <div className="container px-4 py-16 text-center">
        <h1 className="text-3xl font-bold">Tu carrito está vacío</h1>
        <Button asChild className="mt-8">
          <Link href="/shop">Ir a la tienda</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="container px-4 py-8 md:py-12">
      <Link
        href="/cart"
        className="flex items-center text-sm text-primary hover:underline mb-8"
      >
        <ArrowLeft className="mr-1 h-4 w-4" /> Volver al carrito
      </Link>
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Datos de envío</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">Nombre</Label>
                  <Input id="firstName" name="firstName" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Apellidos</Label>
                  <Input id="lastName" name="lastName" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Correo</Label>
                <Input id="email" name="email" type="email" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Teléfono</Label>
                <Input id="phone" name="phone" type="tel" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Calle y número</Label>
                <Input id="address" name="address" required />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="city">Ciudad</Label>
                  <Input id="city" name="city" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="state">Estado</Label>
                  <Input id="state" name="state" required />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="zipCode">C.P.</Label>
                  <Input id="zipCode" name="zipCode" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="country">País</Label>
                  <Input id="country" name="country" defaultValue="México" required />
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="notes">Notas (opcional)</Label>
              <Textarea id="notes" name="notes" placeholder="Referencias de entrega" />
            </div>

            <div className="rounded-md border p-4 space-y-3">
              <h3 className="font-medium">Método de pago</h3>
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="radio"
                  name="payment"
                  checked={payWithMP}
                  onChange={() => setPayWithMP(true)}
                />
                Mercado Pago (tarjeta, OXXO, transferencia)
              </label>
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="radio"
                  name="payment"
                  checked={!payWithMP}
                  onChange={() => setPayWithMP(false)}
                />
                Confirmar sin pago (pedido pendiente)
              </label>
              <p className="text-xs text-muted-foreground">
                Si Mercado Pago no está configurado en el backend, el pedido queda en estado
                pending y el stock se descuenta igual.
              </p>
            </div>

            <div className="flex items-center space-x-2">
              <input type="checkbox" id="terms" className="rounded" required />
              <Label htmlFor="terms" className="text-sm">
                Acepto los{" "}
                <Link href="/terms" className="text-primary hover:underline">
                  términos
                </Link>{" "}
                y la{" "}
                <Link href="/privacy" className="text-primary hover:underline">
                  privacidad
                </Link>
              </Label>
            </div>
            <Button type="submit" className="w-full" disabled={submitting}>
              {submitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Procesando…
                </>
              ) : payWithMP ? (
                `Pagar con Mercado Pago · $${total.toFixed(2)} MXN`
              ) : (
                `Confirmar pedido · $${total.toFixed(2)} MXN`
              )}
            </Button>
          </form>
        </div>
        <Card className="p-6 h-fit">
          <h2 className="text-lg font-semibold mb-4">Resumen</h2>
          <div className="space-y-4 max-h-80 overflow-y-auto">
            {cartItems.map((item) => (
              <div key={item.id} className="flex gap-4">
                <Image
                  src={item.image || "/placeholder.svg"}
                  alt={item.name}
                  width={60}
                  height={60}
                  className="rounded-md object-cover"
                />
                <div className="flex-1">
                  <h3 className="text-sm font-medium">{item.name}</h3>
                  <p className="text-xs text-muted-foreground">Cant: {item.quantity}</p>
                  <p className="text-sm font-medium">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <Separator className="my-4" />
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Envío</span>
              <span>{shipping === 0 ? "Gratis" : `$${shipping.toFixed(2)}`}</span>
            </div>
            <Separator />
            <div className="flex justify-between font-medium text-base">
              <span>Total</span>
              <span>${total.toFixed(2)} MXN</span>
            </div>
          </div>
          <div className="space-y-2 pt-4 text-sm">
            <div className="flex items-center">
              <ShieldCheck className="h-4 w-4 text-primary mr-2" />
              Checkout seguro
            </div>
            <div className="flex items-center">
              <Truck className="h-4 w-4 text-primary mr-2" />
              Envío gratis +${FREE_SHIPPING_THRESHOLD}
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
