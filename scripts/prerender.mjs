import { build } from 'vite'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, resolve, join } from 'node:path'
import { mkdir, readFile, writeFile, rm } from 'node:fs/promises'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const distDir = join(root, 'dist')
const ssrDir = join(root, '.prerender')

const SEO_MARKER = /<!--seo:start-->[\s\S]*?<!--seo:end-->/

function filePathForRoute(routePath) {
  if (routePath === '/') return join(distDir, 'index.html')
  return join(distDir, `${routePath.replace(/^\/+/, '')}.html`)
}

function sitemapXml(routes) {
  const urls = routes
    .filter(({ seo }) => !seo.noindex && seo.canonical)
    .map(({ seo }) => `  <url>\n    <loc>${seo.canonical}</loc>\n  </url>`)
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
}

async function main() {
  // 1. Client build.
  await build({ root })

  // 2. Server bundle used only for pre-rendering HTML at build time.
  await build({
    root,
    logLevel: 'warn',
    build: {
      ssr: 'src/entry-server.jsx',
      outDir: '.prerender',
      emptyOutDir: true,
    },
  })

  const ssrEntry = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href)
  const template = await readFile(join(distDir, 'index.html'), 'utf8')
  const routes = ssrEntry.getSeoRoutes()
  const summaries = []

  for (const { path, seo } of routes) {
    const appHtml = await ssrEntry.render(path)
    const head = ssrEntry.buildSeoHead(seo)
    const html = template
      .replace(SEO_MARKER, `<!--seo:start-->\n    ${head}\n    <!--seo:end-->`)
      .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)

    const outputPath = filePathForRoute(path)
    await mkdir(dirname(outputPath), { recursive: true })
    await writeFile(outputPath, html)
    summaries.push({ path, title: seo.title, noindex: seo.noindex })
  }

  // 3. A real 404 page. Vercel serves this file with a 404 status.
  const notFoundSeo = ssrEntry.getSeoForPath('/__not-found__')
  const notFoundHtml = template
    .replace(SEO_MARKER, `<!--seo:start-->\n    ${ssrEntry.buildSeoHead(notFoundSeo)}\n    <!--seo:end-->`)
    .replace('<div id="root"></div>', `<div id="root">${await ssrEntry.render('/__not-found__')}</div>`)
  await writeFile(join(distDir, '404.html'), notFoundHtml)

  // 4. XML sitemap for indexable pages only.
  const sitemap = sitemapXml(routes)
  await writeFile(join(distDir, 'sitemap.xml'), sitemap)
  await writeFile(join(root, 'public', 'sitemap.xml'), sitemap)

  // 5. Remove the temporary server bundle.
  await rm(ssrDir, { recursive: true, force: true })

  const indexable = routes.filter((route) => !route.seo.noindex)
  console.log(`Pre-rendered ${routes.length} routes (${indexable.length} indexable) and wrote 404.html and sitemap.xml.`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
