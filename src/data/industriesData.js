import heroImage from '../assets/images/decor/industries-hero.jpg'
import powerImage from '../assets/images/decor/industries-application-1.jpg'
import oilGasImage from '../assets/images/industries/oil-gas.jpg'
import chemicalImage from '../assets/images/decor/industries-application-2.jpg'
import sugarImage from '../assets/images/industries/sector-sugar-distillery.jpg'
import fertilizerImage from '../assets/images/industries/sector-fertilizer.jpg'
import manufacturingImage from '../assets/images/industries/manufacturing.jpg'
import epcImage from '../assets/images/decor/industries-sector-1.jpg'
import pharmaImage from '../assets/images/industries/sector-pharma.jpg'

// General industrial application content only. No client names, project
// references or company-specific sector claims are made here.

export const industriesHero = {
  eyebrow: 'Industrial Applications',
  title: 'Supporting Industries With Precision-Engineered Piping Solutions',
  description:
    'Dependable piping components, fittings, flanges and flow-control products for boiler, pressure, piping and process applications.',
  image: heroImage,
  imageAlt: 'Industrial process plant with steel pipe racks and towers lit at dusk',
  ctaLabel: 'Explore Industries',
  ctaTarget: 'industries-we-support',
}

export const industriesIntro = {
  eyebrow: 'Overview',
  title: 'Industries Served',
  paragraphs: [
    'Industrial operations rely on dependable piping components, fittings, flanges, and flow-control products to support efficient and reliable systems. Khizar Forge and Fittings offers a range of industrial products relevant to boiler, pressure, piping, and process applications.',
    'Our product range includes buttweld fittings, socket weld fittings, threaded fittings, forged flanges, plate flanges, pipes, tubes, valves, and boiler-related products. These product categories are relevant to a wide range of industrial sectors.',
  ],
  productRange: [
    { label: 'Buttweld Fittings', to: '/products/category/buttweld-fittings' },
    { label: 'Socket Weld Fittings', to: '/products/category/socket-weld-fittings' },
    { label: 'Threaded Fittings', to: '/products/category/threaded-fittings' },
    { label: 'Forged Flanges', to: '/products/category/forged-flanges' },
    { label: 'Plate Flanges', to: '/products/category/plate-flanges' },
    { label: 'Forged Fittings', to: '/products/category/forged-fittings' },
    { label: 'Pipes & Tubes', to: '/products/category/pipes-tubes' },
    { label: 'Valves', to: '/products/category/valves' },
    { label: 'Boiler Parts & Accessories', to: '/products/category/boiler-parts-accessories' },
  ],
  note: 'Product categories are shown for general relevance. Final suitability depends on the required material, design and operating conditions.',
}

