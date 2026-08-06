"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { updateOrderStatus } from "@/lib/api"
import { useToast } from "@/components/ui/use-toast"

const NEXT: Record<string, string[]> = {
  pending: ["paid", "cancelled"],
  paid: ["processing", "cancelled"],
  processing: ["shipped", "cancelled"],
  shipped: ["delivered"],
}

export function AdminOrderActions({ orderId, status }: { orderId: string; status: string }) {
  const router = useRouter()
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const options = NEXT[status] || []

  if (options.length === 0) return <span className="text-xs text-muted-foreground">—</span>

  const run = async (next: string) => {
    setLoading(true)
    try {
      await updateOrderStatus(orderId, next)
      toast({ title: "Estado actualizado", description: next })
      router.refresh()
    } catch (e) {
      toast({ title: "Error", description: e instanceof Error ? e.message : "Falló", variant: "destructive" })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col gap-1">
      {options.map((s) => (
        <Button key={s} size="sm" variant={s === "cancelled" ? "destructive" : "outline"} disabled={loading} onClick={() => run(s)}>
          → {s}
        </Button>
      ))}
    </div>
  )
}
