import { Writable } from 'node:stream'
import { renderToPipeableStream } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App.jsx'
import { getSeoForPath, getSeoRoutes, buildSeoHead } from './seo/metadata.js'

// Uses a streaming render so Suspense boundaries (React.lazy route chunks)
// resolve on the server. Resolves with the complete HTML after all chunks,
// including lazy pages, have finished loading.
export function render(url) {
  return new Promise((resolve, reject) => {
    let settled = false
    let html = ''

    const fail = (error) => {
      if (settled) return
      settled = true
      reject(error)
    }

    const output = new Writable({
      write(chunk, _encoding, callback) {
        html += chunk.toString()
        callback()
      },
    })

    output.on('finish', () => {
      if (settled) return
      settled = true
      resolve(html)
    })
    output.on('error', fail)

    const { pipe, abort } = renderToPipeableStream(
      <StaticRouter location={url}>
        <App />
      </StaticRouter>,
      {
        onAllReady() {
          pipe(output)
        },
        onError(error) {
          fail(error)
        },
      },
    )

    // Safety net so a stuck render fails the build instead of hanging.
    setTimeout(() => {
      abort()
      fail(new Error(`Prerender timed out for ${url}`))
    }, 30000).unref()
  })
}

export { getSeoForPath, getSeoRoutes, buildSeoHead }
