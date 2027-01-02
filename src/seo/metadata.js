import { productCategories } from '../data/productCategories.js'
import { productsData } from '../data/productsData.js'
import { articlesData, featuredArticle } from '../data/articlesData.js'

// Official company details only. Do not add unverified claims or addresses.
export const SITE_URL = 'https://www.khizarfittings.com'
export const SITE_NAME = 'Khizar Forge and Fittings'
export const COMPANY_NAME = 'KHIZAR FORGE AND FITTINGS'
export const COMPANY_EMAIL = 'sales@khizarfittings.com'
export const COMPANY_PHONE = '+91-9763603638'
export const COMPANY_LOCATION = 'Vasai, Mumbai, India'
export const COMPANY_TAGLINE = 'Manufactured With Precision. Delivered With Trust.'
export const COMPANY_DESCRIPTION =
  'IBR-approved manufacturer and trusted supplier of high-precision piping components based in Vasai, Mumbai, India.'
export const COMPANY_LOGO = `${SITE_URL}/logo.png`

export function absoluteUrl(path = '') {
  if (!path) return `${SITE_URL}/`
  if (/^https?:\/\//i.test(path)) return path
  const cleanPath = path.startsWith('/') ? path : `/${path}`
  return `${SITE_URL}${cleanPath}`
}

export function truncateText(text, maxLength = 158) {
  const clean = String(text ?? '').replace(/\s+/g, ' ').trim()
  if (clean.length <= maxLength) return clean
  const cut = clean.slice(0, maxLength - 1)
  const lastSpace = cut.lastIndexOf(' ')
  return `${cut.slice(0, lastSpace > 60 ? lastSpace : cut.length).replace(/[,.;:\s]+$/, '')}…`
}

const STATIC_PAGES = {
  '/': {
    label: 'Home',
    title: 'KHIZAR FORGE AND FITTINGS | IBR-Approved Piping Components Manufacturer',
    description:
      'Khizar Forge and Fittings is an IBR-approved manufacturer and supplier of piping components, flanges, fittings, pipes, tubes and valves in Vasai, Mumbai, India.',
    ogImageAlt: 'KHIZAR FORGE AND FITTINGS logo',
  },
  '/about': {
    label: 'About Us',
    title: 'About Khizar Forge and Fittings | Industrial Piping Components',
    description:
      'Learn about Khizar Forge and Fittings, an IBR-approved manufacturer and supplier of high-precision piping components based in Vasai, Mumbai, India.',
  },
  '/products': {
    label: 'Products',
    title: 'Industrial Piping Products | Flanges, Fittings & Valves | Khizar Forge',
    description:
      'Explore piping components made and supplied by Khizar Forge and Fittings, including buttweld fittings, forged flanges, plate flanges, pipes, tubes and valves.',
  },
  '/quality': {
    label: 'Quality',
    title: 'Quality Assurance | Khizar Forge and Fittings',
    description:
      'Explore the quality practices of Khizar Forge and Fittings, including IBR-related manufacturing, quality control, and certificate documentation.',
  },
  '/certificates': {
    label: 'Certificates',
    title: 'Certifications & Registrations | Khizar Forge and Fittings',
    description:
      'View the official Udyam Registration and ISO 9001:2015 Quality Management System Certificate of Khizar Forge and Fittings.',
  },
  '/industries': {
    label: 'Industries',
    title: 'Industries Served | Khizar Forge and Fittings',
    description:
      'Explore industrial applications of piping components, fittings, flanges, valves, and boiler-related products from Khizar Forge and Fittings.',
  },
  '/clients': {
    label: 'Clients',
    title: 'Clients & Industry Relationships | Khizar Forge and Fittings',
    description:
      'Khizar Forge and Fittings serves boiler manufacturers, EPC companies and industrial buyers with piping components and supply solutions.',
  },
  '/careers': {
    label: 'Careers',
    title: 'Careers | Khizar Forge and Fittings',
    description: 'Explore career opportunities at Khizar Forge and Fittings.',
  },
  '/contact': {
    label: 'Contact Us',
    title: 'Contact Khizar Forge and Fittings | Vasai, Mumbai',
    description:
      'Contact Khizar Forge and Fittings for inquiries about piping components, fittings, flanges, pipes, tubes and industrial supply requirements.',
  },
  '/quote': {
    label: 'Request a Quote',
    title: 'Request a Quote | Khizar Forge and Fittings',
    description:
      'Request a quotation from Khizar Forge and Fittings for industrial piping components, fittings, flanges, pipes, tubes and valves.',
  },
  '/technical': {
    label: 'Technical',
    title: 'Technical Information | Khizar Forge and Fittings',
    description:
      'Technical information for piping components, fittings, flanges, and related industrial products from Khizar Forge and Fittings, including documentation guidance.',
  },
  // These pages still hold placeholder or empty content. Keep them out of the
  // index until the company supplies approved content.
  '/articles': {
    label: 'Articles',
    title: 'Articles | Khizar Forge and Fittings',
    description:
      'Articles from Khizar Forge and Fittings about piping components and industrial supply.',
    noindex: true,
  },
  '/blog': {
    label: 'Blog',
    title: 'Blog | Khizar Forge and Fittings',
    description:
      'Blog updates from Khizar Forge and Fittings about piping components and industrial supply. No posts are published yet.',
    noindex: true,
  },
  '/special': {
    label: 'Special Products',
    title: 'Special Products | Khizar Forge and Fittings',
    description:
      'Special product information from Khizar Forge and Fittings will be added here.',
    noindex: true,
  },
  '/infrastructure': {
    label: 'Infrastructure',
    title: 'Infrastructure | Khizar Forge and Fittings',
    description:
      'Infrastructure information for Khizar Forge and Fittings will be added here.',
    noindex: true,
  },
}

const CATEGORY_SEO = {
  'buttweld-fittings': {
    title: 'Buttweld Fittings Manufacturer | Khizar Forge and Fittings',
    description:
      'Buttweld fittings manufactured in-house under IBR by Khizar Forge and Fittings, Mumbai. Explore elbows, tees, reducers, caps, bends and stub ends.',
  },
  'socket-weld-fittings': {
    title: 'Socket Weld Fittings | Khizar Forge and Fittings',
    description:
      'Socket weld fittings manufactured under IBR in Mumbai. Explore elbows, tees, couplings, unions and caps for compact welded pipe connections.',
  },
  'threaded-fittings': {
    title: 'Threaded Fittings | Khizar Forge and Fittings',
    description:
      'Threaded fittings made under IBR for utility and instrument lines. Explore elbows, tees, couplings, unions, plugs, nipples and bushings.',
  },
  'forged-flanges': {
    title: 'Forged Flanges Manufacturer | Khizar Forge and Fittings',
    description:
      'Forged flanges manufactured in-house under IBR by Khizar Forge and Fittings, Mumbai. Explore slip on, weld neck, blind, socket weld and threaded flanges.',
  },
  'plate-flanges': {
    title: 'Plate Flanges | Khizar Forge and Fittings',
    description:
      'Plate flanges manufactured under IBR in Mumbai. Explore slip on, blind, spectacle blind and custom plate flanges made as per drawing.',
  },
  'forged-fittings': {
    title: 'Forged Fittings | Khizar Forge and Fittings',
    description:
      'Forged fittings manufactured in-house under IBR by Khizar Forge and Fittings, Mumbai. Send your requirement for variants, materials and sizes.',
  },
  plates: {
    title: 'Industrial Plates Supplier | Khizar Forge and Fittings',
    description:
      'Industrial plates supplied through the Premium Trading Division of Khizar Forge and Fittings, including boiler quality, mild steel and stainless steel plates.',
  },
  'round-bars': {
    title: 'Industrial Round Bars Supplier | Khizar Forge and Fittings',
    description:
      'Industrial round bars supplied by Khizar Forge and Fittings, including stainless steel, carbon steel, alloy steel and bright bars for machining and fabrication.',
  },
  'pipes-tubes': {
    title: 'Industrial Pipes and Tubes Supplier | Khizar Forge and Fittings',
    description:
      'Industrial pipes and tubes supplied by Khizar Forge and Fittings, including seamless, welded, ERW and boiler tubes for piping and fabrication.',
  },
  valves: {
    title: 'Industrial Valves Supplier | Khizar Forge and Fittings',
    description:
      'Industrial valves supplied by Khizar Forge and Fittings, including ball, gate, globe, check and butterfly valves for flow control and isolation.',
  },
  'boiler-parts-accessories': {
    title: 'Boiler Parts and Accessories | Khizar Forge and Fittings',
    description:
      'Boiler parts and accessories supplied through the Premium Trading Division of Khizar Forge and Fittings. Contact our team for available items.',
  },
  syphons: {
    title: 'Syphons | Khizar Forge and Fittings',
    description:
      'Explore Pigtail, U-Type, Coil and Straight Syphons from Khizar Forge and Fittings for steam and pressure instrumentation. Availability confirmed on enquiry.',
  },
}

const NOT_FOUND_SEO = {
  label: 'Page Not Found',
  title: 'Page Not Found | Khizar Forge and Fittings',
  description:
    'The page you requested could not be found on the Khizar Forge and Fittings website.',
  noindex: true,
  canonical: null,
}

const normalizePath = (pathname = '/') => {
  if (!pathname || pathname === '/') return '/'
  return `/${pathname.replace(/^\/+|\/+$/g, '')}`
}

const breadcrumbList = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name ?? item.label,
    item: absoluteUrl(item.path),
  })),
})

