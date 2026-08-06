"use client"

import Link from "next/link"
import Image from "next/image"
import { useCart } from "@/components/cart-provider"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Trash2, ShoppingBag, ArrowRight } from "lucide-react"
import ProductQuantity from "@/components/product-quantity"

const FREE_SHIPPING_THRESHOLD = 500
const SHIPPING_COST = 99

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, clearCart, subtotal } = useCart()

  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : SHIPPING_COST
  const total = subtotal + shipping

  if (cartItems.length === 0) {
    return (
      <div className="container px-4 py-16 text-center">
        <ShoppingBag className="h-16 w-16 mx-auto text-muted-foreground" />
        <h1 className="mt-6 text-3xl font-bold">Tu carrito está vacío</h1>
        <p className="mt-2 text-muted-foreground">
          Aún no has agregado productos. Explora la tienda y encuentra lo ideal para tu mascota.
        </p>
        <Button asChild className="mt-8">
          <Link href="/shop">Ir a la tienda</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="container px-4 py-8 md:py-12">
      <h1 className="text-3xl font-bold mb-8">Carrito de compras</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="rounded-lg border">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">
                  Productos ({cartItems.reduce((t, i) => t + i.quantity, 0)})
                </h2>
                <Button variant="ghost" size="sm" onClick={clearCart}>
                  <Trash2 className="h-4 w-4 mr-2" />
                  Vaciar carrito
                </Button>
              </div>

              <Separator className="my-4" />

              <div className="space-y-6">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-shrink-0">
                      <Image
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        width={100}
                        height={100}
                        className="rounded-md object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:justify-between">
                        <div>
                          <Link
                            href={`/product/${item.id}`}
                            className="font-medium hover:text-primary"
                          >
                            {item.name}
                          </Link>
                          <p className="text-sm text-muted-foreground mt-1">
                            ${item.price.toFixed(2)} MXN
                          </p>
                        </div>
                        <div className="mt-2 sm:mt-0 flex items-center">
                          <ProductQuantity
                            initialQuantity={item.quantity}
                            maxQuantity={99}
                            onQuantityChange={(qty) => updateQuantity(item.id, qty)}
                          />
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeFromCart(item.id)}
                            className="ml-2 text-muted-foreground hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                            <span className="sr-only">Eliminar</span>
                          </Button>
                        </div>
                      </div>
                      <div className="mt-2 sm:text-right font-medium">
                        ${(item.price * item.quantity).toFixed(2)} MXN
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div>
          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4">Resumen del pedido</h2>

            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>${subtotal.toFixed(2)} MXN</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Envío</span>
                <span>{shipping === 0 ? "Gratis" : `$${shipping.toFixed(2)} MXN`}</span>
              </div>

              <Separator />

              <div className="flex justify-between font-medium text-base">
                <span>Total</span>
                <span>${total.toFixed(2)} MXN</span>
              </div>

              {subtotal > 0 && subtotal < FREE_SHIPPING_THRESHOLD && (
                <p className="text-sm text-muted-foreground">
                  Agrega ${(FREE_SHIPPING_THRESHOLD - subtotal).toFixed(2)} MXN más para envío
                  gratis.
                </p>
              )}

              <Button asChild className="w-full mt-4">
                <Link href="/checkout">
                  Ir al checkout
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>

              <p className="text-center text-xs text-muted-foreground mt-4">
                Pago seguro · Envío a todo México
              </p>
            </div>
          </Card>

          <div className="mt-6">
            <Button asChild variant="outline" className="w-full">
              <Link href="/shop">Seguir comprando</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
