import { productsData } from './productsData.js'

// Short product list for the footer. All product content lives in productsData.js.
// Keep the original list of 30 links so the footer stays unchanged.
// The homepage uses the curated list in productsData.js.
export const products = productsData.slice(0, 30).map((product) => ({
  id: product.id,
  slug: product.slug,
  title: product.name,
  description: product.description,
  image: product.image,
  imageAlt: product.imageAlt,
}))
