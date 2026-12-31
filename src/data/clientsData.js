import heroImage from '../assets/images/decor/clients-hero.jpg'
import introImage from '../assets/images/decor/clients-intro.jpg'
import buttweldImage from '../assets/images/products/buttweld-fittings.jpg'
import socketWeldImage from '../assets/images/products/socket-weld-fittings.jpg'
import threadedFittingsImage from '../assets/images/products/threaded-fittings-category.jpg'
import flangesImage from '../assets/images/products/industrial-flanges.jpg'
import plateFlangesImage from '../assets/images/products/plate-flanges-category.jpg'
import platesImage from '../assets/images/products/plate-category.jpg'
import roundBarsImage from '../assets/images/products/round-bar-category.jpg'
import pipesImage from '../assets/images/products/stainless-steel-pipes.jpg'
import valvesImage from '../assets/images/products/valves-category.jpg'
import boilerPartsImage from '../assets/images/products/boiler-parts-accessories.jpg'
import qualityImage from '../assets/images/decor/clients-quality.jpg'
import hpclLogo from '../assets/images/clients/hpcl.webp'
import aryanLogo from '../assets/images/clients/aryan-boilers.webp'
import radiantLogo from '../assets/images/clients/radiant-boilers.webp'
import iblLogo from '../assets/images/clients/ibl-group.webp'
import teLogo from '../assets/images/clients/te.webp'
import energypackLogo from '../assets/images/clients/energypack.webp'
import rdThermLogo from '../assets/images/clients/rd-therm.webp'
import hibachiLogo from '../assets/images/clients/hibachi.webp'
import jaiHindLogo from '../assets/images/clients/jai-hind.webp'
import lotusLogo from '../assets/images/clients/lotus-boilers.webp'
import shirazLogo from '../assets/images/clients/shiraz-group.webp'
import rossLogo from '../assets/images/clients/ross.webp'
import balkrishnaLogo from '../assets/images/clients/balkrishna-boilers.webp'
import sunLogo from '../assets/images/clients/sun-boilers.webp'

// Company content on this page comes from official KHIZAR FORGE AND FITTINGS
// information. Do not add claims that the company has not confirmed.

export const clientsHero = {
  label: 'Manufactured With Precision. Delivered With Trust.',
  title: 'OUR CLIENTS',
  description:
    'Serving boiler manufacturers, EPC companies, and industrial buyers with precision-engineered piping components and dependable industrial supply solutions.',
  image: heroImage,
  imageAlt: 'Engineer and client discussing beside stainless steel flanges and fittings in a factory',
}

export const clientsIntro = {
  eyebrow: 'About Khizar',
  title: 'Built Around Quality, Compliance & Trust',
  paragraphs: [
    'Khizar Forge and Fittings is an IBR-approved manufacturer and trusted supplier of high-precision piping components, based in Vasai, Mumbai, India.',
    'Our strength is manufacturing under Indian Boiler Regulations (IBR), where quality, safety and compliance are not optional, they are mandatory.',
  ],
  image: introImage,
  imageAlt: 'Workers packing stainless steel flanges and fittings into wooden export crates',
}

export const clientSegments = {
  eyebrow: 'Customer Segments',
  title: 'Industries & Buyers We Serve',
  subtitle: 'Trusted by boiler manufacturers, EPC and industrial buyers.',
  items: [
    {
      id: 'boiler-manufacturers',
      icon: 'boiler',
      title: 'Boiler Manufacturers',
      description:
        'Trusted by boiler manufacturers for IBR-approved fittings and flanges manufactured, tested and certified as per IBR norms.',
    },
    {
      id: 'epc-companies',
      icon: 'epc',
      title: 'EPC Companies',
      description:
        'Supporting EPC companies with high-precision piping components and dependable industrial supply for project requirements.',
    },
    {
      id: 'industrial-buyers',
      icon: 'industrial',
      title: 'Industrial Buyers',
      description:
        'Serving industrial buyers with in-house manufactured fittings and flanges, plus a Premium Trading Division for complete supply.',
    },
  ],
}

