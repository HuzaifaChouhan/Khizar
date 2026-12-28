import CTA from '../CTA.jsx'
import { productEnquiryMessage } from '../../data/productsData.js'

export default function ProductCTA({ product }) {
  return (
    <CTA
      id="product-cta"
      title="Enquire About This Product"
      subtitle={productEnquiryMessage}
      quoteTo={`/quote?product=${encodeURIComponent(product.slug)}`}
    />
  )
}