export const industryShowcase = {
  eyebrow: 'Sectors We Serve',
  title: 'Industries We Support',
  subtitle:
    'Explore the industrial sectors where piping components, fittings, flanges, valves, and boiler-related products are commonly used.',
  note: 'Industry cards describe general areas of application. They do not represent confirmed clients, projects, or sector-specific product approvals.',
  items: [
    {
      id: 'power-generation',
      title: 'Power Generation & Energy',
      description:
        'Power generation facilities rely on piping systems and pressure-related components for steam, water, and other industrial services.',
      image: powerImage,
      imageAlt: 'Power plant boiler area with large steel pipes, valves and flanges',
      applications: [
        {
          title: 'Steam piping systems',
          detail: 'Piping components for steam distribution and related boiler services.',
        },
        {
          title: 'Boiler-related installations',
          detail: 'Fittings, flanges and boiler-related categories for boiler piping connections.',
        },
        {
          title: 'Power plant piping',
          detail: 'Components for utility and process piping within power generation plants.',
        },
        {
          title: 'High-temperature process systems',
          detail: 'Products selected according to the temperature and design requirements of the system.',
        },
      ],
    },
    {
      id: 'oil-gas',
      title: 'Oil & Gas',
      description:
        'Oil and gas facilities use a wide range of piping components and flow-control products throughout processing and transportation systems.',
      image: oilGasImage,
      imageAlt: 'Oil refinery towers and pipe racks lit at dusk',
      applications: [
        {
          title: 'Industrial process piping',
          detail: 'Piping components for process lines within oil and gas facilities.',
        },
        {
          title: 'Refinery piping systems',
          detail: 'Fittings, flanges and valves relevant to refinery piping networks.',
        },
        {
          title: 'Gas processing facilities',
          detail: 'Piping and flow-control categories for gas processing operations.',
        },
        {
          title: 'Equipment connections',
          detail: 'Flanges, fittings and pipes for connecting process equipment.',
        },
      ],
    },
    {
      id: 'chemical-petrochemical',
      title: 'Chemical & Petrochemical',
      description:
        'Chemical and petrochemical facilities require piping components suited to their process requirements and operating conditions.',
      image: chemicalImage,
      imageAlt: 'Stainless steel process piping with flanges and valves at a chemical plant',
      applications: [
        {
          title: 'Chemical process piping',
          detail: 'Piping components for chemical process lines and plant systems.',
        },
        {
          title: 'Petrochemical installations',
          detail: 'Fittings, flanges and valves relevant to petrochemical plant piping.',
        },
        {
          title: 'Plant utility piping',
          detail: 'Piping categories for utility and service lines within the plant.',
        },
        {
          title: 'Equipment connections',
          detail: 'Flanges and fittings for process equipment interfaces.',
        },
      ],
    },
    {
      id: 'sugar-distillery',
      title: 'Sugar & Distillery',
      description:
        'Sugar mills and distilleries commonly use steam, water, and process piping systems throughout their manufacturing operations.',
      image: sugarImage,
      imageAlt: 'Sugar mill and distillery plant with steam pipes, boiler house and chimneys',
      applications: [
        {
          title: 'Steam distribution',
          detail: 'Piping components for steam lines in mills and distilleries.',
        },
        {
          title: 'Boiler piping',
          detail: 'Fittings, flanges and boiler-related categories for boiler installations.',
        },
        {
          title: 'Process piping',
          detail: 'Piping components for process and utility lines.',
        },
        {
          title: 'Industrial utility systems',
          detail: 'Products relevant to plant water, steam and utility systems.',
        },
      ],
    },
    {
      id: 'fertilizer',
      title: 'Fertilizer Industry',
      description:
        'Fertilizer production facilities use industrial piping networks to support process operations, utilities, and equipment connections.',
      image: fertilizerImage,
      imageAlt: 'Fertilizer manufacturing plant with storage tanks, process towers and pipe racks',
      applications: [
        {
          title: 'Process piping',
          detail: 'Piping components for process lines in fertilizer plants.',
        },
        {
          title: 'Industrial utility systems',
          detail: 'Product categories for utility piping and plant services.',
        },
        {
          title: 'Equipment connections',
          detail: 'Flanges, fittings and pipes for equipment interfaces.',
        },
        {
          title: 'Plant piping networks',
          detail: 'Components for plant-wide piping and distribution systems.',
        },
      ],
    },
    {
      id: 'heavy-engineering',
      title: 'Heavy Engineering & Manufacturing',
      description:
        'Heavy engineering and manufacturing facilities use piping components in industrial equipment, fabrication projects, and production systems.',
      image: manufacturingImage,
      imageAlt: 'Automated CNC machining floor inside a heavy engineering manufacturing facility',
      applications: [
        {
          title: 'Industrial fabrication',
          detail: 'Fittings, plates and bars relevant to fabrication work.',
        },
        {
          title: 'Equipment assembly',
          detail: 'Piping components for equipment build and assembly.',
        },
        {
          title: 'Manufacturing plant piping',
          detail: 'Components for in-plant piping and utility networks.',
        },
        {
          title: 'Engineering projects',
          detail: 'Product categories for general engineering and manufacturing needs.',
        },
      ],
    },
    {
      id: 'epc-infrastructure',
      title: 'EPC Contractors & Infrastructure',
      description:
        'Engineering, Procurement, and Construction contractors use piping components and related products in industrial project development and installation.',
      image: epcImage,
      imageAlt: 'Steel structure and piping works at an industrial construction project with cranes',
      applications: [
        {
          title: 'Industrial piping projects',
          detail: 'Piping components for project-based installation work.',
        },
        {
          title: 'Boiler installation projects',
          detail: 'Fittings, flanges and boiler-related categories for boiler projects.',
        },
        {
          title: 'Plant construction',
          detail: 'Products relevant to plant construction and infrastructure piping.',
        },
        {
          title: 'Equipment installation',
          detail: 'Flanges and fittings for equipment connections during installation.',
        },
      ],
    },
    {
      id: 'pharmaceutical-process',
      title: 'Pharmaceutical & Process Industries',
      description:
        'Pharmaceutical and process manufacturing facilities use piping and utility systems to support their production environments.',
      image: pharmaImage,
      imageAlt: 'Clean pharmaceutical production area with stainless steel tanks and process piping',
      applications: [
        {
          title: 'Utility piping',
          detail: 'Piping categories for utility lines in process facilities.',
        },
        {
          title: 'Process equipment connections',
          detail: 'Flanges and fittings for process equipment interfaces.',
        },
        {
          title: 'Industrial water systems',
          detail: 'Pipes, tubes and valves for water and utility systems.',
        },
        {
          title: 'Manufacturing infrastructure',
          detail: 'Piping components for plant infrastructure and services.',
        },
      ],
    },
  ],
}