export const manufacturingDivision = {
  eyebrow: 'In-House Manufacturing',
  title: 'Manufactured By Us — Under IBR',
  subtitle: 'We manufacture in-house with full quality control.',
  items: [
    {
      id: 'buttweld-fittings',
      name: 'Buttweld Fittings',
      image: buttweldImage,
      imageAlt: 'Assortment of stainless steel buttweld pipe fittings on a clean studio background',
      productTypes: ['Elbow', 'Tee', 'Reducer', 'Cap', 'Bend', 'Stub End'],
      productTo: '/products/category/buttweld-fittings',
    },
    {
      id: 'socket-weld-fittings',
      name: 'Socket Weld Fittings',
      image: socketWeldImage,
      imageAlt: 'Stainless steel socket weld pipe fittings on a clean studio background',
      productTypes: ['Elbow', 'Tee', 'Coupling', 'Union', 'Cap'],
      productTo: '/products/category/socket-weld-fittings',
    },
    {
      id: 'threaded-fittings',
      name: 'Threaded Fittings',
      image: threadedFittingsImage,
      imageAlt: 'Assorted stainless steel threaded pipe fittings on a clean studio background',
      productTypes: ['Elbow', 'Tee', 'Coupling', 'Union', 'Plug', 'Nipple', 'Bushing'],
      productTo: '/products/category/threaded-fittings',
    },
    {
      id: 'forged-flanges',
      name: 'Forged Flanges',
      image: flangesImage,
      imageAlt: 'Machined stainless steel industrial flanges on a clean studio background',
      productTypes: ['Slip On', 'Blind', 'Weld Neck', 'Socket Weld', 'Threaded'],
      productTo: '/products/category/forged-flanges',
    },
    {
      id: 'plate-flanges',
      name: 'Plate Flanges',
      image: plateFlangesImage,
      imageAlt: 'Stainless steel plate flanges with bolt holes on a clean studio background',
      productTypes: ['Slip On', 'Blind', 'Spectacle Blind', 'Plate Flanges as per Drawing'],
      productTo: '/products/category/plate-flanges',
    },
  ],
}

export const tradingDivision = {
  eyebrow: 'Premium Trading Division',
  title: 'Supplied By Us — Premium Trading Division',
  subtitle: 'To give our customers a complete solution under one roof, we also supply.',
  items: [
    {
      id: 'plates',
      name: 'Plate',
      image: platesImage,
      imageAlt: 'Stacks of stainless steel and mild steel plates on a clean studio background',
      productTypes: ['Boiler Quality Plates', 'MS Plates', 'SS Plates'],
      productTo: '/products/category/plates',
    },
    {
      id: 'round-bars',
      name: 'Round Bar',
      image: roundBarsImage,
      imageAlt: 'Bundle of solid stainless and bright steel round bars on a clean studio background',
      productTypes: ['SS Round Bar', 'CS Round Bar', 'Alloy Steel Round Bar', 'Bright Bar'],
      productTo: '/products/category/round-bars',
    },
    {
      id: 'pipes-tubes',
      name: 'Pipes & Tubes',
      image: pipesImage,
      imageAlt: 'Stack of stainless steel seamless round pipes on a clean studio background',
      productTypes: ['Seamless Pipes & Tubes', 'Welded Pipes & Tubes', 'ERW Pipes & Tubes', 'Boiler Tubes'],
      productTo: '/products/category/pipes-tubes',
    },
    {
      id: 'valves',
      name: 'Valves',
      image: valvesImage,
      imageAlt: 'Assorted stainless steel industrial valves on a clean studio background',
      productTypes: ['Ball Valve', 'Gate Valve', 'Globe Valve', 'Check Valve', 'Butterfly Valve'],
      productTo: '/products/category/valves',
    },
    {
      id: 'boiler-parts-accessories',
      name: 'Boiler Parts & Accessories',
      image: boilerPartsImage,
      imageAlt: 'Industrial boiler parts and accessories including tubes, flanges and fittings',
      productTypes: [],
      description:
        'Boiler Parts & Accessories are supplied through our Premium Trading Division. No individual products are listed until the company confirms them.',
      productTo: '/products/category/boiler-parts-accessories',
    },
  ],
}

