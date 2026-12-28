import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'

/**
 * Shared page frame: skip link, navbar, main landmark and footer.
 */
export default function PageLayout({ children }) {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer />
    </>
  )
}
