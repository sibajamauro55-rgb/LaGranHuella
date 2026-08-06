import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { getProductBySlug, getStoreProducts } from "@/lib/api"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import AddToCartButton from "@/components/add-to-cart-button"
import RelatedProducts from "@/components/related-products"
import { Star } from "lucide-react"
import { productImageSrc, productImageWebp } from "@/lib/product-image"

interface PageProps {
  params: Promise<{ slug: string }>
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params

  let product
  try {
    product = await getProductBySlug(slug)
  } catch {
    notFound()
  }

  const related = (
    await getStoreProducts({
      category: product.category || undefined,
      limit: 8,
    }).catch(() => [])
  ).filter((p) => p.slug !== product.slug).slice(0, 4)

  return (
    <div className="container px-4 py-8 md:py-12">
      <div className="mb-6 text-sm text-muted-foreground break-words">
        <Link href="/shop" className="hover:text-primary">Tienda</Link>
        {product.category && (
          <>
            {" / "}
            <Link
              href={`/shop?category=${encodeURIComponent(product.category)}`}
              className="hover:text-primary"
            >
              {product.category}
            </Link>
          </>
        )}
        {" / "}
        <span className="text-foreground">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        <div className="relative aspect-square rounded-lg overflow-hidden bg-muted">
          <picture>
            {productImageWebp(product.image) && (
              <source srcSet={productImageWebp(product.image)!} type="image/webp" />
            )}
            <Image
              src={productImageSrc(product.image)}
              alt={product.name}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </picture>
        </div>

        <div className="space-y-6">
          <div>
            <div className="flex flex-wrap gap-2 mb-2">
              {product.isNew && <Badge>Nuevo</Badge>}
              {product.discount ? (
                <Badge variant="destructive">-{product.discount}%</Badge>
              ) : null}
              <Badge variant="outline">{product.pet === "both" ? "Perros y gatos" : product.pet === "dog" ? "Perros" : "Gatos"}</Badge>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold break-words">{product.name}</h1>
            <div className="mt-2 flex items-center gap-2 text-sm">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span>{product.rating}</span>
              <span className="text-muted-foreground">({product.reviewCount} reseñas)</span>
            </div>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="text-2xl sm:text-3xl font-bold">${product.price.toFixed(2)} MXN</span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-lg text-muted-foreground line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          <p className="text-muted-foreground leading-relaxed">{product.description}</p>

          <p className="text-sm">
            Stock disponible:{" "}
            <span className={product.stock > 0 ? "text-green-600 font-medium" : "text-destructive font-medium"}>
              {product.stock > 0 ? product.stock : "Agotado"}
            </span>
          </p>

          {product.stock > 0 ? (
            <AddToCartButton product={product} />
          ) : (
            <Button disabled className="w-full">Agotado</Button>
          )}

          {product.tags?.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-4">
              {product.tags.map((tag) => (
                <Badge key={tag} variant="secondary">{tag}</Badge>
              ))}
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-6">Productos relacionados</h2>
          <RelatedProducts products={related} />
        </div>
      )}
    </div>
  )
}