export const industrySectors = {
  eyebrow: 'Sector Overview',
  title: 'Industry Sectors',
  subtitle:
    'Industrial sectors differ in their operating environments, equipment requirements, and piping applications.',
  groups: [
    {
      id: 'energy-power',
      title: 'Energy & Power Sector',
      icon: 'zap',
      description:
        'Piping and boiler-related categories for power generation and thermal plant environments.',
      items: ['Power Generation', 'Thermal Power Plants', 'Boiler Systems', 'Captive Power Plants'],
    },
    {
      id: 'oil-gas-process',
      title: 'Oil, Gas & Process Sector',
      icon: 'flame',
      description:
        'Process piping, flow-control and connection categories for hydrocarbon and chemical processing.',
      items: ['Oil & Gas', 'Refineries', 'Petrochemical Plants', 'Chemical Processing'],
    },
    {
      id: 'manufacturing-engineering',
      title: 'Manufacturing & Engineering Sector',
      icon: 'factory',
      description:
        'Fittings, flanges, plates and bars relevant to fabrication and equipment manufacturing.',
      items: ['Heavy Engineering', 'Industrial Manufacturing', 'Fabrication', 'Equipment Manufacturing'],
    },
    {
      id: 'industrial-utilities',
      title: 'Industrial Utilities Sector',
      icon: 'droplets',
      description:
        'Piping and utility categories for plant services across process industries.',
      items: [
        'Sugar & Distillery',
        'Fertilizer Plants',
        'Pharmaceutical Process Facilities',
        'Industrial Utility Systems',
      ],
    },
  ],
}

export const applications = {
  eyebrow: 'Where Products Are Used',
  title: 'Industrial Applications',
  subtitle:
    'Piping components and industrial products are used in a variety of systems depending on material, design, specifications, and operating conditions.',
  note: 'This mapping is illustrative and does not imply that every product is suitable for every operating condition. Actual suitability depends on the required material, specifications, pressure, temperature, design, and applicable standards.',
  items: [
    {
      id: 'boiler-steam',
      title: 'Boiler & Steam Piping Systems',
      description:
        'Product categories relevant to boiler installations, steam lines and related piping systems.',
      products: [
        { label: 'Buttweld Fittings', to: '/products/category/buttweld-fittings' },
        { label: 'Flanges', to: '/products#product-catalogue' },
        { label: 'Boiler Parts & Accessories', to: '/products/category/boiler-parts-accessories' },
      ],
    },
    {
      id: 'process-piping',
      title: 'Industrial Process Piping',
      description:
        'Piping, fitting and flow-control categories used in industrial process lines.',
      products: [
        { label: 'Buttweld Fittings', to: '/products/category/buttweld-fittings' },
        { label: 'Pipes & Tubes', to: '/products/category/pipes-tubes' },
        { label: 'Valves', to: '/products/category/valves' },
      ],
    },
    {
      id: 'pressure-piping',
      title: 'Pressure-Related Piping Applications',
      description:
        'Categories relevant to pressure-related piping, selected according to system design and operating conditions.',
      products: [
        { label: 'Forged Fittings', to: '/products/category/forged-fittings' },
        { label: 'Forged Flanges', to: '/products/category/forged-flanges' },
        { label: 'Socket Weld Fittings', to: '/products/category/socket-weld-fittings' },
      ],
    },
    {
      id: 'plant-utility',
      title: 'Plant Utility Piping',
      description: 'Piping and flow-control products for steam, water and utility services within a plant.',
      products: [
        { label: 'Threaded Fittings', to: '/products/category/threaded-fittings' },
        { label: 'Pipes & Tubes', to: '/products/category/pipes-tubes' },
        { label: 'Valves', to: '/products/category/valves' },
      ],
    },
    {
      id: 'equipment-connections',
      title: 'Equipment Connections',
      description: 'Flanges, fittings and pipes for connecting equipment to piping systems.',
      products: [
        { label: 'Flanges', to: '/products#product-catalogue' },
        { label: 'Forged Fittings', to: '/products/category/forged-fittings' },
        { label: 'Pipes & Tubes', to: '/products/category/pipes-tubes' },
      ],
    },
    {
      id: 'fluid-handling',
      title: 'Industrial Fluid Handling Systems',
      description: 'Piping and valve categories relevant to fluid handling and transfer systems.',
      products: [
        { label: 'Valves', to: '/products/category/valves' },
        { label: 'Fittings', to: '/products#product-catalogue' },
        { label: 'Pipes & Tubes', to: '/products/category/pipes-tubes' },
      ],
    },
    {
      id: 'manufacturing-piping',
      title: 'Manufacturing Plant Piping',
      description: 'Fittings, flanges and valves for in-plant piping and production services.',
      products: [
        { label: 'Buttweld Fittings', to: '/products/category/buttweld-fittings' },
        { label: 'Flanges', to: '/products#product-catalogue' },
        { label: 'Valves', to: '/products/category/valves' },
      ],
    },
    {
      id: 'fabrication-projects',
      title: 'Industrial Fabrication Projects',
      description: 'Flanges, fittings and raw material categories relevant to fabrication work.',
      products: [
        { label: 'Plate Flanges', to: '/products/category/plate-flanges' },
        { label: 'Forged Fittings', to: '/products/category/forged-fittings' },
        { label: 'Round Bars', to: '/products/category/round-bars' },
      ],
    },
  ],
}