const organizationSchema = () => ({
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: COMPANY_NAME,
  alternateName: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: {
    '@type': 'ImageObject',
    url: COMPANY_LOGO,
    width: 64,
    height: 64,
  },
  description: COMPANY_DESCRIPTION,
  slogan: COMPANY_TAGLINE,
  email: COMPANY_EMAIL,
  telephone: COMPANY_PHONE,
  address: {
    '@type': 'PostalAddress',
    streetAddress:
      'Ground Floor, Gala No. 21, Richard Compound, Manichapada, Opp. Shriram School, Pelhar',
    addressLocality: 'Nallasopara East, Vasai-Virar',
    addressRegion: 'Maharashtra',
    postalCode: '401208',
    addressCountry: 'IN',
  },
})

const websiteSchema = () => ({
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: COMPANY_NAME,
  url: `${SITE_URL}/`,
  inLanguage: 'en-IN',
  publisher: { '@id': `${SITE_URL}/#organization` },
})

const localBusinessSchema = () => ({
  '@type': 'LocalBusiness',
  '@id': `${SITE_URL}/#localbusiness`,
  name: COMPANY_NAME,
  alternateName: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: COMPANY_LOGO,
  image: COMPANY_LOGO,
  description: COMPANY_DESCRIPTION,
  slogan: COMPANY_TAGLINE,
  email: COMPANY_EMAIL,
  telephone: COMPANY_PHONE,
  address: {
    '@type': 'PostalAddress',
    streetAddress:
      'Ground Floor, Gala No. 21, Richard Compound, Manichapada, Opp. Shriram School, Pelhar',
    addressLocality: 'Nallasopara East, Vasai-Virar',
    addressRegion: 'Maharashtra',
    postalCode: '401208',
    addressCountry: 'IN',
  },
})

