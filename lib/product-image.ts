/**
 * Helpers for optimized product images (JPEG + WebP).
 * Local catalog images live in /public/products/{slug}.jpg|.webp
 */

export function productImageSrc(src?: string | null, fallback = "/placeholder.svg"): string {
  return src && src.trim() ? src : fallback
}

/** WebP twin path for local product images */
export function productImageWebp(src?: string | null): string | null {
  if (!src) return null
  if (src.startsWith("/products/") && /\.jpe?g$/i.test(src)) {
    return src.replace(/\.jpe?g$/i, ".webp")
  }
  return null
}
