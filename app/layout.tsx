import type { ReactNode } from "react"
import { Inter } from "next/font/google"
import "./globals.css"

import Header from "@/components/header"
import Footer from "@/components/footer"
import { Toaster } from "@/components/ui/toaster"
import { CartProvider } from "@/components/cart-provider"

const inter = Inter({
  subsets: ["latin"],
})

export const metadata = {
  title: "La Gran Huella | Accesorios para mascotas",
  description:
    "Accesorios premium para perros y gatos. Productos inteligentes, cómodos y seguros para tus mascotas.",
}

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="es">
      <body className={inter.className} suppressHydrationWarning>
        <CartProvider>
          <div className="flex min-h-screen flex-col overflow-x-hidden">
            <Header />

            <main className="flex-1">
              {children}
            </main>

            <Footer />
          </div>

          <Toaster />
        </CartProvider>
      </body>
    </html>
  )
}