const productSchema = (product, path) => {
  const schema = {
    '@type': 'Product',
    '@id': `${absoluteUrl(path)}#product`,
    name: product.name,
    description: truncateText(product.description, 500),
    category: product.category,
    url: absoluteUrl(path),
  }

  // Products without a confirmed division are listed on enquiry only. Do not
  // claim manufacturing or brand ownership for them in structured data.
  if (product.division) {
    schema.brand = { '@type': 'Brand', name: COMPANY_NAME }
    schema.manufacturer = {
      '@type': 'Organization',
      name: COMPANY_NAME,
      url: `${SITE_URL}/`,
    }
  }

  if (product.image) {
    schema.image = [absoluteUrl(product.image)]
  }

  return schema
}

const baseMetadata = (path, page) => ({
  path,
  title: page.title,
  description: page.description,
  canonical: page.canonical === null ? null : absoluteUrl(page.canonical ?? (path === '/' ? '/' : path)),
  robots: page.noindex ? 'noindex, follow' : 'index, follow',
  noindex: Boolean(page.noindex),
  ogType: page.ogType ?? 'website',
  ogImage: page.ogImage ?? COMPANY_LOGO,
  ogImageAlt: page.ogImageAlt ?? 'KHIZAR FORGE AND FITTINGS logo',
  siteName: COMPANY_NAME,
})

const buildPage = (path, page, crumbs = []) => {
  const meta = baseMetadata(path, page)
  const jsonLd = []

  if (crumbs.length > 0) {
    jsonLd.push(breadcrumbList(crumbs.map((crumb) => ({ name: crumb.label, path: crumb.path }))))
  }

  return { ...meta, jsonLd }
}

