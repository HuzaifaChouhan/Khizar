import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Opens a new page at the top and scrolls to the matching section when the
 * URL has a hash. Smooth scrolling is skipped for reduced-motion users.
 */
export default function ScrollManager() {
  const { pathname, hash } = useLocation()
  const previousPath = useRef(null)

  useEffect(() => {
    // True on first load and when the path changes. Same-page hash links stay smooth.
    const pathChanged = previousPath.current !== pathname
    previousPath.current = pathname

    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      return
    }

    const id = decodeURIComponent(hash.slice(1))
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(id)
      if (!target) return

      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      target.scrollIntoView({
        behavior: pathChanged || reduceMotion ? 'instant' : 'smooth',
        block: 'start',
      })
    })

    return () => cancelAnimationFrame(frame)
  }, [pathname, hash])

  return null
}
