import { lazy } from 'react'

// Route-level code splitting. Each page becomes its own chunk.
// Loaders are exported so the client entry can preload the first route.
const pageLoaders = {
  home: () => import('./pages/Home.jsx'),
  about: () => import('./pages/About.jsx'),
  products: () => import('./pages/Products.jsx'),
  productCategory: () => import('./pages/ProductCategory.jsx'),
  productDetails: () => import('./pages/ProductDetails.jsx'),
  clients: () => import('./pages/Clients.jsx'),
  careers: () => import('./pages/Careers.jsx'),
  special: () => import('./pages/Special.jsx'),
  articles: () => import('./pages/Articles.jsx'),
  articleDetails: () => import('./pages/ArticleDetails.jsx'),
  technical: () => import('./pages/Technical.jsx'),
  certificates: () => import('./pages/Certificates.jsx'),
  blog: () => import('./pages/Blog.jsx'),
  industries: () => import('./pages/Industries.jsx'),
  quality: () => import('./pages/Quality.jsx'),
  contact: () => import('./pages/Contact.jsx'),
  requestQuote: () => import('./pages/RequestQuote.jsx'),
  placeholder: () => import('./pages/Placeholder.jsx'),
}

export const Home = lazy(pageLoaders.home)
export const About = lazy(pageLoaders.about)
export const Products = lazy(pageLoaders.products)
export const ProductCategory = lazy(pageLoaders.productCategory)
export const ProductDetails = lazy(pageLoaders.productDetails)
export const Clients = lazy(pageLoaders.clients)
export const Careers = lazy(pageLoaders.careers)
export const Special = lazy(pageLoaders.special)
export const Articles = lazy(pageLoaders.articles)
export const ArticleDetails = lazy(pageLoaders.articleDetails)
export const Technical = lazy(pageLoaders.technical)
export const Certificates = lazy(pageLoaders.certificates)
export const Blog = lazy(pageLoaders.blog)
export const Industries = lazy(pageLoaders.industries)
export const Quality = lazy(pageLoaders.quality)
export const Contact = lazy(pageLoaders.contact)
export const RequestQuote = lazy(pageLoaders.requestQuote)
export const Placeholder = lazy(pageLoaders.placeholder)

// Picks the loader for a URL path. Mirrors the routes in App.jsx.
function loaderForPath(pathname = '/') {
  const path = pathname !== '/' ? pathname.replace(/\/+$/, '') : '/'

  if (path === '/') return pageLoaders.home
  if (path === '/about') return pageLoaders.about
  if (path === '/products') return pageLoaders.products
  if (path.startsWith('/products/category/')) return pageLoaders.productCategory
  if (path.startsWith('/products/')) return pageLoaders.productDetails
  if (path === '/clients') return pageLoaders.clients
  if (path === '/careers') return pageLoaders.careers
  if (path === '/special') return pageLoaders.special
  if (path === '/articles') return pageLoaders.articles
  if (path.startsWith('/articles/')) return pageLoaders.articleDetails
  if (path === '/technical') return pageLoaders.technical
  if (path === '/certificates') return pageLoaders.certificates
  if (path === '/blog') return pageLoaders.blog
  if (path === '/industries') return pageLoaders.industries
  if (path === '/quality') return pageLoaders.quality
  if (path === '/contact') return pageLoaders.contact
  if (path === '/quote') return pageLoaders.requestQuote
  return pageLoaders.placeholder
}

export async function preloadRoute(pathname) {
  await loaderForPath(pathname)()
}
