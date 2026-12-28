import industrialFlangesImage from '../assets/images/products/industrial-flanges.jpg'
import valvesCategoryImage from '../assets/images/products/valves-category.jpg'
import buttweldFittingsImage from '../assets/images/products/buttweld-fittings.jpg'
import socketWeldFittingsImage from '../assets/images/products/socket-weld-fittings.jpg'
import stainlessSteelPipesImage from '../assets/images/products/stainless-steel-pipes.jpg'
import roundBarCategoryImage from '../assets/images/products/round-bar-category.jpg'
import threadedFittingsCategoryImage from '../assets/images/products/threaded-fittings-category.jpg'
import plateFlangesCategoryImage from '../assets/images/products/plate-flanges-category.jpg'
import plateCategoryImage from '../assets/images/products/plate-category.jpg'
import boilerPartsImage from '../assets/images/products/boiler-parts-accessories.jpg'
import forgedFittingsImage from '../assets/images/products/forged-fittings.jpg'
import syphonsCategoryImage from '../assets/images/products/syphons.jpg'

// Official business divisions. Category names must match the `category`
// value on each product in productsData.js.
export const PRODUCT_DIVISIONS = [
  {
    id: 'manufactured',
    name: 'Manufactured By Us — Under IBR',
    description: 'We manufacture in-house with full quality control.',
  },
  {
    id: 'trading',
    name: 'Supplied By Us — Premium Trading Division',
    description: 'To give our customers a complete solution under one roof, we also supply.',
  },
  {
    id: 'unconfirmed',
    name: 'Product Range',
    description:
      'Additional products from our catalogue. Availability is confirmed on enquiry.',
  },
]

// Categories are listed by business division. Only the official company
// range is shown in the catalogue.
export const productCategories = [
  // Manufactured By Us — Under IBR
  {
    id: 'category-6',
    name: 'Buttweld Fittings',
    slug: 'buttweld-fittings',
    division: 'manufactured',
    image: buttweldFittingsImage,
    imageAlt: 'Stainless steel buttweld elbow, tee and reducer fittings with plain open ends on a clean studio background',
    description:
      'Buttweld fittings are welded end-to-end to pipes to change direction, branch, reduce or close a line. This range is manufactured in-house under IBR; materials and dimensions are confirmed for each enquiry.',
  },
  {
    id: 'category-7',
    name: 'Socket Weld Fittings',
    slug: 'socket-weld-fittings',
    division: 'manufactured',
    image: socketWeldFittingsImage,
    imageAlt: 'Stainless steel socket weld tee, coupling and cap fittings on a clean studio background',
    description:
      'Socket weld fittings use sockets that receive the pipe end for welding. They give compact welded connections for smaller and utility pipework and are manufactured in-house under IBR.',
  },
  {
    id: 'category-15',
    name: 'Threaded Fittings',
    slug: 'threaded-fittings',
    division: 'manufactured',
    image: threadedFittingsCategoryImage,
    imageAlt: 'Assorted stainless steel threaded pipe fittings on a clean studio background',
    description:
      'Threaded fittings join pipes with matching threads, so no welding is needed. They are manufactured in-house under IBR for utility, instrument and maintenance connections.',
  },
  {
    id: 'category-16',
    name: 'Forged Flanges',
    slug: 'forged-flanges',
    division: 'manufactured',
    image: industrialFlangesImage,
    imageAlt: 'Machined stainless steel forged flanges on a clean studio background',
    description:
      'Forged flanges provide bolted connections between pipes, equipment and valves. This range is manufactured in-house under IBR, with material and dimensions confirmed for each order.',
  },
  {
    id: 'category-17',
    name: 'Plate Flanges',
    slug: 'plate-flanges',
    division: 'manufactured',
    image: plateFlangesCategoryImage,
    imageAlt: 'Stainless steel plate flanges with bolt holes on a clean studio background',
    description:
      'Plate flanges are flat flanges machined from plate for bolted pipe connections. They include standard plate flange types and custom flanges made to drawing, all manufactured in-house under IBR.',
  },
  {
    id: 'category-20',
    name: 'Forged Fittings',
    slug: 'forged-fittings',
    division: 'manufactured',
    image: forgedFittingsImage,
    imageAlt: 'Stainless steel forged elbow, tee, coupling and union fittings on a clean studio background',
    description:
      'Forged fittings are pipe fittings formed from forged metal for change of direction, branching and connection in piping systems. They are manufactured in-house under IBR. Individual variants, materials and sizes are confirmed for each enquiry.',
  },

  // Supplied By Us — Premium Trading Division
  {
    id: 'category-18',
    name: 'Plate',
    slug: 'plates',
    division: 'trading',
    image: plateCategoryImage,
    imageAlt: 'Stacks of stainless steel and mild steel plates on a clean studio background',
    description:
      'Plates are steel raw material for fabrication, including boiler quality, mild steel and stainless steel plates. Supplied through our Premium Trading Division against confirmed requirements.',
  },
  {
    id: 'category-12',
    name: 'Round Bar',
    slug: 'round-bars',
    division: 'trading',
    image: roundBarCategoryImage,
    imageAlt: 'Bundle of solid stainless and bright steel round bars on a clean studio background',
    description:
      'Round bars are solid steel bars for machining and fabrication, including stainless steel, carbon steel, alloy steel and bright bars. Supplied through our Premium Trading Division.',
  },
  {
    id: 'category-10',
    name: 'Pipes & Tubes',
    slug: 'pipes-tubes',
    division: 'trading',
    image: stainlessSteelPipesImage,
    imageAlt: 'Stack of stainless steel seamless round pipes on a clean studio background',
    description:
      'Pipes and tubes for industrial piping and fabrication, including seamless, welded, ERW and boiler tubes. Supplied through our Premium Trading Division against confirmed requirements.',
  },
  {
    id: 'category-5',
    name: 'Valves',
    slug: 'valves',
    division: 'trading',
    image: valvesCategoryImage,
    imageAlt: 'Assorted stainless steel industrial valves on a clean studio background',
    description:
      'Industrial valves for flow control and isolation, including ball, gate, globe, check and butterfly valves. Supplied through our Premium Trading Division against confirmed requirements.',
  },
  {
    id: 'category-19',
    name: 'Boiler Parts & Accessories',
    slug: 'boiler-parts-accessories',
    division: 'trading',
    image: boilerPartsImage,
    imageAlt: 'Industrial boiler parts and accessories including tubes, flanges and fittings',
    description:
      'Supplied through our Premium Trading Division. No individual products are listed here until the company confirms them.',
  },

  // Business division to be confirmed by the company
  {
    id: 'category-21',
    name: 'Syphons',
    slug: 'syphons',
    division: 'unconfirmed',
    illustrativeImage: true,
    image: syphonsCategoryImage,
    imageAlt:
      'Illustrative product render of stainless steel Pigtail, U-Type, Coil and Straight Syphons on a light grey background',
    description:
      'Syphons help protect pressure gauges and instruments from hot process media in steam and condensate systems. The range includes Pigtail, U-Type, Coil and Straight Syphons. Availability, type and configuration are confirmed by our team for each enquiry.',
  },
]

