"use client"

import { useState, useEffect, useTransition } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Cat, Dog, X, Search } from "lucide-react"
import { Badge } from "@/components/ui/badge"

type CategoryOption = { name: string; slug: string }

const MAX_PRICE = 1500

export default function ShopFilters({
  categories = [],
  collapsibleOnMobile = false,
}: {
  categories?: CategoryOption[]
  collapsibleOnMobile?: boolean
}) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [pending, startTransition] = useTransition()
  const [filtersOpen, setFiltersOpen] = useState(false)

  const currentCategory = searchParams.get("category") || ""
  const currentPet = searchParams.get("pet") || ""
  const currentSort = searchParams.get("sort") || ""
  const currentQ = searchParams.get("q") || ""
  const currentMinPrice = searchParams.get("min")
    ? Number.parseFloat(searchParams.get("min") as string)
    : 0
  const currentMaxPrice = searchParams.get("max")
    ? Number.parseFloat(searchParams.get("max") as string)
    : MAX_PRICE

  const [category, setCategory] = useState(currentCategory)
  const [pet, setPet] = useState(currentPet)
  const [sort, setSort] = useState(currentSort)
  const [q, setQ] = useState(currentQ)
  const [priceRange, setPriceRange] = useState<[number, number]>([
    currentMinPrice,
    currentMaxPrice,
  ])

  useEffect(() => {
    const params = new URLSearchParams()
    if (category) params.set("category", category)
    if (pet) params.set("pet", pet)
    if (sort) params.set("sort", sort)
    if (q.trim()) params.set("q", q.trim())
    if (priceRange[0] > 0) params.set("min", String(priceRange[0]))
    if (priceRange[1] < MAX_PRICE) params.set("max", String(priceRange[1]))
    const qs = params.toString()
    startTransition(() => {
      router.push(qs ? `/shop?${qs}` : "/shop")
    })
  }, [category, pet, sort, priceRange, q, router])

  const resetFilters = () => {
    setCategory("")
    setPet("")
    setSort("")
    setQ("")
    setPriceRange([0, MAX_PRICE])
    router.push("/shop")
  }

  const hasActiveFilters =
    category || pet || sort || q || priceRange[0] > 0 || priceRange[1] < MAX_PRICE

  const renderFilters = () => (
    <div className={`space-y-6 ${pending ? "opacity-70" : ""}`}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Buscar productos..."
          className="pl-9"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>

      {hasActiveFilters && (
        <div className="flex items-center justify-between">
          <h3 className="font-medium text-sm">Filtros activos</h3>
          <Button variant="ghost" size="sm" onClick={resetFilters} className="h-8 text-xs">
            <X className="h-3 w-3 mr-1" />
            Limpiar
          </Button>
        </div>
      )}

      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2">
          {q && (
            <Badge variant="secondary" className="flex items-center gap-1">
              &ldquo;{q}&rdquo;
              <button type="button" onClick={() => setQ("")} className="ml-1">
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {category && (
            <Badge variant="secondary" className="flex items-center gap-1">
              {categories.find((c) => c.slug === category)?.name || category}
              <button type="button" onClick={() => setCategory("")} className="ml-1">
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {pet && (
            <Badge variant="secondary" className="flex items-center gap-1">
              {pet === "cat" ? "Gatos" : "Perros"}
              <button type="button" onClick={() => setPet("")} className="ml-1">
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
        </div>
      )}

      <Accordion type="multiple" defaultValue={["category", "pet", "price", "sort"]}>
        <AccordionItem value="category">
          <AccordionTrigger>Categoría</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2">
              {categories.length === 0 && (
                <p className="text-sm text-muted-foreground">Sin categorías</p>
              )}
              {categories.map((c) => (
                <div key={c.slug} className="flex items-center space-x-2">
                  <Checkbox
                    id={`cat-${c.slug}`}
                    checked={category === c.slug}
                    onCheckedChange={() => setCategory(category === c.slug ? "" : c.slug)}
                  />
                  <Label htmlFor={`cat-${c.slug}`}>{c.name}</Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="pet">
          <AccordionTrigger>Tipo de mascota</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox id="pet-cat" checked={pet === "cat"} onCheckedChange={() => setPet(pet === "cat" ? "" : "cat")} />
                <Label htmlFor="pet-cat" className="flex items-center"><Cat className="h-4 w-4 mr-1" /> Gatos</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="pet-dog" checked={pet === "dog"} onCheckedChange={() => setPet(pet === "dog" ? "" : "dog")} />
                <Label htmlFor="pet-dog" className="flex items-center"><Dog className="h-4 w-4 mr-1" /> Perros</Label>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="price">
          <AccordionTrigger>Precio (MXN)</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-4">
              <Slider max={MAX_PRICE} step={10} value={[priceRange[0], priceRange[1]]} onValueChange={(value) => setPriceRange([value[0], value[1]])} className="my-6" />
              <div className="flex items-center justify-between text-sm">
                <span>${priceRange[0]}</span>
                <span>${priceRange[1]}</span>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="sort">
          <AccordionTrigger>Ordenar por</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2">
              {[
                { id: "price-asc", label: "Precio: menor a mayor" },
                { id: "price-desc", label: "Precio: mayor a menor" },
                { id: "rating", label: "Mejor valorados" },
                { id: "newest", label: "Más nuevos" },
              ].map((opt) => (
                <div key={opt.id} className="flex items-center space-x-2">
                  <Checkbox id={`sort-${opt.id}`} checked={sort === opt.id} onCheckedChange={() => setSort(sort === opt.id ? "" : opt.id)} />
                  <Label htmlFor={`sort-${opt.id}`}>{opt.label}</Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )

  if (collapsibleOnMobile) {
    return (
      <div className="min-w-0">
        <div className="md:hidden mb-2">
          <button
            type="button"
            className="w-full flex items-center justify-between rounded-lg border bg-card px-4 py-3 font-medium text-sm"
            onClick={() => setFiltersOpen((v) => !v)}
            aria-expanded={filtersOpen}
          >
            <span>Filtros y búsqueda</span>
            <span className="text-muted-foreground">{filtersOpen ? "Ocultar" : "Mostrar"}</span>
          </button>
          {filtersOpen && <div className="mt-4 rounded-lg border bg-card p-4">{renderFilters()}</div>}
        </div>
        <div className="hidden md:block">{renderFilters()}</div>
      </div>
    )
  }

  return renderFilters()
}
