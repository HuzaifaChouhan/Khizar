import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import Logo from './Logo.jsx'
import { addresses } from '../data/addresses.js'
import { products } from '../data/products.js'
import { NAV_LINKS } from '../data/navigation.js'

function FooterHeading({ children }) {
  return (
    <div className="mb-5">
      <h3 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-white">
        {children}
      </h3>
      <span className="mt-3 block h-0.5 w-8 bg-gold" aria-hidden="true" />
    </div>
  )
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy text-white">
      <div className="container-x py-16 lg:py-20">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link to="/" aria-label="Khizar Forge and Fittings — home" className="inline-block">
              <Logo />
            </Link>
            <p className="mt-5 text-sm font-medium tracking-wide text-gold">
              Manufactured With Precision. Delivered With Trust.
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Khizar Forge and Fittings is an IBR-approved manufacturer and trusted supplier of
              high-precision piping components, based in Vasai, Mumbai, India.
            </p>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer quick links" className="lg:col-span-2">
            <FooterHeading>Quick Links</FooterHeading>
            <ul className="flex flex-col gap-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <Link
                    to={link.to}
                    className="text-sm text-muted transition-colors duration-300 hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Products */}
          <nav aria-label="Footer product categories" className="lg:col-span-3">
            <FooterHeading>Products</FooterHeading>
            <ul className="flex flex-col gap-2.5">
              {products.map((product) => (
                <li key={product.id}>
                  <Link
                    to={`/products/${product.slug}`}
                    className="text-sm text-muted transition-colors duration-300 hover:text-gold"
                  >
                    {product.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="lg:col-span-3">
            <FooterHeading>Contact</FooterHeading>

            <ul className="mt-1 flex flex-col gap-3 text-sm">
              <li>
                <a
                  href="mailto:sales@khizarfittings.com"
                  className="inline-flex items-center gap-2.5 break-all text-muted transition-colors duration-300 hover:text-gold"
                >
                  <Mail size={15} className="shrink-0 text-gold" aria-hidden="true" />
                  sales@khizarfittings.com
                </a>
                <a
                  href="mailto:sales@khizarfittings.com"
                  className="inline-flex items-center gap-2.5 break-all text-muted transition-colors duration-300 hover:text-gold"
                >
                  <Mail size={15} className="shrink-0 text-gold" aria-hidden="true" />
                  qc@khizarfittings.com
                </a>
                <a
                  href="mailto:sales@khizarfittings.com"
                  className="inline-flex items-center gap-2.5 break-all text-muted transition-colors duration-300 hover:text-gold"
                >
                  <Mail size={15} className="shrink-0 text-gold" aria-hidden="true" />
                  sabir@khizarfittings.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+919763603638"
                  className="inline-flex items-center gap-2.5 text-muted transition-colors duration-300 hover:text-gold"
                >
                  <Phone size={15} className="shrink-0 text-gold" aria-hidden="true" />
                  +91 9763603638
                </a>
              </li>
              {addresses.map((address) => (
                <li key={address.id} className="flex items-start gap-2.5 text-muted">
                  <MapPin size={15} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-white">{address.label}:</strong>{' '}
                    {address.lines}
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted">
              From a single fitting to a full boiler package, Khizar Forge and Fittings delivers
              quality you can install with confidence.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} KHIZAR FORGE AND FITTINGS. All rights reserved.</p>
          <p>
            <a
              href="https://www.husnoorinfotech.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 transition-colors hover:text-gold hover:underline"
            >
              © {year} Developed by Husnoor Infotech
            </a>
          </p>
          <p className="tracking-wide">Manufactured With Precision. Delivered With Trust.</p>
        </div>
      </div>
    </footer>
  )
}
