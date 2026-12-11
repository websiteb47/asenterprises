export type BrandSlug = "sabar" | "samudra" | "sabarplast";

export type CategorySlug =
  | "water-motors"
  | "submersible-pumps"
  | "monoblock-pumps"
  | "self-priming-monoblock"
  | "slow-speed-monoblock"
  | "hdpe-pipes"
  | "ss-nipples"
  | "panel-boards";

export interface Brand {
  slug: BrandSlug;
  name: string;
  tagline: string;
  description: string;
  logo: string;
  categorySlugs: CategorySlug[];
  highlights: string[];
}

export interface Category {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  image: string;
  typicalUsers: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  slug: string;
  name: string;
  brandSlug: BrandSlug;
  brandName: string;
  categorySlug: CategorySlug;
  categoryName: string;
  modelNumber: string;
  horsepower: string | null;
  voltage: string;
  phase: "Single Phase" | "Three Phase" | "Single / Three Phase" | "Not Applicable";
  powerRating: string;
  shortDescription: string;
  description: string;
  image: string;
  imageAlt: string;
  availability: string;
  priceDisplay: string;
  specsConfirmed: boolean;
  specifications: ProductSpec[];
  applications: string[];
  featured?: boolean;
}

export const BRANDS: Brand[] = [
  {
    slug: "sabar",
    name: "Sabar",
    tagline: "Pumps, Motors & Cables",
    description:
      "Sabar offers a wide range of water motors, submersible pumps, monoblock units, and electrical pumping solutions suited for agricultural, domestic, and commercial water supply.",
    logo: "/images/brands/sabar.svg",
    categorySlugs: [
      "water-motors",
      "submersible-pumps",
      "monoblock-pumps",
      "self-priming-monoblock",
      "slow-speed-monoblock",
      "panel-boards",
    ],
    highlights: [
      "Borewell submersible pumps and openwell solutions",
      "Single-phase and three-phase monoblock water motors",
      "Control panels and motor protection accessories",
    ],
  },
  {
    slug: "samudra",
    name: "Samudra",
    tagline: "Pumping Solutions",
    description:
      "Samudra provides reliable pumping solutions engineered for borewell extraction, residential pressure boosting, farm irrigation, and continuous water transfer.",
    logo: "/images/brands/samudra.svg",
    categorySlugs: [
      "submersible-pumps",
      "monoblock-pumps",
      "self-priming-monoblock",
      "water-motors",
      "panel-boards",
    ],
    highlights: [
      "Agricultural and domestic borewell submersible sets",
      "Centrifugal and self-priming surface pump units",
      "Built for steady discharge across Guntur water conditions",
    ],
  },
  {
    slug: "sabarplast",
    name: "Sabarplast",
    tagline: "Pipes & Fittings",
    description:
      "Sabarplast supplies durable HDPE piping systems, column pipes, and precision pump fittings designed for leak-resistant agricultural irrigation and borewell installations.",
    logo: "/images/brands/sabarplast.svg",
    categorySlugs: ["hdpe-pipes", "ss-nipples"],
    highlights: [
      "Flexible and high-pressure HDPE pipes for farm & borewell lines",
      "Corrosion-resistant SS nipples and threaded pipe fittings",
      "Compatible with submersible and surface pump installations",
    ],
  },
];

