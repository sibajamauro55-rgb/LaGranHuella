"use client"

import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CheckCircle2 } from "lucide-react"
import { Suspense } from "react"

function Content() {
  const params = useSearchParams()
  const orderId = params.get("order_id") || params.get("external_reference")

  return (
    <div className="container px-4 py-16 text-center max-w-lg mx-auto">
      <CheckCircle2 className="h-16 w-16 mx-auto text-green-500" />
      <h1 className="mt-6 text-3xl font-bold">¡Pago aprobado!</h1>
      <p className="mt-2 text-muted-foreground">
        Gracias por tu compra en La Gran Huella. Recibirás confirmación por correo cuando el
        pedido se procese.
      </p>
      {orderId && (
        <p className="mt-4 font-mono text-sm bg-muted inline-block px-3 py-1 rounded">
          Pedido: {orderId.slice(0, 8).toUpperCase()}
        </p>
      )}
      <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
        <Button asChild>
          <Link href="/mis-pedidos">Ver mis pedidos</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/shop">Seguir comprando</Link>
        </Button>
      </div>
    </div>
  )
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={<div className="container py-16 text-center">Cargando…</div>}>
      <Content />
    </Suspense>
  )
}
