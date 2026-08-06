"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Heart } from "lucide-react"
import { cn } from "@/lib/utils"
import { useToast } from "@/components/ui/use-toast"

interface WishlistButtonProps {
  productId: string
  className?: string
  variant?: "default" | "outline" | "ghost"
  size?: "default" | "sm" | "lg" | "icon"
}

export default function WishlistButton({
  productId,
  className,
  variant = "ghost",
  size = "icon",
}: WishlistButtonProps) {
  const [isInWishlist, setIsInWishlist] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    try {
      const saved = localStorage.getItem("wishlist")
      if (saved) {
        const ids = JSON.parse(saved) as string[]
        setIsInWishlist(ids.includes(productId))
      }
    } catch {
      /* ignore */
    }
  }, [productId])

  const toggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    let ids: string[] = []
    try {
      const saved = localStorage.getItem("wishlist")
      if (saved) ids = JSON.parse(saved) as string[]
    } catch {
      /* ignore */
    }

    if (isInWishlist) {
      ids = ids.filter((id) => id !== productId)
      toast({
        title: "Eliminado de favoritos",
        description: "El producto se quitó de tu lista de deseos.",
      })
    } else {
      ids.push(productId)
      toast({
        title: "Agregado a favoritos",
        description: "El producto se guardó en tu lista de deseos.",
      })
    }

    localStorage.setItem("wishlist", JSON.stringify(ids))
    setIsInWishlist(!isInWishlist)
  }

  return (
    <Button
      variant={variant}
      size={size}
      className={cn(className, "gap-0")}
      onClick={toggleWishlist}
      aria-label={isInWishlist ? "Quitar de favoritos" : "Agregar a favoritos"}
    >
      <Heart
        className={cn("h-5 w-5", isInWishlist && "fill-primary text-primary")}
      />
    </Button>
  )
}
