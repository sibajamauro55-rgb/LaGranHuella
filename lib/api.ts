/**
 * API client for La Gran Huella Backend
 * All storefront and admin data flows through here — no hardcoded catalog.
 */

const API_BASE =
  (process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ||
    "http://localhost:8000") + "/api/v1"

export class ApiError extends Error {
  status: number

  constructor(status: number, message: string) {
    super(message)
    this.status = status
    this.name = "ApiError"
  }
}

const ADMIN_KEY_STORAGE = "lgh_admin_key"

export function getAdminKey(): string {
  if (typeof window === "undefined") return ""
  return localStorage.getItem(ADMIN_KEY_STORAGE) || ""
}

export function setAdminKey(key: string) {
  if (typeof window === "undefined") return

  if (key) {
    localStorage.setItem(ADMIN_KEY_STORAGE, key)
  } else {
    localStorage.removeItem(ADMIN_KEY_STORAGE)
  }
}

async function request<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const url = `${API_BASE}${path}`

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...((options.headers as Record<string, string>) || {}),
  }

  // Attach admin key for protected mutations when present
  const adminKey = getAdminKey()

  if (adminKey && !headers["X-Admin-Key"]) {
    headers["X-Admin-Key"] = adminKey
  }

  const res = await fetch(url, {
    ...options,
    headers,
  })

  if (!res.ok) {
    let detail = res.statusText

    try {
      const body = await res.json()
      detail = body.detail || JSON.stringify(body)
    } catch {
      // Ignore invalid/non-JSON error responses
    }

    throw new ApiError(
      res.status,
      typeof detail === "string" ? detail : "Request failed",
    )
  }

  if (res.status === 204) {
    return undefined as T
  }

  return res.json() as Promise<T>
}

// ── Types aligned with backend ──────────────────────────────────────────

export type PetType = "cat" | "dog" | "both"

