import PageLayout from '../components/PageLayout.jsx'
import Hero from '../components/Hero.jsx'
import About from '../components/About.jsx'
import Products from '../components/Products.jsx'
import Industries from '../components/Industries.jsx'
import WhyChooseUs from '../components/WhyChooseUs.jsx'
import Infrastructure from '../components/Infrastructure.jsx'
import CTA from '../components/CTA.jsx'

export default function Home() {
  return (
    <PageLayout>
      <Hero />
      <About />
      <Products />
      <Industries />
      <WhyChooseUs />
      <Infrastructure />
      <CTA />
    </PageLayout>
  )
}
