"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import {
  Package,
  ShoppingCart,
  Users,
  Warehouse,
  LayoutDashboard,
  Upload,
  Lock,
  LogOut,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { getAdminKey, setAdminKey } from "@/lib/api"

const nav = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/products", label: "Productos", icon: Package },
  { href: "/admin/orders", label: "Pedidos", icon: ShoppingCart },
  { href: "/admin/customers", label: "Clientes", icon: Users },
  { href: "/admin/inventory", label: "Inventario", icon: Warehouse },
  { href: "/admin/import", label: "Importar CSV", icon: Upload },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false)
  const [authenticated, setAuthenticated] = useState(false)
  const [keyInput, setKeyInput] = useState("")
  const [error, setError] = useState("")

  useEffect(() => {
    const existing = getAdminKey()
    // If no key configured on backend (dev), still allow entry after any non-empty
    // local key OR empty — we just need the UI. Backend enforces.
    // Require a key to be stored so mutations work in production.
    if (existing) {
      setAuthenticated(true)
    }
    setReady(true)
  }, [])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    const k = keyInput.trim()
    if (!k) {
      setError("Ingresa la clave de administrador")
      return
    }
    setAdminKey(k)
    setAuthenticated(true)
    setError("")
  }

  const handleLogout = () => {
    setAdminKey("")
    setAuthenticated(false)
    setKeyInput("")
  }

  if (!ready) {
    return (
      <div className="min-h-screen flex items-center justify-center text-muted-foreground">
        Cargando…
      </div>
    )
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/30 px-4">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-sm space-y-4 rounded-lg border bg-background p-6 shadow-sm"
        >
          <div className="flex items-center gap-2">
            <Lock className="h-5 w-5 text-primary" />
            <h1 className="text-lg font-semibold">Admin · La Gran Huella</h1>
          </div>
          <p className="text-sm text-muted-foreground">
            Ingresa la clave de administrador configurada en el backend (
            <code className="text-xs">ADMIN_API_KEY</code>).
          </p>
          <div className="space-y-2">
            <Label htmlFor="adminKey">Clave admin</Label>
            <Input
              id="adminKey"
              type="password"
              autoComplete="current-password"
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              placeholder="X-Admin-Key"
            />
          </div>
          {error && <p className="text-sm text-destructive">{error}</p>}
          <Button type="submit" className="w-full">
            Entrar
          </Button>
          <p className="text-xs text-muted-foreground text-center">
            <Link href="/" className="hover:underline">
              Volver a la tienda
            </Link>
          </p>
        </form>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="border-b bg-background">
        <div className="container px-4 flex h-14 items-center justify-between gap-4">
          <div className="flex items-center gap-6 min-w-0">
            <Link href="/admin" className="font-bold text-primary whitespace-nowrap">
              La Gran Huella · Admin
            </Link>
            <nav className="hidden lg:flex gap-3 text-sm overflow-x-auto">
              {nav.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  className="text-muted-foreground hover:text-foreground flex items-center gap-1 whitespace-nowrap"
                >
                  <n.icon className="h-4 w-4" />
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="text-sm text-muted-foreground hover:text-foreground whitespace-nowrap"
            >
              Ver tienda
            </Link>
            <Button variant="ghost" size="sm" onClick={handleLogout} title="Cerrar sesión">
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
      <div className="lg:hidden border-b bg-background overflow-x-auto">
        <nav className="container px-4 flex gap-3 py-2 text-sm">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="text-muted-foreground hover:text-foreground flex items-center gap-1 whitespace-nowrap"
            >
              <n.icon className="h-3.5 w-3.5" />
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="container px-4 py-8">{children}</div>
    </div>
  )
}