export function getSeoForPath(rawPath = '/') {
  const path = normalizePath(rawPath)

  if (Object.prototype.hasOwnProperty.call(STATIC_PAGES, path)) {
    const page = STATIC_PAGES[path]
    const meta = baseMetadata(path, page)

    if (path === '/') {
      meta.jsonLd = [organizationSchema(), websiteSchema(), localBusinessSchema()]
      return meta
    }

    const crumbs = [{ label: 'Home', path: '/' }, { label: page.label, path }]
    meta.jsonLd = [breadcrumbList(crumbs)]
    return meta
  }

  const categoryMatch = path.match(/^\/products\/category\/([^/]+)$/)
  if (categoryMatch) {
    const category = productCategories.find((item) => item.slug === categoryMatch[1])

    if (category) {
      const categorySeo = CATEGORY_SEO[category.slug]
      const meta = baseMetadata(path, {
        title: categorySeo.title,
        description: categorySeo.description,
      })
      meta.jsonLd = [
        breadcrumbList([
          { label: 'Home', path: '/' },
          { label: 'Products', path: '/products' },
          { label: category.name, path },
        ]),
      ]
      return meta
    }

    return {
      ...baseMetadata('/404', NOT_FOUND_SEO),
      label: 'Category Not Found',
      jsonLd: [],
    }
  }

  const productMatch = path.match(/^\/products\/([^/]+)$/)
  if (productMatch) {
    const product = productsData.find((item) => item.slug === productMatch[1])

    if (product) {
      const description = truncateText(product.description, 158) ||
        `Product information for ${product.name} (${product.category}) from Khizar Forge and Fittings.`
      const meta = baseMetadata(path, {
        title: `${product.name} | Khizar Forge and Fittings`,
        description,
        ogType: 'product',
        ogImage: product.image ? absoluteUrl(product.image) : COMPANY_LOGO,
        ogImageAlt: product.image ? product.imageAlt : 'KHIZAR FORGE AND FITTINGS logo',
      })
      const category = productCategories.find((item) => item.name === product.category)
      const crumbs = [
        { label: 'Home', path: '/' },
        { label: 'Products', path: '/products' },
        ...(category ? [{ label: category.name, path: `/products/category/${category.slug}` }] : []),
        { label: product.name, path },
      ]
      meta.jsonLd = [breadcrumbList(crumbs), productSchema(product, path)]
      return meta
    }

    return {
      ...baseMetadata('/404', NOT_FOUND_SEO),
      label: 'Product Not Found',
      jsonLd: [],
    }
  }

  const articleMatch = path.match(/^\/articles\/([^/]+)$/)
  if (articleMatch) {
    const article =
      featuredArticle.slug === articleMatch[1]
        ? featuredArticle
        : articlesData.find((item) => item.slug === articleMatch[1])

    if (article) {
      return {
        ...baseMetadata(path, {
          title: `${article.title.replace(/^\[|\]$/g, '')} | Khizar Forge and Fittings`,
          description: truncateText(article.description, 158),
          noindex: true,
        }),
        jsonLd: [
          breadcrumbList([
            { label: 'Home', path: '/' },
            { label: 'Articles', path: '/articles' },
            { label: article.title.replace(/^\[|\]$/g, ''), path },
          ]),
        ],
      }
    }

    return {
      ...baseMetadata('/404', NOT_FOUND_SEO),
      label: 'Article Not Found',
      jsonLd: [],
    }
  }

  return {
    ...baseMetadata('/404', NOT_FOUND_SEO),
    label: 'Page Not Found',
    jsonLd: [],
  }
}

// Every route that should get its own pre-rendered HTML file.
export function getSeoRoutes() {
  const paths = [
    ...Object.keys(STATIC_PAGES),
    ...productCategories.map((category) => `/products/category/${category.slug}`),
    ...productsData.map((product) => `/products/${product.slug}`),
    ...articlesData.map((article) => `/articles/${article.slug}`),
    `/articles/${featuredArticle.slug}`,
  ]

  return [...new Set(paths)].map((path) => {
    const seo = getSeoForPath(path)
    return { path, seo }
  })
}

const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

export function buildSeoHead(seo) {
  const tags = [
    `<title>${escapeHtml(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtml(seo.description)}" />`,
    `<meta name="robots" content="${escapeHtml(seo.robots)}" />`,
  ]

  if (seo.canonical) {
    tags.push(`<link rel="canonical" href="${escapeHtml(seo.canonical)}" />`)
  }

  tags.push(
    `<meta property="og:site_name" content="${escapeHtml(seo.siteName)}" />`,
    `<meta property="og:type" content="${escapeHtml(seo.ogType)}" />`,
    `<meta property="og:title" content="${escapeHtml(seo.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(seo.description)}" />`,
    ...(seo.canonical ? [`<meta property="og:url" content="${escapeHtml(seo.canonical)}" />`] : []),
    `<meta property="og:image" content="${escapeHtml(seo.ogImage)}" />`,
    `<meta property="og:image:alt" content="${escapeHtml(seo.ogImageAlt)}" />`,
    `<meta name="twitter:card" content="summary" />`,
    `<meta name="twitter:title" content="${escapeHtml(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(seo.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(seo.ogImage)}" />`,
  )

  if (seo.jsonLd?.length) {
    const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': seo.jsonLd }).replace(/</g, '\\u003c')
    tags.push(`<script id="seo-jsonld" type="application/ld+json">${json}</script>`)
  }

  return tags.join('\n    ')
}

export { NOT_FOUND_SEO }
