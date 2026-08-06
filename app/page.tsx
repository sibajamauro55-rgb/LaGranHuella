import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Truck, RotateCcw, ShieldCheck, HeadphonesIcon, Cat, Dog } from "lucide-react"
import ProductCard from "@/components/product-card"
import { getStoreProducts } from "@/lib/api"
import HeroSlider from "@/components/hero-slider"

export default async function Home() {
  const allProducts = await getStoreProducts({ limit: 50 }).catch(() => [])

  const featuredProducts = allProducts.slice(0, 8)
  const catProducts = allProducts
    .filter((p) => p.pet === "cat" || p.pet === "both")
    .slice(0, 4)
  const dogProducts = allProducts
    .filter((p) => p.pet === "dog" || p.pet === "both")
    .slice(0, 4)

  return (
    <div className="flex flex-col min-h-screen">
      <HeroSlider
        slides={[
          {
            image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?q=80&w=1920&auto=format&fit=crop",
            title: "Lo que tu mascota necesita, cuando lo necesita",
            description: "Productos premium para perros y gatos con entrega rápida.",
            buttonText: "Ver Tienda",
            buttonLink: "/shop",
          },
          {
            image: "https://images.unsplash.com/photo-1591946614720-90a587da4a36?q=80&w=1920&auto=format&fit=crop",
            title: "Alimentación y Accesorios de Calidad",
            description: "Opciones nutritivas y accesorios para la felicidad de tus peludos.",
            buttonText: "Explorar Alimentos",
            buttonLink: "/shop?category=alimentacion",
          },
          {
            image: "https://images.unsplash.com/photo-1560743641-3914f2c45636?q=80&w=1920&auto=format&fit=crop",
            title: "Juguetes Divertidos e Interactivos",
            description: "Mantén a tus mascotas activas y entretenidas.",
            buttonText: "Ver Juguetes",
            buttonLink: "/shop?category=juguetes",
          },
        ]}
      />

      <section className="py-12 bg-muted">
        <div className="container px-4">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [Truck, "Envío rápido", "A todo México"],
              [RotateCcw, "Devoluciones", "30 días"],
              [ShieldCheck, "Compra segura", "Pagos protegidos"],
              [HeadphonesIcon, "Soporte", "Atención personalizada"],
            ].map(([Icon, title, desc]) => (
              <Card key={title as string} className="bg-white border-none shadow-sm">
                <CardContent className="flex flex-col items-center text-center p-6">
                  <Icon className="h-8 w-8 text-primary mb-3" />
                  <h3 className="font-semibold">{title as string}</h3>
                  <p className="text-sm text-muted-foreground">{desc as string}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">Destacados</h2>
            <Button asChild variant="outline">
              <Link href="/shop">Ver todos</Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          {featuredProducts.length === 0 && (
            <p className="text-center text-muted-foreground py-12">
              No hay productos disponibles. Verifica que el backend esté en línea y con seed.
            </p>
          )}
        </div>
      </section>

      <section className="py-12 bg-muted/50">
        <div className="container px-4 grid md:grid-cols-2 gap-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Cat className="h-6 w-6" />
              <h2 className="text-xl font-bold">Para gatos</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {catProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Dog className="h-6 w-6" />
              <h2 className="text-xl font-bold">Para perros</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {dogProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