export const CATEGORIES: Category[] = [
  {
    slug: "water-motors",
    name: "Water Motors",
    shortName: "Water Motors",
    description: "Water motors for domestic, agricultural, and commercial applications.",
    image: "/images/products/water-motor.jpg",
    typicalUsers: "Homeowners, Farmers, Workshops",
  },
  {
    slug: "submersible-pumps",
    name: "Submersible Pumps",
    shortName: "Submersible",
    description: "Pumps designed for deep borewell, openwell, and submerged water pumping.",
    image: "/images/products/submersible-pump.jpg",
    typicalUsers: "Borewell Users, Farmers, Apartments",
  },
  {
    slug: "monoblock-pumps",
    name: "Monoblock Pumps",
    shortName: "Monoblock",
    description: "Centrifugal monoblock water pumps for high discharge and steady head.",
    image: "/images/products/monoblock-pump.jpg",
    typicalUsers: "Agriculture, Commercial Buildings, Irrigation",
  },
  {
    slug: "self-priming-monoblock",
    name: "Self-Priming Monoblock",
    shortName: "Self-Priming",
    description: "Compact self-priming pump models ideal for overhead tanks and domestic supply.",
    image: "/images/products/self-priming-pump.jpg",
    typicalUsers: "Homeowners, Plumbers, Small Commercial",
  },
  {
    slug: "slow-speed-monoblock",
    name: "Slow Speed Monoblock",
    shortName: "Slow Speed",
    description: "Heavy-duty slow-speed monoblock pumps for continuous agricultural duty.",
    image: "/images/products/slow-speed-monoblock.jpg",
    typicalUsers: "Farmers, Agricultural Irrigation",
  },
  {
    slug: "hdpe-pipes",
    name: "HDPE Pipes",
    shortName: "HDPE Pipes",
    description: "High-density polyethylene pipes for water distribution and borewell lines.",
    image: "/images/products/hdpe-pipes.jpg",
    typicalUsers: "Farmers, Plumbers, Contractors",
  },
  {
    slug: "ss-nipples",
    name: "SS Nipples",
    shortName: "SS Nipples",
    description: "Stainless steel nipples and threaded fittings for rust-free pump connections.",
    image: "/images/products/ss-nipples.jpg",
    typicalUsers: "Pump Technicians, Plumbers, Borewell Installers",
  },
  {
    slug: "panel-boards",
    name: "Panel Boards",
    shortName: "Panel Boards",
    description: "Pump control panel boards with metering, overload protection, and starters.",
    image: "/images/products/panel-board.jpg",
    typicalUsers: "Electricians, Pump Technicians, Farmers",
  },
];

