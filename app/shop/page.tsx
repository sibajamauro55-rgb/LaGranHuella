import { Suspense } from "react"
import ProductGrid from "@/components/product-grid"
import ShopFilters from "@/components/shop-filters"
import { Skeleton } from "@/components/ui/skeleton"
import { getStoreProducts, getCategories } from "@/lib/api"

interface ShopPageProps {
  searchParams: Promise<{
    category?: string
    pet?: string
    sort?: string
    min?: string
    max?: string
    q?: string
  }>
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const params = await searchParams

  const [products, categories] = await Promise.all([
    getStoreProducts({
      limit: 100,
      category: params.category,
      pet: params.pet,
      sort: params.sort as "price-asc" | "price-desc" | "rating" | "newest" | undefined,
      min_price: params.min ? Number.parseFloat(params.min) : undefined,
      max_price: params.max ? Number.parseFloat(params.max) : undefined,
      search: params.q,
    }).catch(() => []),
    getCategories().catch(() => []),
  ])

  return (
    <div className="container px-4 py-8 md:py-12">
      <h1 className="text-3xl font-bold mb-2">Tienda</h1>
      <p className="text-muted-foreground mb-8">
        {products.length} producto{products.length === 1 ? "" : "s"}
        {params.q ? ` para "${params.q}"` : ""}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-[minmax(0,240px)_1fr] gap-6 md:gap-8">
        <div className="min-w-0 order-1 md:order-none">
          <ShopFilters
            categories={categories.map((c) => ({ name: c.name, slug: c.slug }))}
            collapsibleOnMobile
          />
        </div>

        <div className="min-w-0">
          <Suspense fallback={<ProductGridSkeleton />}>
            {products.length === 0 ? (
              <div className="text-center py-16 text-muted-foreground">
                No se encontraron productos con estos filtros.
              </div>
            ) : (
              <ProductGrid products={products} />
            )}
          </Suspense>
        </div>
      </div>
    </div>
  )
}

function ProductGridSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array(8)
        .fill(0)
        .map((_, i) => (
          <div key={i} className="space-y-3">
            <Skeleton className="h-60 w-full rounded-lg" />
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        ))}
    </div>
  )
}
