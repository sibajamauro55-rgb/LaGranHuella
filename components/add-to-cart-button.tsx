"use client"

import { Button } from "@/components/ui/button"
import { ShoppingCart } from "lucide-react"
import { useCart } from "@/components/cart-provider"
import type { Product } from "@/lib/types"
import { cn } from "@/lib/utils"

interface AddToCartButtonProps {
  product: Product
  quantity?: number
  className?: string
}

export default function AddToCartButton({
  product,
  quantity = 1,
  className,
}: AddToCartButtonProps) {
  const { addToCart } = useCart()
  const outOfStock = !product.stock || product.stock <= 0

  const handleAddToCart = () => {
    if (outOfStock) return
    addToCart(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
      },
      quantity,
    )
  }

  return (
    <Button
      onClick={handleAddToCart}
      className={cn("bg-primary hover:bg-primary/90", className)}
      disabled={outOfStock}
    >
      <ShoppingCart className="mr-2 h-4 w-4" />
      {outOfStock ? "Agotado" : "Agregar al carrito"}
    </Button>
  )
}
