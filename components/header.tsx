"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  ShoppingCart,
  Search,
  Menu,
  X,
  User,
  Heart,
  PawPrint,
  Cat,
  Dog,
  Package,
} from "lucide-react"
import { useCart } from "@/components/cart-provider"
import { cn } from "@/lib/utils"

export default function Header() {
  const router = useRouter()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [query, setQuery] = useState("")
  const { totalItems } = useCart()

  const handleSearch = (e: FormEvent) => {
    e.preventDefault()
    const q = query.trim()
    setIsSearchOpen(false)
    setIsMenuOpen(false)
    if (q) {
      router.push(`/shop?q=${encodeURIComponent(q)}`)
    } else {
      router.push("/shop")
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              <span className="sr-only">Menú</span>
            </Button>
          </div>

          <Link href="/" className="flex items-center space-x-2">
            <PawPrint className="h-6 w-6 text-primary" />
            <span className="hidden font-bold sm:inline-block text-xl">
              La Gran Huella
            </span>
          </Link>
        </div>

        <nav className="hidden md:flex items-center space-x-4 lg:space-x-6">
          <Link
            href="/"
            className="text-sm font-medium transition-colors hover:text-primary"
          >
            Inicio
          </Link>
          <Link
            href="/shop"
            className="text-sm font-medium transition-colors hover:text-primary"
          >
            Tienda
          </Link>
          <Link
            href="/shop?pet=cat"
            className="text-sm font-medium transition-colors hover:text-primary flex items-center"
          >
            <Cat className="mr-1 h-4 w-4" /> Gatos
          </Link>
          <Link
            href="/shop?pet=dog"
            className="text-sm font-medium transition-colors hover:text-primary flex items-center"
          >
            <Dog className="mr-1 h-4 w-4" /> Perros
          </Link>
          <Link
            href="/nosotros"
            className="text-sm font-medium transition-colors hover:text-primary"
          >
            Nosotros
          </Link>
          <Link
            href="/mis-pedidos"
            className="text-sm font-medium transition-colors hover:text-primary flex items-center"
          >
            <Package className="mr-1 h-4 w-4" /> Mis pedidos
          </Link>
        </nav>

        {/* Desktop inline search */}
        <div
          className={cn(
            "hidden sm:block transition-all duration-200 ease-in-out",
            isSearchOpen ? "flex-1 mx-4 min-w-0" : "w-0 overflow-hidden",
          )}
        >
          {isSearchOpen && (
            <form onSubmit={handleSearch} className="relative w-full max-w-md mx-auto">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Buscar productos..."
                className="w-full pl-8 pr-10 rounded-full"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoFocus
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-0 top-0"
                onClick={() => setIsSearchOpen(false)}
              >
                <X className="h-4 w-4" />
                <span className="sr-only">Cerrar búsqueda</span>
              </Button>
            </form>
          )}
        </div>

        <div className="flex items-center space-x-1 sm:space-x-2">
          {!isSearchOpen && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsSearchOpen(true)}
            >
              <Search className="h-5 w-5" />
              <span className="sr-only">Buscar</span>
            </Button>
          )}

          <Link href="/wishlist">
            <Button variant="ghost" size="icon">
              <Heart className="h-5 w-5" />
              <span className="sr-only">Favoritos</span>
            </Button>
          </Link>

          <Link href="/mis-pedidos" className="hidden sm:inline-flex">
            <Button variant="ghost" size="icon">
              <Package className="h-5 w-5" />
              <span className="sr-only">Mis pedidos</span>
            </Button>
          </Link>

          <Link href="/cart">
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground font-medium">
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
              <span className="sr-only">Carrito</span>
            </Button>
          </Link>

          <Link href="/admin" className="hidden md:inline-flex">
            <Button variant="outline" size="sm">
              Admin
            </Button>
          </Link>
        </div>
      </div>

      {/* Mobile search panel — full width below header */}
      {isSearchOpen && (
        <div className="sm:hidden border-t bg-background px-4 py-3">
          <form onSubmit={handleSearch} className="relative w-full">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Buscar productos..."
              className="w-full pl-8 pr-10 rounded-full"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="absolute right-0 top-0"
              onClick={() => setIsSearchOpen(false)}
            >
              <X className="h-4 w-4" />
            </Button>
          </form>
        </div>
      )}

            {isMenuOpen && (
        <div className="fixed inset-0 top-16 z-50 bg-background md:hidden overflow-y-auto">
          <nav className="container grid gap-4 p-6">
            {[
              ["/", "Inicio"],
              ["/shop", "Tienda"],
              ["/shop?pet=cat", "Gatos"],
              ["/shop?pet=dog", "Perros"],
              ["/nosotros", "Nosotros"],
              ["/mis-pedidos", "Mis pedidos"],
              ["/wishlist", "Favoritos"],
              ["/cart", "Carrito"],
              ["/admin", "Admin"],
            ].map(([href, label]) => (
              <Link
                key={href}
                href={href}
                className="flex items-center gap-2 text-lg font-semibold"
                onClick={() => setIsMenuOpen(false)}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
