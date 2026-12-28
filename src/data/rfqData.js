import heroImage from '../assets/images/decor/rfq-hero.jpg'
import { productsData } from './productsData.js'

export const rfqHero = {
  title: 'Request a Quote',
  description:
    'Share your product requirements, quantities, and delivery details to request a quotation from Khizar Forge and Fittings.',
  image: heroImage,
  imageAlt: 'Engineer desk with laptop, technical drawings and stainless steel flanges',
}

export const rfqIntro = {
  eyebrow: 'Request for Quotation',
  title: 'Submit Your Requirements',
  description:
    'Provide your customer details, product requirements, quantity, and delivery information in the steps below.',
}

// Product categories and names come from the existing Products page data.
export const productCategories = [...new Set(productsData.map((product) => product.category))]

export const getProductNamesByCategory = (category) =>
  productsData
    .filter((product) => product.category === category)
    .map((product) => product.name)

// Editable option lists for the form selectors.
export const countryOptions = [
  'India',
  'United States',
  'United Kingdom',
  'United Arab Emirates',
  'Germany',
  'Australia',
  'Singapore',
  'Other',
]

export const unitOptions = ['Pieces', 'Kilograms', 'Meters', 'Sets', 'Other']

export const contactMethodOptions = ['Email', 'Phone']

// Configurable upload rules. Add CAD extensions (for example dwg, dxf, step, stp) when needed.
export const rfqUpload = {
  description:
    'Attach drawings, specifications, or reference documents to support your request.',
  allowedExtensions: ['pdf', 'jpg', 'jpeg', 'png', 'doc', 'docx'],
  maxFileSizeMb: 10,
}
