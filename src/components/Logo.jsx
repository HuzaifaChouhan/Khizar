import logoLockup from '../assets/logo/logo-lockup.png'

/**
 * Company logo lockup used in the navbar and footer.
 * Pass variant="navbar" for the larger navigation size.
 */
export default function Logo({ variant = 'default' }) {
  const isNavbar = variant === 'navbar'

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-lg bg-white shadow-sm ${
        isNavbar ? 'px-2 py-1' : 'px-3 py-2'
      }`}
    >
      <img
        src={logoLockup}
        alt="KHIZAR FORGE AND FITTINGS — Precision Engineering, Lasting Performance"
        width="654"
        height="268"
        className={`w-auto ${isNavbar ? 'h-14 lg:h-12 xl:h-14 2xl:h-16' : 'h-16 sm:h-20'}`}
      />
    </span>
  )
}
