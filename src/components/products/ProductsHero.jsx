import PageHero from '../PageHero.jsx'
import { productsHero } from '../../data/productsData.js'

export default function ProductsHero() {
  return (
    <PageHero
      title={productsHero.title}
      description={productsHero.description}
      image={productsHero.image}
      imageAlt={productsHero.imageAlt}
      currentPage="Products"
      label="Our Products"
      plainDescription
    />
  )
}
