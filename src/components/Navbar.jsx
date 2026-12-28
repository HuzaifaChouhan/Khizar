import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, m } from 'framer-motion'
import { ArrowRight, Menu, X } from 'lucide-react'
import Logo from './Logo.jsx'
import { NAV_LINKS } from '../data/navigation.js'

const ROUTE_ACTIVE = {
  '/': 'home',
  '/about': 'about',
  '/products': 'products',
  '/clients': 'clients',
  '/careers': 'careers',
  '/technical': 'technical',
  '/certificates': 'certificates',
  '/industries': 'industries',
  '/quality': 'quality',
  '/contact': 'contact',
  '/blog': 'blog',
}

export default function Navbar() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)
  const closeButtonRef = useRef(null)
  const panelRef = useRef(null)

  // The active link follows the current URL route only. Scrolling never changes it.
  const normalizedPath = pathname !== '/' ? pathname.replace(/\/+$/, '') : '/'
  const isProductDetail = normalizedPath.startsWith('/products/')
  const isArticleDetail = normalizedPath.startsWith('/articles/')
  const isTechnicalDetail = normalizedPath.startsWith('/technical/')
  const activeId =
    ROUTE_ACTIVE[normalizedPath] ??
    (isProductDetail ? 'products' : isTechnicalDetail ? 'technical' : null)

  // Solid dark navbar after the page scrolls past the top of the hero,
  // and at the top of product detail pages because their hero is light.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the drawer when the layout switches to the desktop navbar.
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false)
    }

    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // While the drawer is open: lock page scroll, trap focus inside the drawer,
  // close on Escape and return focus to the menu button when it closes.
  useEffect(() => {
    if (!menuOpen) return

    const menuButton = menuButtonRef.current
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        return
      }

      if (event.key !== 'Tab' || !panelRef.current) return

      const focusable = panelRef.current.querySelectorAll('a[href], button:not([disabled])')
      if (!focusable.length) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
      menuButton?.focus()
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ${
          scrolled || menuOpen || isProductDetail || isArticleDetail || isTechnicalDetail
            ? 'border-white/10 bg-navy/90 shadow-[0_12px_30px_rgba(0,0,0,0.28)] backdrop-blur-md'
            : 'border-transparent bg-transparent'
        }`}
      >
        <div
          className={`container-x flex items-center justify-between gap-4 transition-all duration-500 xl:px-6 ${
            scrolled ? 'h-[64px] lg:h-[76px]' : 'h-[72px] sm:h-[76px] lg:h-[84px]'
          }`}
        >
          <Link
            to="/"
            onClick={closeMenu}
            aria-label="Khizar Forge and Fittings — home"
            className="shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            <Logo variant="navbar" />
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-x-2 xl:gap-x-2.5 2xl:gap-x-3.5">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id

                return (
                  <li key={link.id}>
                    <Link
                      to={link.to}
                      aria-current={isActive ? 'page' : undefined}
                      className={`group relative block whitespace-nowrap py-2.5 text-[14px] font-semibold tracking-wide transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold xl:text-[15px] ${
                        isActive ? 'text-white' : 'text-white/75 hover:text-white'
                      }`}
                    >
                      {link.label}
                      <span
                        aria-hidden="true"
                        className={`absolute -bottom-0.5 left-0 h-[2.5px] w-full origin-left rounded-full bg-gold transition-transform duration-300 ${
                          isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                      />
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <Link
              to="/quote"
              className="group hidden h-12 items-center gap-2.5 rounded-md bg-gold px-6 text-[15px] font-semibold text-navy transition-colors duration-300 hover:bg-[#ffdb5c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold xl:inline-flex 2xl:px-7"
            >
              Request a Quote
              <ArrowRight
                size={18}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-haspopup="dialog"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/20 text-white transition-colors duration-300 hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold lg:hidden"
            >
              {menuOpen ? (
                <X size={22} aria-hidden="true" />
              ) : (
                <Menu size={22} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-[70] lg:hidden">
            <m.button
              type="button"
              aria-label="Close navigation menu"
              onClick={closeMenu}
              className="absolute inset-0 h-full w-full cursor-default bg-ink/70 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            />

            <m.div
              ref={panelRef}
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
              className="absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col overflow-y-auto border-l border-white/10 bg-navy px-6 pb-8 pt-5 shadow-2xl"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between">
                <Link
                  to="/"
                  onClick={closeMenu}
                  aria-label="Khizar Forge and Fittings — home"
                >
                  <Logo variant="navbar" />
                </Link>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeMenu}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/20 text-white transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <X size={22} aria-hidden="true" />
                </button>
              </div>

              <div className="mt-7 h-px w-full bg-white/10" aria-hidden="true" />

              <nav aria-label="Mobile">
                <ul className="mt-5 flex flex-col gap-1">
                  {NAV_LINKS.map((link, index) => {
                    const isActive = activeId === link.id

                    return (
                      <m.li
                        key={link.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.08 + index * 0.05, duration: 0.3 }}
                      >
                        <Link
                          to={link.to}
                          onClick={closeMenu}
                          aria-current={isActive ? 'page' : undefined}
                          className={`flex items-center justify-between rounded-md px-3 py-3.5 font-display text-lg font-semibold transition-colors duration-300 ${
                            isActive
                              ? 'bg-white/5 text-gold'
                              : 'text-white/85 hover:bg-white/5 hover:text-white'
                          }`}
                        >
                          {link.label}
                          <ArrowRight size={16} className="opacity-50" aria-hidden="true" />
                        </Link>
                      </m.li>
                    )
                  })}
                </ul>
              </nav>

              <div className="mt-auto pt-8">
                <Link to="/quote" onClick={closeMenu} className="btn btn-gold group w-full">
                  Request a Quote
                  <ArrowRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <p className="mt-5 text-center text-[11px] uppercase tracking-[0.2em] text-muted">
                  Manufactured With Precision. Delivered With Trust.
                </p>
              </div>
            </m.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