export const industrySolutions = {
  eyebrow: 'Product-Based Solutions',
  title: 'Industrial Solutions',
  subtitle: 'Explore product categories relevant to different industrial piping and equipment requirements.',
  note: 'Product categories are shown for general relevance. Final suitability depends on the required material, design and operating conditions.',
  items: [
    {
      id: 'boiler-steam-components',
      title: 'Boiler & Steam System Components',
      icon: 'flame',
      description: 'Product categories relevant to boiler-related installations and steam piping systems.',
      products: [
        { label: 'Buttweld Fittings', to: '/products/category/buttweld-fittings' },
        { label: 'Flanges', to: '/products#product-catalogue' },
        { label: 'Boiler Parts & Accessories', to: '/products/category/boiler-parts-accessories' },
      ],
    },
    {
      id: 'industrial-piping-components',
      title: 'Industrial Piping Components',
      icon: 'layers',
      description:
        'Piping component categories used in industrial piping networks and equipment connections.',
      products: [
        { label: 'Buttweld Fittings', to: '/products/category/buttweld-fittings' },
        { label: 'Socket Weld Fittings', to: '/products/category/socket-weld-fittings' },
        { label: 'Threaded Fittings', to: '/products/category/threaded-fittings' },
      ],
    },
    {
      id: 'flange-connection',
      title: 'Flange & Connection Solutions',
      icon: 'wrench',
      description:
        'Flange categories relevant to piping connections and industrial equipment interfaces.',
      products: [
        { label: 'Forged Flanges', to: '/products/category/forged-flanges' },
        { label: 'Plate Flanges', to: '/products/category/plate-flanges' },
      ],
    },
    {
      id: 'flow-control',
      title: 'Industrial Flow-Control Products',
      icon: 'gauge',
      description: 'Flow-control product categories used in industrial piping and fluid-handling systems.',
      products: [{ label: 'Valves', to: '/products/category/valves' }],
    },
    {
      id: 'pipes-tubes-materials',
      title: 'Pipes, Tubes & Material Supply',
      icon: 'package',
      description:
        'Industrial material categories relevant to fabrication, piping, and manufacturing requirements.',
      products: [
        { label: 'Pipes & Tubes', to: '/products/category/pipes-tubes' },
        { label: 'Round Bars', to: '/products/category/round-bars' },
        { label: 'Plates', to: '/products/category/plates' },
      ],
    },
  ],
}

export const additionalIndustryInfo = {
  eyebrow: 'Selection Guidance',
  title: 'Understanding Industrial Piping Requirements',
  subtitle: 'Several factors affect the selection of piping components for an industrial application.',
  items: [
    {
      id: 'material-selection',
      icon: 'layers',
      title: 'Material Selection',
      description:
        'Material selection depends on the application, operating conditions and required specifications. Material grades are confirmed against each requirement.',
    },
    {
      id: 'pressure-temperature',
      icon: 'thermometer',
      title: 'Pressure & Temperature Requirements',
      description:
        'Piping components must be selected according to the operating pressure and temperature of the intended system.',
    },
    {
      id: 'standards-specifications',
      icon: 'clipboard',
      title: 'Standards & Specifications',
      description:
        'Applicable product standards and specifications depend on the project and its technical requirements. These are confirmed for each requirement.',
    },
    {
      id: 'quality-documentation',
      icon: 'filecheck',
      title: 'Quality Documentation',
      description:
        'Documentation can include IBR Test Certificates for applicable IBR items, Material Test Certificates (MTC), and Third-Party Inspection where required.',
    },
    {
      id: 'application-suitability',
      icon: 'shield',
      title: 'Industrial Application Suitability',
      description:
        'Final product suitability must be evaluated according to the application and its technical requirements.',
    },
  ],
  disclaimer:
    'Product selection must be confirmed against the application, material, pressure, temperature, design and applicable standards.',
}

export const industriesCta = {
  eyebrow: 'Industry Enquiry',
  title: 'Looking for Piping Components for Your Industrial Requirements?',
  description:
    'Explore our product range or contact our team to discuss your industrial product requirements.',
  actions: [
    { label: 'Explore Products', to: '/products', style: 'gold' },
    { label: 'Request a Quote', to: '/quote', style: 'outline' },
    { label: 'Contact Us', to: '/contact', style: 'outline' },
  ],
}