export const qualityCompliance = {
  eyebrow: 'Quality & Compliance',
  title: 'Quality, Safety & Compliance',
  content:
    'Every IBR product is manufactured, tested and certified as per IBR norms, ensuring complete reliability for boiler, pressure and high-temperature applications.',
  image: qualityImage,
  imageAlt: 'Stack of finished stainless steel flanges with inspection tags on a rack',
  items: [
    {
      id: 'ibr-approved-manufacturing',
      icon: 'badge',
      title: 'IBR-Approved Manufacturing',
      description:
        'Manufacturing under Indian Boiler Regulations (IBR), where quality, safety and compliance are mandatory.',
    },
    {
      id: 'ibr-test-certificates',
      icon: 'certificate',
      title: 'IBR Test Certificates',
      description: 'IBR products are manufactured, tested and certified as per IBR norms.',
    },
    {
      id: 'material-test-certificates',
      icon: 'material',
      title: 'Material Test Certificates (MTC)',
      description: 'Material Test Certificates are provided for supplied materials.',
    },
    {
      id: 'third-party-inspection',
      icon: 'inspection',
      title: 'Third Party Inspection',
      description: 'Third Party Inspection is carried out as required.',
    },
    {
      id: 'tc-mtc-dispatch',
      icon: 'dispatch',
      title: 'TC / MTC With Every Dispatch',
      description: 'Test Certificates and Material Test Certificates accompany every dispatch.',
    },
  ],
}

export const clientDifferentiators = {
  eyebrow: 'Why Khizar',
  title: 'Why Khizar Is Different',
  items: [
    {
      id: 'ibr-certified-manufacturing',
      icon: 'badge',
      title: 'IBR Certified Manufacturing',
      description: 'Approved for boiler and pressure applications.',
    },
    {
      id: 'in-house-production',
      icon: 'factory',
      title: 'In-House Production',
      description: 'Better quality and better price.',
    },
    {
      id: 'complete-range',
      icon: 'layers',
      title: 'Complete Range',
      description: 'Manufacturing and supply in one place.',
    },
    {
      id: 'certificates',
      icon: 'file',
      title: 'TC / MTC With Every Dispatch',
      description: 'Test and material certificates with every dispatch.',
    },
    {
      id: 'packing-delivery',
      icon: 'truck',
      title: 'Export-Grade Packing',
      description: 'Export-grade packing and on-time delivery.',
    },
    {
      id: 'trusted-buyers',
      icon: 'users',
      title: 'Trusted By Industry',
      description: 'Trusted by boiler manufacturers, EPC and industrial buyers.',
    },
  ],
  statement:
    'From a single fitting to a full boiler package, Khizar Forge and Fittings delivers quality you can install with confidence.',
  tagline: 'Manufactured With Precision. Delivered With Trust.',
}

export const clientsLogos = {
  eyebrow: 'Clients',
  title: 'OUR VALUED CLIENTS',
  emptyState: {
    title: 'Client information will be updated soon.',
    description: 'Verified client names and logos will be listed here once they are available.',
  },
}

// Clients shown on the Clients page. Each entry needs: id, name and logo.
// Optional: logoAlt and category.
export const clients = [
  { id: 'hpcl', name: 'Hindustan Petroleum', logo: hpclLogo },
  { id: 'aryan-boilers', name: 'Aryan Boilers', logo: aryanLogo },
  { id: 'radiant-boilers', name: 'Radiant Boilers', logo: radiantLogo },
  { id: 'ibl-group', name: 'IBL Group of Companies', logo: iblLogo },
  { id: 'te', name: 'TE', logo: teLogo },
  { id: 'energypack', name: 'Energypack', logo: energypackLogo },
  { id: 'rd-therm', name: 'R & D Therm', logo: rdThermLogo },
  { id: 'hibachi', name: 'Hibachi Engineering Pvt. Ltd.', logo: hibachiLogo },
  { id: 'jai-hind', name: 'Jai Hind Welding and Boiler Repair Works', logo: jaiHindLogo },
  { id: 'lotus-boilers', name: 'Lotus Boilers & Pressure Vessels Pvt. Ltd.', logo: lotusLogo },
  { id: 'shiraz-group', name: 'Shiraz Group', logo: shirazLogo },
  { id: 'ross', name: 'Ross', logo: rossLogo },
  { id: 'balkrishna-boilers', name: 'Balkrishna Boilers Pvt. Ltd.', logo: balkrishnaLogo },
  { id: 'sun-boilers', name: 'Sun Boilers', logo: sunLogo },
]

export const clientsCta = {
  title: 'Looking for Reliable Industrial Piping Solutions?',
  description:
    'Connect with Khizar Forge and Fittings to discuss your piping component and industrial supply requirements.',
}
