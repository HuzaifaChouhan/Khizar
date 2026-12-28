import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageLayout from '../components/PageLayout.jsx'
import AboutHero from '../components/about/AboutHero.jsx'
import WhoWeAre from '../components/about/WhoWeAre.jsx'
import CompanyOverview from '../components/about/CompanyOverview.jsx'
import MissionVision from '../components/about/MissionVision.jsx'
import CompanyCapabilities from '../components/about/CompanyCapabilities.jsx'
import CoreValues from '../components/about/CoreValues.jsx'
import CompanyInformation from '../components/about/CompanyInformation.jsx'
import CTA from '../components/CTA.jsx'

export default function About() {
  return (
    <PageLayout>
      <AboutHero />
      <WhoWeAre />
      <CompanyOverview />
      <MissionVision />
      <CompanyCapabilities />
      <CoreValues />
      <CompanyInformation />

      <section className="border-t border-slate-100 bg-white py-16 md:py-20">
        <div className="container-x">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
            Explore Khizar Forge and Fittings
          </h2>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/products" className="btn btn-dark group">
              View Industrial Piping Products
              <ArrowRight size={17} aria-hidden="true" className="text-gold" />
            </Link>
            <Link
              to="/quality"
              className="btn border border-navy/15 bg-white text-navy transition-colors duration-300 hover:border-gold hover:bg-gold"
            >
              Quality Assurance
            </Link>
            <Link
              to="/certificates"
              className="btn border border-navy/15 bg-white text-navy transition-colors duration-300 hover:border-gold hover:bg-gold"
            >
              Certificates &amp; Registrations
            </Link>
            <Link
              to="/contact"
              className="btn border border-navy/15 bg-white text-navy transition-colors duration-300 hover:border-gold hover:bg-gold"
            >
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>

      <CTA id="about-cta" title="Connect With KHIZAR FORGE AND FITTINGS" subtitle={null} />
    </PageLayout>
  )
}
