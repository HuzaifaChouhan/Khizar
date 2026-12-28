import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getSeoForPath } from '../seo/metadata.js'

function upsertMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`)

  if (!content) {
    element?.remove()
    return
  }

  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }

  element.setAttribute('content', content)
}

function upsertCanonical(href) {
  let element = document.head.querySelector('link[rel="canonical"]')

  if (!href) {
    element?.remove()
    return
  }

  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', 'canonical')
    document.head.appendChild(element)
  }

  element.setAttribute('href', href)
}

function upsertJsonLd(jsonLd) {
  let script = document.getElementById('seo-jsonld')

  if (!jsonLd?.length) {
    script?.remove()
    return
  }

  if (!script) {
    script = document.createElement('script')
    script.id = 'seo-jsonld'
    script.type = 'application/ld+json'
    document.head.appendChild(script)
  }

  script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': jsonLd })
}

/**
 * Updates the document head on every client-side route change.
 * The same metadata is written into static HTML at build time for crawlers.
 */
export default function Seo() {
  const { pathname } = useLocation()

  useEffect(() => {
    const seo = getSeoForPath(pathname)

    document.title = seo.title
    upsertMeta('name', 'description', seo.description)
    upsertMeta('name', 'robots', seo.robots)
    upsertCanonical(seo.canonical)
    upsertMeta('property', 'og:site_name', seo.siteName)
    upsertMeta('property', 'og:type', seo.ogType)
    upsertMeta('property', 'og:title', seo.title)
    upsertMeta('property', 'og:description', seo.description)
    upsertMeta('property', 'og:url', seo.canonical)
    upsertMeta('property', 'og:image', seo.ogImage)
    upsertMeta('property', 'og:image:alt', seo.ogImageAlt)
    upsertMeta('name', 'twitter:card', 'summary')
    upsertMeta('name', 'twitter:title', seo.title)
    upsertMeta('name', 'twitter:description', seo.description)
    upsertMeta('name', 'twitter:image', seo.ogImage)
    upsertJsonLd(seo.jsonLd)
  }, [pathname])

  return null
}
