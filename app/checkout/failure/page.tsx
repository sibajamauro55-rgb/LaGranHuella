"use client"

import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { XCircle } from "lucide-react"
import { Suspense } from "react"

function Content() {
  const params = useSearchParams()
  const orderId = params.get("order_id")

  return (
    <div className="container px-4 py-16 text-center max-w-lg mx-auto">
      <XCircle className="h-16 w-16 mx-auto text-destructive" />
      <h1 className="mt-6 text-3xl font-bold">Pago no completado</h1>
      <p className="mt-2 text-muted-foreground">
        El pago no se procesó. Tu pedido permanece en estado pendiente y el stock está
        reservado. Puedes reintentar desde Mis pedidos o contactarnos.
      </p>
      {orderId && (
        <p className="mt-4 font-mono text-sm bg-muted inline-block px-3 py-1 rounded">
          Pedido: {orderId.slice(0, 8).toUpperCase()}
        </p>
      )}
      <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
        <Button asChild>
          <Link href="/mis-pedidos">Mis pedidos</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/shop">Volver a la tienda</Link>
        </Button>
      </div>
    </div>
  )
}

export default function CheckoutFailurePage() {
  return (
    <Suspense fallback={<div className="container py-16 text-center">Cargando…</div>}>
      <Content />
    </Suspense>
  )
}
