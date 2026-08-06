"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import ProductCard from "@/components/product-card"
import { Button } from "@/components/ui/button"
import { getStoreProducts, type StoreProduct } from "@/lib/api"
import { Heart } from "lucide-react"

export default function WishlistPage() {
  const [items, setItems] = useState<StoreProduct[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const raw = localStorage.getItem("wishlist")
    const ids: string[] = raw ? JSON.parse(raw) : []
    if (ids.length === 0) {
      setLoading(false)
      return
    }
    getStoreProducts({ limit: 100 })
      .then((all) => setItems(all.filter((p) => ids.includes(p.id))))
      .catch(() => setItems([]))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return <div className="container px-4 py-16 text-center text-muted-foreground">Cargando…</div>
  }

  if (items.length === 0) {
    return (
      <div className="container px-4 py-16 text-center">
        <Heart className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
        <h1 className="text-3xl font-bold">Lista de deseos vacía</h1>
        <p className="mt-2 text-muted-foreground">Guarda productos desde la tienda para verlos aquí.</p>
        <Button asChild className="mt-8"><Link href="/shop">Explorar tienda</Link></Button>
      </div>
    )
  }

  return (
    <div className="container px-4 py-8 md:py-12">
      <h1 className="text-3xl font-bold mb-8">Lista de deseos</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {items.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  )
}
