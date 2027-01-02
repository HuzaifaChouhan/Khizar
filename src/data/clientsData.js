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

// Clients shown on the Clients page, in this order.
// To add one: put the logo in src/assets/images/clients/ and add a line below
// with its file name and the company name.
const logoFiles = import.meta.glob('../assets/images/clients/*', { eager: true, import: 'default' })

function client(file, name) {
  return { id: file, name, logo: logoFiles[`../assets/images/clients/${file}`] }
}

export const clients = [
  client('alfa-boilers.webp', 'Alfa Boilers Pvt. Ltd.'),
  client('hpcl.webp', 'Hindustan Petroleum'),
  client('aryan-boilers.webp', 'Aryan Boilers'),
  client('radiant-boilers.webp', 'Radiant Boilers'),
  client('ibl-group.webp', 'IBL Group of Companies'),
  client('te.webp', 'TE'),
  client('energypack.webp', 'Energypack'),
  client('rd-therm.webp', 'R & D Therm'),
  client('hibachi.webp', 'Hibachi Engineering Pvt. Ltd.'),
  client('jai-hind.webp', 'Jai Hind Welding and Boiler Repair Works'),
  client('lotus-boilers.webp', 'Lotus Boilers & Pressure Vessels Pvt. Ltd.'),
  client('shiraz-group.webp', 'Shiraz Group'),
  client('ross.webp', 'Ross'),
  client('balkrishna-boilers.webp', 'Balkrishna Boilers Pvt. Ltd.'),
  client('sun-boilers.webp', 'Sun Boilers'),
  client('bajaj-power-equipments.webp', 'Bajaj Power Equipments'),
  client('cbl.webp', 'CBL'),
  client('cethar-engineering.webp', 'Cethar Engineering'),
  client('dehu.webp', 'Dehu'),
  client('forbes-marshall.webp', 'Forbes Marshall'),
  client('chintamani-engineering-industries.webp', 'Chintamani Engineering Industries'),
  client('industrial-boilers-ltd.webp', 'Industrial Boilers Ltd.'),
  client('igema.webp', 'IGEMA'),
  client('isaac-boilers.webp', 'Isaac Boilers'),
  client('lloyds-engineering-works.webp', 'Lloyds Engineering Works'),
  client('leser.webp', 'LESER'),
  client('isgec.webp', 'ISGEC'),
  client('maxima.webp', 'Maxima'),
  client('me-energy.webp', 'ME Energy'),
  client('mtc.webp', 'MTC'),
  client('client-gear-m.webp', ''),
  client('mukund-boilers.webp', 'Mukund Boilers'),
  client('privilege-biksons-boilers.webp', 'Privilege Biksons Boilers'),
  client('p-r-engineering-works.webp', 'P. R. Engineering Works'),
  client('rakhoh-industries.webp', 'Rakhoh Industries'),
  client('shree-laxmi-technowell.webp', 'Shree-Laxmi Technowell'),
  client('sgm-boilers.webp', 'SGM Boilers'),
  client('super-steamboiler.webp', 'Super Steamboiler'),
  client('tkil-industries.webp', 'TKIL Industries'),
  client('thermax.webp', 'Thermax'),
  client('trust-well-engineers.webp', 'Trust Well Engineers'),
  client('forbes-vyncke.webp', 'Forbes Vyncke'),
  client('tpp-boilers.webp', 'TPP Boilers'),
  client('vr-boilers.webp', 'VR Boilers'),
  client('ntpc.webp', 'NTPC'),
  client('bpscl.webp', 'BPSCL'),
  client('cesc.webp', 'CESC'),
  client('nspcl.webp', 'NSPCL'),
  client('mahagenco.webp', 'Mahagenco'),
  client('inland-ash-products.webp', 'Inland Ash Products'),
  client('cseb.webp', 'CSEB'),
  client('tata-power.webp', 'Tata Power'),
  client('wbpdcl.webp', 'WBPDCL'),
  client('torrent-power.webp', 'Torrent Power'),
  client('kalpataru-power-transmission.webp', 'Kalpataru Power Transmission'),
  client('shreeji-group.webp', 'Shreeji Group'),
  client('jsw-energy.webp', 'JSW Energy'),
  client('shalivahana-green-energy.webp', 'Shalivahana Green Energy'),
  client('nava-bharat-ventures.webp', 'Nava Bharat Ventures'),
  client('jsw.webp', 'JSW'),
  client('sree-metaliks.webp', 'Sree Metaliks'),
  client('sail.webp', 'SAIL'),
  client('sunflag-steel.webp', 'Sunflag Steel'),
  client('uttam.webp', 'Uttam'),
  client('bhilai-steel-plant.webp', 'Bhilai Steel Plant'),
  client('minera.webp', 'Minera'),
  client('posco-maharashtra.webp', 'POSCO Maharashtra'),
  client('jindal-steel.webp', 'Jindal Steel'),
  client('bhushan-power-steel.webp', 'Bhushan Power & Steel'),
  client('shyam-metalics.webp', 'Shyam Metalics'),
  client('lloyds-metals.webp', 'Lloyds Metals'),
  client('essar.webp', 'Essar'),
  client('msp.webp', 'MSP'),
  client('srikalahasthi-pipes.webp', 'Srikalahasthi Pipes'),
  client('shree-cement.webp', 'Shree Cement'),
  client('ultratech-cement.webp', 'UltraTech Cement'),
  client('dalmia-bharat-cement.webp', 'Dalmia Bharat Cement'),
  client('vicat.webp', 'Vicat'),
  client('jk-cement.webp', 'JK Cement'),
  client('ambuja-cement.webp', 'Ambuja Cement'),
  client('acc.webp', 'ACC'),
  client('amrit-cement.webp', 'Amrit Cement'),
  client('shree-digvijay-cement.webp', 'Shree Digvijay Cement'),
  client('parasakti-cement.webp', 'Parasakti Cement'),
  client('adhunik.webp', 'Adhunik'),
  client('century-cement.webp', 'Century Cement'),
  client('gail.webp', 'GAIL'),
  client('indianoil.webp', 'IndianOil'),
  client('kesoram-rayon.webp', 'Kesoram Rayon'),
  client('grasim.webp', 'Grasim'),
  client('raymond.webp', 'Raymond'),
  client('astron-paper.webp', 'Astron Paper'),
  client('bilt.webp', 'BILT'),
  client('international-paper.webp', 'International Paper'),
  client('jk-paper.webp', 'JK Paper'),
  client('daman-ganga-group.webp', 'Daman Ganga Group'),
  client('godavari-pulp-and-paper-mills.webp', 'Godavari Pulp and Paper Mills'),
  client('vedanta.webp', 'Vedanta'),
  client('hindustan-zinc.webp', 'Hindustan Zinc'),
  client('saint-gobain.webp', 'Saint-Gobain'),
  client('patanjali.webp', 'Patanjali'),
  client('himatsingka.webp', 'Himatsingka'),
  client('jai-balaji-group.webp', 'Jai Balaji Group'),
  client('jk-tyre.webp', 'JK Tyre'),
  client('meghmani-finechem.webp', 'Meghmani Finechem'),
  client('gnfc.webp', 'GNFC'),
  client('pacl.webp', 'PACL'),
  client('jubilant-life-sciences.webp', 'Jubilant Life Sciences'),
  client('aarti-industries.webp', 'Aarti Industries'),
  client('ub-group.webp', 'UB Group'),
  client('hindalco.webp', 'Hindalco'),
  client('jaypee-group.webp', 'Jaypee Group'),
  client('s-r-rungta-group.webp', 'S R Rungta Group'),
  client('b-k-birla-group.webp', 'B K Birla Group'),
  client('bhel.webp', 'BHEL'),
  client('praj.webp', 'Praj'),
  client('ipca.webp', 'Ipca'),
  client('acb-india.webp', 'ACB (India)'),
  client('ceat.webp', 'CEAT'),
  client('laxmi-organic-industries.webp', 'Laxmi Organic Industries'),
  client('privi-speciality-chemicals.webp', 'Privi Speciality Chemicals'),
]

export const clientsCta = {
  title: 'Looking for Reliable Industrial Piping Solutions?',
  description:
    'Connect with Khizar Forge and Fittings to discuss your piping component and industrial supply requirements.',
}