export const PRODUCTS: Product[] = [
  {
    slug: "sabar-v4-borewell-submersible-pump",
    name: "Sabar V4 Borewell Submersible Pump Set",
    brandSlug: "sabar",
    brandName: "Sabar",
    categorySlug: "submersible-pumps",
    categoryName: "Submersible Pumps",
    modelNumber: "SBR-V4 (Model on Enquiry)",
    horsepower: "1.0 HP – 5.0 HP Range",
    voltage: "220V / 415V (Variant Dependent)",
    phase: "Single / Three Phase",
    powerRating: "0.75 kW – 3.7 kW",
    shortDescription:
      "100mm (4-inch) borewell submersible pump set available in single and three-phase variants for domestic and agricultural water lifting.",
    description:
      "Designed for 4-inch borewells, Sabar V4 Submersible Pump sets are supplied across multiple HP and stage configurations depending on borewell depth and required discharge. Exact model number, stage count, and current pricing are confirmed at the counter or on WhatsApp.",
    image: "/images/products/submersible-pump.jpg",
    imageAlt: "Sabar V4 stainless steel borewell submersible pump with flat cable",
    availability: "Available — Confirm HP & Stage Variant",
    priceDisplay: "Price on Enquiry",
    specsConfirmed: false,
    featured: true,
    specifications: [
      { label: "Borewell Size", value: "100 mm (4 Inch) nominal" },
      { label: "HP Options", value: "1.0 HP to 5.0 HP (Enquire for exact model)" },
      { label: "Power Supply", value: "Single Phase (220V) / Three Phase (415V)" },
      { label: "Frequency", value: "50 Hz" },
      { label: "Construction", value: "Stainless steel pump sleeve (variant dependent)" },
      { label: "Price & Stock", value: "Confirmed on enquiry" },
    ],
    applications: [
      "Residential & apartment borewells",
      "Small to medium agricultural irrigation",
      "Overhead tank filling",
    ],
  },
  {
    slug: "samudra-v6-deep-well-submersible-pump",
    name: "Samudra V6 Deep Well Submersible Pump",
    brandSlug: "samudra",
    brandName: "Samudra",
    categorySlug: "submersible-pumps",
    categoryName: "Submersible Pumps",
    modelNumber: "SMD-V6 (Model on Enquiry)",
    horsepower: "3.0 HP – 10.0 HP Range",
    voltage: "380V – 415V AC",
    phase: "Three Phase",
    powerRating: "2.2 kW – 7.5 kW",
    shortDescription:
      "6-inch deep borewell submersible pump built for agricultural fields and high-head water extraction.",
    description:
      "Samudra V6 Submersible Pumps support deep borewell installations requiring steady high-head water delivery. Multiple stage options are stocked or arranged based on bore depth and pipe size. Contact AS Enterprises for exact model selection.",
    image: "/images/products/submersible-pump.jpg",
    imageAlt: "Samudra V6 deep well three-phase submersible pump",
    availability: "Available — Confirm Bore Depth & HP",
    priceDisplay: "Price on Enquiry",
    specsConfirmed: false,
    featured: true,
    specifications: [
      { label: "Borewell Size", value: "150 mm (6 Inch) nominal" },
      { label: "HP Options", value: "3.0 HP to 10.0 HP (Enquire for exact model)" },
      { label: "Power Supply", value: "Three Phase, 380V – 415V, 50 Hz" },
      { label: "Application Duty", value: "Agricultural & commercial borewells" },
      { label: "Cooling Type", value: "Water-filled / Oil-cooled (per model)" },
      { label: "Price & Stock", value: "Confirmed on enquiry" },
    ],
    applications: [
      "Agricultural farm borewells",
      "Commercial water supply",
      "High-head irrigation lines",
    ],
  },
  {
    slug: "sabar-centrifugal-monoblock-pump",
    name: "Sabar Centrifugal Monoblock Water Pump",
    brandSlug: "sabar",
    brandName: "Sabar",
    categorySlug: "monoblock-pumps",
    categoryName: "Monoblock Pumps",
    modelNumber: "SBR-MB (Model on Enquiry)",
    horsepower: "1.0 HP – 5.0 HP Range",
    voltage: "220V / 415V",
    phase: "Single / Three Phase",
    powerRating: "0.75 kW – 3.7 kW",
    shortDescription:
      "Surface centrifugal monoblock pump for openwells, sumps, farm canals, and commercial water transfer.",
    description:
      "Sabar Centrifugal Monoblock Pumps combine motor and pump on a compact common shaft for reliable surface water pumping. Ideal for sump lifting, farm irrigation, and construction water supply in Guntur and surrounding areas.",
    image: "/images/products/monoblock-pump.jpg",
    imageAlt: "Sabar centrifugal monoblock water pump in navy blue finish",
    availability: "Available — Enquire for Model & Price",
    priceDisplay: "Price on Enquiry",
    specsConfirmed: false,
    featured: true,
    specifications: [
      { label: "Pump Type", value: "Centrifugal Monoblock (Surface)" },
      { label: "HP Range", value: "1.0 HP to 5.0 HP (variant dependent)" },
      { label: "Phase", value: "Single Phase / Three Phase" },
      { label: "Voltage", value: "220V (1-Ph) / 415V (3-Ph), 50 Hz" },
      { label: "Suction / Delivery", value: "Confirmed by HP model" },
      { label: "Price & Stock", value: "Confirmed on enquiry" },
    ],
    applications: [
      "Openwell & sump water lifting",
      "Garden & farm irrigation",
      "Commercial & construction water supply",
    ],
  },
  {
    slug: "samudra-heavy-duty-monoblock-pump",
    name: "Samudra Heavy-Duty Monoblock Pump",
    brandSlug: "samudra",
    brandName: "Samudra",
    categorySlug: "monoblock-pumps",
    categoryName: "Monoblock Pumps",
    modelNumber: "SMD-MB (Model on Enquiry)",
    horsepower: "2.0 HP – 7.5 HP Range",
    voltage: "415V AC",
    phase: "Three Phase",
    powerRating: "1.5 kW – 5.5 kW",
    shortDescription:
      "High-discharge centrifugal monoblock unit suited for continuous agricultural and commercial pumping.",
    description:
      "Samudra Heavy-Duty Monoblock Pumps are built for strong discharge capacity from canals, sumps, and storage tanks. Contact AS Enterprises with your suction head and delivery distance for exact model matching.",
    image: "/images/products/monoblock-pump.jpg",
    imageAlt: "Samudra heavy-duty centrifugal monoblock pump",
    availability: "Available — Enquire for Stock",
    priceDisplay: "Price on Enquiry",
    specsConfirmed: false,
    specifications: [
      { label: "Pump Type", value: "High-Discharge Centrifugal Monoblock" },
      { label: "HP Range", value: "2.0 HP to 7.5 HP (variant dependent)" },
      { label: "Phase", value: "Three Phase (415V, 50 Hz)" },
      { label: "Mounting", value: "Rigid cast-iron base frame" },
      { label: "Price & Stock", value: "Confirmed on enquiry" },
    ],
    applications: [
      "Agricultural flood & drip irrigation",
      "Large sumps & water tankers",
      "Commercial buildings",
    ],
  },
  {
    slug: "sabar-self-priming-monoblock-pump",
    name: "Sabar Self-Priming Monoblock Pump",
    brandSlug: "sabar",
    brandName: "Sabar",
    categorySlug: "self-priming-monoblock",
    categoryName: "Self-Priming Monoblock",
    modelNumber: "SBR-SP (Model on Enquiry)",
    horsepower: "0.5 HP / 1.0 HP",
    voltage: "220V – 240V AC",
    phase: "Single Phase",
    powerRating: "0.37 kW / 0.75 kW",
    shortDescription:
      "Compact domestic self-priming pump ideal for home overhead tanks, municipal water lines, and small gardens.",
    description:
      "Sabar Self-Priming Monoblock Pumps are compact, easy to install, and built for everyday residential water supply. Designed to prime quickly for lifting water from ground sumps or supply lines to overhead tanks.",
    image: "/images/products/self-priming-pump.jpg",
    imageAlt: "Sabar compact self-priming domestic monoblock water pump",
    availability: "Available — Enquire for Price",
    priceDisplay: "Price on Enquiry",
    specsConfirmed: false,
    featured: true,
    specifications: [
      { label: "Pump Type", value: "Self-Priming Regenerative / Monoblock" },
      { label: "HP Options", value: "0.5 HP / 1.0 HP" },
      { label: "Power Supply", value: "Single Phase, 220V – 240V, 50 Hz" },
      { label: "Power Rating", value: "0.37 kW / 0.75 kW" },
      { label: "Application", value: "Domestic overhead tanks & boosting" },
      { label: "Price & Stock", value: "Confirmed on enquiry" },
    ],
    applications: [
      "Independent homes & duplex houses",
      "Overhead tank filling",
      "Small garden watering",
    ],
  },
  {
    slug: "samudra-domestic-self-priming-pump",
    name: "Samudra Domestic Self-Priming Monoblock",
    brandSlug: "samudra",
    brandName: "Samudra",
    categorySlug: "self-priming-monoblock",
    categoryName: "Self-Priming Monoblock",
    modelNumber: "SMD-SP (Model on Enquiry)",
    horsepower: "0.5 HP / 1.0 HP",
    voltage: "220V AC",
    phase: "Single Phase",
    powerRating: "0.37 kW / 0.75 kW",
    shortDescription:
      "Reliable single-phase self-priming water pump for household water transfer and pressure boosting.",
    description:
      "Samudra Self-Priming Monoblock units offer compact sizing for residential plumbing setups. Reach out via WhatsApp or call to verify available variants and pricing.",
    image: "/images/products/self-priming-pump.jpg",
    imageAlt: "Samudra domestic self-priming monoblock pump",
    availability: "Available — Enquire for Stock",
    priceDisplay: "Price on Enquiry",
    specsConfirmed: false,
    specifications: [
      { label: "Pump Type", value: "Domestic Self-Priming Monoblock" },
      { label: "HP Options", value: "0.5 HP / 1.0 HP" },
      { label: "Phase", value: "Single Phase (220V, 50 Hz)" },
      { label: "Price & Stock", value: "Confirmed on enquiry" },
    ],
    applications: [
      "Residential sumps to overhead tanks",
      "Small commercial shops",
      "Domestic pressure support",
    ],
  },
  {
    slug: "sabar-slow-speed-monoblock-pump",
    name: "Sabar Slow Speed Monoblock Pump",
    brandSlug: "sabar",
    brandName: "Sabar",
    categorySlug: "slow-speed-monoblock",
    categoryName: "Slow Speed Monoblock",
    modelNumber: "SBR-SSM (Model on Enquiry)",
    horsepower: "2.0 HP – 5.0 HP Range",
    voltage: "220V / 415V",
    phase: "Single / Three Phase",
    powerRating: "1.5 kW – 3.7 kW",
    shortDescription:
      "1440 RPM slow-speed monoblock pump engineered for steady high-volume agricultural water delivery.",
    description:
      "Slow-speed monoblock pumps run at lower RPM (typically 1440 RPM) for reduced wear and high volumetric discharge in agricultural openwells and canal pumping. Exact RPM, pipe size, and HP configurations are confirmed on enquiry.",
    image: "/images/products/slow-speed-monoblock.jpg",
    imageAlt: "Sabar slow speed agricultural monoblock pump",
    availability: "Available — Enquire for Model & Price",
    priceDisplay: "Price on Enquiry",
    specsConfirmed: false,
    featured: true,
    specifications: [
      { label: "Pump Type", value: "Slow Speed Monoblock" },
      { label: "Operating Speed", value: "1440 RPM class (variant dependent)" },
      { label: "HP Options", value: "2.0 HP to 5.0 HP" },
      { label: "Power Supply", value: "Single Phase / Three Phase" },
      { label: "Price & Stock", value: "Confirmed on enquiry" },
    ],
    applications: [
      "Agricultural canal & openwell pumping",
      "Long-duration farm irrigation",
      "High-volume low-head transfer",
    ],
  },
  {
    slug: "sabar-agricultural-water-motor",
    name: "Sabar Electric Water Motor",
    brandSlug: "sabar",
    brandName: "Sabar",
    categorySlug: "water-motors",
    categoryName: "Water Motors",
    modelNumber: "SBR-WM (Model on Enquiry)",
    horsepower: "1.0 HP – 7.5 HP Range",
    voltage: "220V / 415V",
    phase: "Single / Three Phase",
    powerRating: "0.75 kW – 5.5 kW",
    shortDescription:
      "Versatile electric water motors for agricultural pump coupling, domestic supply, and utility setups.",
    description:
      "AS Enterprises stocks Sabar water motors across single-phase and three-phase configurations for domestic, agricultural, and technician replacement requirements in Guntur.",
    image: "/images/products/water-motor.jpg",
    imageAlt: "Sabar electric water motor with cooling fins and cast iron base",
    availability: "Available — Enquire for HP & Price",
    priceDisplay: "Price on Enquiry",
    specsConfirmed: false,
    featured: true,
    specifications: [
      { label: "Motor Type", value: "Induction Electric Water Motor" },
      { label: "HP Range", value: "1.0 HP to 7.5 HP (variant dependent)" },
      { label: "Phase", value: "Single Phase / Three Phase" },
      { label: "Voltage", value: "220V / 415V, 50 Hz" },
      { label: "Price & Stock", value: "Confirmed on enquiry" },
    ],
    applications: [
      "Agricultural pump drives",
      "Domestic & commercial water systems",
      "Replacement motor installations",
    ],
  },
  {
    slug: "samudra-utility-water-motor",
    name: "Samudra Surface Water Motor",
    brandSlug: "samudra",
    brandName: "Samudra",
    categorySlug: "water-motors",
    categoryName: "Water Motors",
    modelNumber: "SMD-WM (Model on Enquiry)",
    horsepower: "0.5 HP – 3.0 HP Range",
    voltage: "220V / 415V",
    phase: "Single / Three Phase",
    powerRating: "0.37 kW – 2.2 kW",
    shortDescription:
      "Dependable surface water motor suited for residential water pumping, plumbers, and contractor projects.",
    description:
      "Samudra Surface Water Motors are available in compact and medium capacities for everyday water supply applications. Confirm exact rating and stock with our team.",
    image: "/images/products/water-motor.jpg",
    imageAlt: "Samudra surface water motor",
    availability: "Available — Enquire for Stock",
    priceDisplay: "Price on Enquiry",
    specsConfirmed: false,
    specifications: [
      { label: "Motor Type", value: "Electric Water Motor" },
      { label: "HP Range", value: "0.5 HP to 3.0 HP" },
      { label: "Phase", value: "Single Phase / Three Phase" },
      { label: "Price & Stock", value: "Confirmed on enquiry" },
    ],
    applications: [
      "Residential water transfer",
      "Contractor & plumbing projects",
      "Small agricultural plots",
    ],
  },
  {
    slug: "sabarplast-hdpe-agriculture-pipe",
    name: "Sabarplast HDPE Water & Irrigation Pipe",
    brandSlug: "sabarplast",
    brandName: "Sabarplast",
    categorySlug: "hdpe-pipes",
    categoryName: "HDPE Pipes",
    modelNumber: "SPL-HDPE (Size on Enquiry)",
    horsepower: null,
    voltage: "Not Applicable",
    phase: "Not Applicable",
    powerRating: "Multiple Pressure Ratings",
    shortDescription:
      "High-density polyethylene (HDPE) coils and pipes for agricultural delivery lines, borewells, and water distribution.",
    description:
      "Sabarplast HDPE Pipes provide flexible, corrosion-resistant piping for borewell delivery, farm irrigation networks, and civil plumbing. Available in multiple diameters and pressure classes—enquire for coil length and per-meter pricing.",
    image: "/images/products/hdpe-pipes.jpg",
    imageAlt: "Sabarplast black HDPE water pipes with blue stripes",
    availability: "Available — Multiple Diameters",
    priceDisplay: "Price on Enquiry",
    specsConfirmed: false,
    featured: true,
    specifications: [
      { label: "Material", value: "High-Density Polyethylene (HDPE)" },
      { label: "Sizes Available", value: "20 mm to 110 mm+ (Enquire for stock)" },
      { label: "Form", value: "Coils & straight lengths (size dependent)" },
      { label: "Usage", value: "Submersible delivery, irrigation & water lines" },
      { label: "Price & Stock", value: "Confirmed per size & coil length" },
    ],
    applications: [
      "Agricultural drip & sprinkler mainlines",
      "Borewell pump delivery lines",
      "Rural & residential water supply",
    ],
  },
  {
    slug: "sabarplast-ss-pipe-nipples-fittings",
    name: "Sabarplast SS Nipples & Threaded Fittings",
    brandSlug: "sabarplast",
    brandName: "Sabarplast",
    categorySlug: "ss-nipples",
    categoryName: "SS Nipples",
    modelNumber: "SPL-SSN (Size on Enquiry)",
    horsepower: null,
    voltage: "Not Applicable",
    phase: "Not Applicable",
    powerRating: "Standard BSP Threading",
    shortDescription:
      "Stainless steel pipe nipples, hex nipples, and couplings for rust-free borewell and pump outlet connections.",
    description:
      "Precision-threaded stainless steel (SS) nipples prevent rusting and seizure at submersible pump outlets, column pipe joints, and pressure manifolds. Available across common inch sizes for plumbers and borewell technicians.",
    image: "/images/products/ss-nipples.jpg",
    imageAlt: "Stainless steel threaded pipe nipples and hex fittings",
    availability: "Available — Standard Inch Sizes",
    priceDisplay: "Price on Enquiry",
    specsConfirmed: false,
    featured: true,
    specifications: [
      { label: "Material", value: "Stainless Steel (Grade confirmed on enquiry)" },
      { label: "Fitting Types", value: "Barrel nipples, hex nipples, couplings" },
      { label: "Thread Standard", value: "Standard BSP pipe threads" },
      { label: "Sizes", value: "1/2 inch to 3 inch+ (confirm availability)" },
      { label: "Price & Stock", value: "Confirmed on enquiry" },
    ],
    applications: [
      "Submersible pump outlet joints",
      "Column pipe & manifold connections",
      "Plumbing & contractor installations",
    ],
  },
  {
    slug: "sabar-pump-control-panel-board",
    name: "Sabar Submersible Pump Control Panel Board",
    brandSlug: "sabar",
    brandName: "Sabar",
    categorySlug: "panel-boards",
    categoryName: "Panel Boards",
    modelNumber: "SBR-PNL (Variant on Enquiry)",
    horsepower: "1.0 HP – 10.0 HP Compatible",
    voltage: "220V (1-Ph) / 415V (3-Ph)",
    phase: "Single / Three Phase",
    powerRating: "Matched to Pump HP Rating",
    shortDescription:
      "Metal-enclosed pump starter panel board with voltmeter, ammeter, capacitors/contactor, and motor protection.",
    description:
      "Built for safe pump operation and monitoring, Sabar Pump Control Panel Boards protect submersible and monoblock motors against voltage fluctuations and overload. Available in single-phase capacitor start/run and three-phase DOL/auto-switch variants.",
    image: "/images/products/panel-board.jpg",
    imageAlt: "Pump control panel board with voltmeter, ammeter, and start/stop switches",
    availability: "Available — Match to Motor HP",
    priceDisplay: "Price on Enquiry",
    specsConfirmed: false,
    featured: true,
    specifications: [
      { label: "Enclosure", value: "Powder-coated metal control box" },
      { label: "Instrumentation", value: "Voltmeter & Ammeter display" },
      { label: "Compatibility", value: "1.0 HP to 10.0 HP pumps (model dependent)" },
      { label: "Phase Options", value: "Single Phase / Three Phase" },
      { label: "Protection", value: "MCB / Relay overload protection (variant dependent)" },
      { label: "Price & Stock", value: "Confirmed on enquiry" },
    ],
    applications: [
      "Borewell submersible motor control",
      "Agricultural pump starter setups",
      "Electrician & technician replacements",
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getBrandBySlug(slug: string): Brand | undefined {
  return BRANDS.find((b) => b.slug === slug);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
