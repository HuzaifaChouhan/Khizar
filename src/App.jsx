import { Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion'
import ScrollManager from './components/ScrollManager.jsx'
import Seo from './components/Seo.jsx'
import {
  Home,
  About,
  Products,
  Clients,
  Careers,
  ProductDetails,
  ProductCategory,
  Special,
  Articles,
  ArticleDetails,
  Technical,
  Certificates,
  Blog,
  Industries,
  Quality,
  Contact,
  RequestQuote,
  Placeholder,
} from './routes.js'

function RouteFallback() {
  return (
    <div
      className="flex min-h-svh items-center justify-center bg-mist"
      role="status"
      aria-live="polite"
    >
      <span className="sr-only">Loading page…</span>
      <span
        className="h-8 w-8 animate-spin rounded-full border-2 border-gold border-t-transparent motion-reduce:animate-none"
        aria-hidden="true"
      />
    </div>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <Seo />
        <ScrollManager />
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/category/:slug" element={<ProductCategory />} />
            <Route path="/products/:slug" element={<ProductDetails />} />
            <Route path="/clients" element={<Clients />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/special" element={<Special />} />
            <Route path="/articles" element={<Articles />} />
            <Route path="/articles/:slug" element={<ArticleDetails />} />
            <Route path="/technical" element={<Technical />} />
            <Route path="/certificates" element={<Certificates />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/industries" element={<Industries />} />
            <Route path="/quality" element={<Quality />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/quote" element={<RequestQuote />} />
            <Route path="/:page" element={<Placeholder />} />
            <Route path="*" element={<Placeholder />} />
          </Routes>
        </Suspense>
      </LazyMotion>
    </MotionConfig>
  )
}
