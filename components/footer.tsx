"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Facebook, Instagram, Twitter, Youtube, PawPrint } from "lucide-react"

export default function Footer() {
  const [year, setYear] = useState<number>()

  useEffect(() => {
    setYear(new Date().getFullYear())
  }, [])

  return (
    <footer className="bg-muted">
      <div className="container px-4 py-12 mx-auto">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">

          <div>
            <div className="flex items-center space-x-2">
              <PawPrint className="h-6 w-6 text-primary" />
              <span className="font-bold text-xl">La Gran Huella</span>
            </div>

            <p className="mt-4 text-sm text-muted-foreground">
              Productos seleccionados para consentir a tus mascotas.
              Calidad, confianza y amor por quienes forman parte de tu familia.
            </p>

            <div className="flex mt-6 space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-primary">
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </Link>

              <Link href="#" className="text-muted-foreground hover:text-primary">
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </Link>

              <Link href="#" className="text-muted-foreground hover:text-primary">
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </Link>

              <Link href="#" className="text-muted-foreground hover:text-primary">
                <Youtube className="h-5 w-5" />
                <span className="sr-only">YouTube</span>
              </Link>
            </div>
          </div>


          <div>
            <h3 className="text-sm font-semibold">Comprar</h3>

            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/shop?category=toys" className="text-sm text-muted-foreground hover:text-primary">
                  Juguetes
                </Link>
              </li>

              <li>
                <Link href="/shop?category=food" className="text-sm text-muted-foreground hover:text-primary">
                  Alimentos
                </Link>
              </li>

              <li>
                <Link href="/shop?category=supplements" className="text-sm text-muted-foreground hover:text-primary">
                  Suplementos
                </Link>
              </li>

              <li>
                <Link href="/shop?category=cat" className="text-sm text-muted-foreground hover:text-primary">
                  Productos para gatos
                </Link>
              </li>

              <li>
                <Link href="/shop?category=dog" className="text-sm text-muted-foreground hover:text-primary">
                  Productos para perros
                </Link>
              </li>
            </ul>
          </div>


          <div>
            <h3 className="text-sm font-semibold">Empresa</h3>

            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/nosotros" className="text-sm text-muted-foreground hover:text-primary">
                  Nosotros
                </Link>
              </li>

              <li>
                <Link href="/contacto" className="text-sm text-muted-foreground hover:text-primary">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>


          <div>
            <h3 className="text-sm font-semibold">Atención al cliente</h3>

            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/privacidad" className="text-sm text-muted-foreground hover:text-primary">
                  Política de privacidad
                </Link>
              </li>

              <li>
                <Link href="/terms" className="text-sm text-muted-foreground hover:text-primary">
                  Términos y condiciones
                </Link>
              </li>

              <li>
                <Link href="/sign-in" className="text-sm text-muted-foreground hover:text-primary">
                  Iniciar sesión
                </Link>
              </li>

              <li>
                <Link href="/wishlist" className="text-sm text-muted-foreground hover:text-primary">
                  Lista de deseos
                </Link>
              </li>
            </ul>
          </div>

        </div>


        <div className="pt-8 mt-8 border-t">
          <p className="text-xs text-muted-foreground">
            &copy; {year ?? "—"} La Gran Huella. Todos los derechos reservados.
          </p>
        </div>

      </div>
    </footer>
  )
}