// Subcategory label for each product slug. Used by the product data and filters.
export const productSubcategories = {
  'slip-on-flanges': 'Slip On Flange',
  'weld-neck-flanges': 'Weld Neck Flange',
  'blind-flanges': 'Blind Flange',
  'socket-weld-flanges': 'Socket Weld Flange',
  'threaded-flanges': 'Threaded Flange',
  'ball-valves': 'Ball Valve',
  'butterfly-valves': 'Butterfly Valve',
  'gate-valves': 'Gate Valve',
  'globe-valves': 'Globe Valve',
  'check-valves': 'Check Valve',
  'buttweld-elbow': 'Buttweld Elbow',
  'buttweld-tee': 'Buttweld Tee',
  'buttweld-reducer': 'Buttweld Reducer',
  'buttweld-cap': 'Buttweld Cap',
  'buttweld-bend': 'Buttweld Bend',
  'buttweld-stub-end': 'Buttweld Stub End',
  'socket-weld-elbow': 'Socket Weld Elbow',
  'socket-weld-tee': 'Socket Weld Tee',
  'socket-weld-coupling': 'Socket Weld Coupling',
  'socket-weld-union': 'Socket Weld Union',
  'socket-weld-cap': 'Socket Weld Cap',
  'threaded-elbow': 'Threaded Elbow',
  'threaded-tee': 'Threaded Tee',
  'threaded-coupling': 'Threaded Coupling',
  'threaded-union': 'Threaded Union',
  'threaded-plug': 'Threaded Plug',
  'threaded-nipple': 'Threaded Nipple',
  'threaded-bushing': 'Threaded Bushing',
  'slip-on-plate-flange': 'Slip On Plate Flange',
  'blind-plate-flange': 'Blind Plate Flange',
  'spectacle-blind-flange': 'Spectacle Blind Flange',
  'plate-flanges-as-per-drawing': 'Plate Flanges as per Drawing',
  'boiler-quality-plates': 'Boiler Quality Plates',
  'ms-plates': 'MS Plates',
  'ss-plates': 'SS Plates',
  'stainless-steel-round-bars': 'SS Round Bar',
  'cs-round-bars': 'CS Round Bar',
  'alloy-steel-round-bars': 'Alloy Steel Round Bar',
  'bright-bars': 'Bright Bar',
  'seamless-pipes': 'Seamless Pipes & Tubes',
  'welded-pipes': 'Welded Pipes & Tubes',
  'erw-pipes': 'ERW Pipes & Tubes',
  'boiler-tubes': 'Boiler Tubes',
  'forged-elbow': 'Forged Elbow',
  'forged-tee': 'Forged Tee',
  'forged-coupling': 'Forged Coupling',
  'forged-union': 'Forged Union',
  'pigtail-syphon': 'Pigtail Syphon',
  'u-type-syphon': 'U-Type Syphon',
  'coil-syphon': 'Coil Syphon',
  'straight-syphon': 'Straight Syphon',
}

export function getCategoryBySlug(slug) {
  return productCategories.find((category) => category.slug === slug)
}

export function getCategoryByName(name) {
  return productCategories.find((category) => category.name === name)
}

export function getDivisionById(id) {
  // The unconfirmed grouping is a catalogue placeholder, not a business division.
  if (!id || id === 'unconfirmed') return null
  return PRODUCT_DIVISIONS.find((division) => division.id === id) ?? null
}

export function getDivisionForProduct(product) {
  if (!product) return null
  // Products with no confirmed division keep it hidden, even when their
  // category belongs to a confirmed division.
  if (product.division === null) return null
  const divisionId =
    product.division || getCategoryByName(product.category)?.division || null
  return divisionId ? getDivisionById(divisionId) : null
}