export interface Category {
  id: string
  name: string
  slug: string
  description?: string | null
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Product {
  id: string
  name: string
  slug: string
  description?: string | null
  price: number
  original_price?: number | null
  image?: string | null
  category_id?: string | null
  category_name?: string | null
  pet: PetType
  rating: number
  review_count: number
  is_new?: boolean
  discount?: number | null
  featured?: boolean
  tags?: string[] | null
  is_active: boolean
  stock?: number | null
  available_stock?: number | null
  created_at: string
  updated_at: string
}

/** Storefront-friendly product shape */
export interface StoreProduct {
  id: string
  name: string
  slug: string
  description: string
  price: number
  originalPrice?: number
  image: string
  category: string
  pet: PetType
  rating: number
  reviewCount: number
  isNew?: boolean
  discount?: number
  featured?: boolean
  stock: number
  tags: string[]
}

export function toStoreProduct(p: Product): StoreProduct {
  return {
    id: p.id,
    name: p.name,
    slug: p.slug,
    description: p.description || "",
    price: Number(p.price),
    originalPrice:
      p.original_price != null
        ? Number(p.original_price)
        : undefined,
    image: p.image || "/placeholder.svg",
    category: p.category_name || "",
    pet: p.pet,
    rating: Number(p.rating),
    reviewCount: p.review_count,
    isNew: p.is_new,
    discount: p.discount ?? undefined,
    featured: p.featured,
    stock: p.available_stock ?? p.stock ?? 0,
    tags: p.tags || [],
  }
}

export interface Address {
  id?: string
  street: string
  city: string
  state: string
  zip_code: string
  country?: string
  is_default?: boolean
}

export interface Customer {
  id: string
  email: string
  name: string
  phone?: string | null
  is_active: boolean
  addresses?: Address[]
  created_at: string
  updated_at: string
}

export interface OrderItem {
  id: string
  product_id: string
  product_name: string
  quantity: number
  unit_price: number
  subtotal: number
}

export interface Order {
  id: string
  customer_id: string
  status: string
  total: number
  shipping_street: string
  shipping_city: string
  shipping_state: string
  shipping_zip_code: string
  shipping_country: string
  notes?: string | null
  created_at: string
  updated_at: string
  items: OrderItem[]
}

export interface Inventory {
  id: string
  product_id: string
  quantity: number
  reserved: number
  low_stock_threshold: number
  available: number
  created_at: string
  updated_at: string
}

export interface ProductListParams {
  skip?: number
  limit?: number
  category?: string
  category_id?: string
  pet?: string
  featured?: boolean
  search?: string
  min_price?: number
  max_price?: number
  sort?: "price-asc" | "price-desc" | "rating" | "newest"
  active_only?: boolean
}

function qs(
  params: Record<
    string,
    string | number | boolean | undefined | null
  >,
) {
  const sp = new URLSearchParams()

  Object.entries(params).forEach(([k, v]) => {
    if (v === undefined || v === null || v === "") return
    sp.set(k, String(v))
  })

  const s = sp.toString()

  return s ? `?${s}` : ""
}

// ── Catalog ─────────────────────────────────────────────────────────────

export async function getCategories(): Promise<Category[]> {
  return request<Category[]>(
    `/categories${qs({
      limit: 100,
      active_only: true,
    })}`,
  )
}

export async function getProducts(
  params: ProductListParams = {},
): Promise<Product[]> {
  return request<Product[]>(
    `/products${qs({
      skip: params.skip ?? 0,
      limit: params.limit ?? 50,
      category: params.category,
      category_id: params.category_id,
      pet: params.pet,
      featured: params.featured,
      search: params.search,
      min_price: params.min_price,
      max_price: params.max_price,
      sort: params.sort,
      active_only: params.active_only ?? true,
    })}`,
  )
}

export async function getStoreProducts(
  params: ProductListParams = {},
): Promise<StoreProduct[]> {
  const products = await getProducts(params)
  return products.map(toStoreProduct)
}

export async function getProductBySlug(
  slug: string,
): Promise<StoreProduct> {
  const p = await request<Product>(
    `/products/${encodeURIComponent(slug)}`,
  )

  return toStoreProduct(p)
}

export async function getProductById(
  id: string,
): Promise<Product> {
  return request<Product>(`/products/${id}`)
}

export async function createProduct(
  data: Record<string, unknown>,
): Promise<Product> {
  return request<Product>("/products", {
    method: "POST",
    body: JSON.stringify(data),
  })
}

export async function updateProduct(
  id: string,
  data: Record<string, unknown>,
): Promise<Product> {
  return request<Product>(`/products/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  })
}

export async function deleteProduct(
  id: string,
): Promise<Product> {
  return request<Product>(`/products/${id}`, {
    method: "DELETE",
  })
}

export async function createCategory(data: {
  name: string
  slug: string
  description?: string
}): Promise<Category> {
  return request<Category>("/categories", {
    method: "POST",
    body: JSON.stringify(data),
  })
}

// ── Customers ───────────────────────────────────────────────────────────

export async function createCustomer(data: {
  email: string
  name: string
  phone?: string
  addresses?: Address[]
}): Promise<Customer> {
  return request<Customer>("/customers", {
    method: "POST",
    body: JSON.stringify(data),
  })
}

export async function getOrCreateCustomer(data: {
  email: string
  name: string
  phone?: string
  addresses?: Address[]
}): Promise<Customer> {
  return request<Customer>("/customers/get-or-create", {
    method: "POST",
    body: JSON.stringify(data),
  })
}

export async function getCustomers(): Promise<Customer[]> {
  return request<Customer[]>(
    `/customers${qs({ limit: 100 })}`,
  )
}

export async function getCustomer(
  id: string,
): Promise<Customer> {
  return request<Customer>(`/customers/${id}`)
}

export async function getCustomerByEmail(
  email: string,
): Promise<Customer> {
  return request<Customer>(
    `/customers/lookup?email=${encodeURIComponent(
      email.trim().toLowerCase(),
    )}`,
  )
}

// ── Orders ──────────────────────────────────────────────────────────────

export async function createOrder(data: {
  customer_id: string
  items: {
    product_id: string
    quantity: number
  }[]
  shipping_address: {
    street: string
    city: string
    state: string
    zip_code: string
    country?: string
  }
  notes?: string
}): Promise<Order> {
  return request<Order>("/orders", {
    method: "POST",
    body: JSON.stringify(data),
  })
}

export async function getOrders(params?: {
  customer_id?: string
  status?: string
}): Promise<Order[]> {
  return request<Order[]>(
    `/orders${qs({
      limit: 100,
      customer_id: params?.customer_id,
      status: params?.status,
    })}`,
  )
}

export async function getOrder(
  id: string,
): Promise<Order> {
  return request<Order>(`/orders/${id}`)
}

export async function updateOrderStatus(
  id: string,
  status: string,
): Promise<Order> {
  return request<Order>(`/orders/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  })
}

// ── Inventory ───────────────────────────────────────────────────────────

export async function getInventory(params?: {
  low_stock_only?: boolean
}): Promise<Inventory[]> {
  return request<Inventory[]>(
    `/inventory${qs({
      limit: 100,
      low_stock_only: params?.low_stock_only,
    })}`,
  )
}

export async function updateInventory(
  productId: string,
  data: {
    quantity?: number
    low_stock_threshold?: number
  },
): Promise<Inventory> {
  return request<Inventory>(`/inventory/${productId}`, {
    method: "PUT",
    body: JSON.stringify(data),
  })
}

// ── Payments (Mercado Pago) ─────────────────────────────────────────────

export interface PaymentPreference {
  preference_id: string
  init_point: string
  sandbox_init_point?: string
  order_id: string
  total: number
}

export async function createPaymentPreference(
  orderId: string,
): Promise<PaymentPreference> {
  return request<PaymentPreference>("/payments/preference", {
    method: "POST",
    body: JSON.stringify({
      order_id: orderId,
    }),
  })
}