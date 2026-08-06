"use client"

import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Clock } from "lucide-react"
import { Suspense } from "react"

function Content() {
  const params = useSearchParams()
  const orderId = params.get("order_id")

  return (
    <div className="container px-4 py-16 text-center max-w-lg mx-auto">
      <Clock className="h-16 w-16 mx-auto text-amber-500" />
      <h1 className="mt-6 text-3xl font-bold">Pago en proceso</h1>
      <p className="mt-2 text-muted-foreground">
        Estamos esperando la confirmación de Mercado Pago (por ejemplo, pago en OXXO). Te
        avisaremos cuando se acredite.
      </p>
      {orderId && (
        <p className="mt-4 font-mono text-sm bg-muted inline-block px-3 py-1 rounded">
          Pedido: {orderId.slice(0, 8).toUpperCase()}
        </p>
      )}
      <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
        <Button asChild>
          <Link href="/mis-pedidos">Consultar estado</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/">Inicio</Link>
        </Button>
      </div>
    </div>
  )
}

export default function CheckoutPendingPage() {
  return (
    <Suspense fallback={<div className="container py-16 text-center">Cargando…</div>}>
      <Content />
    </Suspense>
  )
}
