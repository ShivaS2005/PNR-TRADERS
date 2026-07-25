export const BUSINESS = {
  name: 'PNR TRADERS',
  tagline: 'Your Trusted Partner for Electrical, Plumbing & Hardware Solutions',
  headline:
    'Everything You Need for Electrical, Plumbing & Hardware Solutions',
  subheading: 'Authorized Dealer of Leading Brands',
  location: 'Madurai, Tamil Nadu',
  phone: '9952180405',
  whatsapp: '9025644746',
  whatsappFull: '919025644746',
  instagram:
    'https://www.instagram.com/pnrtraders.in?utm_source=qr&igsh=amcwbGk0bjc1ZmUy',
  maps: 'https://maps.app.goo.gl/mrcFNfTYiJWSnjFJ7?g_st=ac',
};

export const WHATSAPP_ENQUIRE =
  'https://wa.me/919025644746?text=' +
  encodeURIComponent(
    "Hello PNR TRADERS, I would like to enquire about your Electrical, Plumbing, Hardware and Building Materials. Please assist me with product details and availability."
  );

export const WHATSAPP_PRODUCT = (product: string, category: string) =>
  'https://wa.me/919025644746?text=' +
  encodeURIComponent(
    `Hello PNR TRADERS, I would like to enquire about ${product} (${category} category). Please share price, availability and brand options.`
  );

export type Category = 'Electrical' | 'Plumbing' | 'Hardware';

export interface Product {
  id: string;
  name: string;
  category: Category;
  description: string;
  image: string;
  brands: string[];
  specs: string[];
  applications: string[];
  availability: 'In Stock' | 'Made to Order' | 'Limited Stock';
}

// Curated royalty-free images (Pexels/Unsplash/Wikimedia) mapped per product.
// Each URL points to a real photo of that product type.
export const PRODUCTS: Product[] = [
  // ====================== ELECTRICAL ======================
  
  
  {
    id: 'el-electrical-wire',
    name: 'Electrical Wire',
    category: 'Electrical',
    description: 'High-quality copper electrical wire with PVC insulation for safe and reliable domestic, commercial, and industrial wiring applications.',
    image: '/images/electrical-wire.jpg',
    brands: ['Polycab', 'Havells', 'RR Kabel', 'kundan','Finolex'],
    specs: [
        'Voltage: 1100V',
        'Conductor: 100% Copper',
        'Insulation: PVC',
        'Sizes: 0.5 sq mm to 16 sq mm'
    ],
    applications: [
        'Home Wiring',
        'Commercial Buildings',
        'Industrial Wiring',
        'Lighting Circuits',
        'Power Distribution'
    ],
    availability: 'In Stock'
},
  {
    id: 'el-modular-switches',
    name: 'Modular Switches',
    category: 'Electrical',
    description: 'Premium quality modular switches designed for safe, reliable, and stylish electrical control in residential, commercial, and industrial applications.',
    image: '/images/switches.jpg',
    brands: ['Anchor', 'Legrand', 'Havells', 'GM', 'Crabtree', 'Roma', 'Schneider Electric'],
    specs: [
        'Voltage: 240V AC',
        'Current Rating: 6A, 10A, 16A',
        'Material: Polycarbonate',
        'Finish: Glossy White',
        'Safety: Flame Retardant'
    ],
    applications: [
        'Home Electrical Installations',
        'Commercial Buildings',
        'Offices',
        'Hotels',
        'Industrial Control Panels'
    ],
    availability: 'In Stock'
},
  {
  id: 'el-electrical-sockets',
  name: 'Electrical Sockets',
  category: 'Electrical',
  description: 'High-quality electrical sockets designed for safe and reliable power connections in residential and commercial buildings.',
  image: '/images/socket.jpg',
  brands: ['Anchor', 'GM Modular', 'Legrand', 'Havells'],
  specs: [
    '6A & 16A options',
    'Flame-retardant polycarbonate body',
    'ISI certified'
  ],
  applications: [
    'Home electrical installations',
    'Office power outlets',
    'Commercial buildings'
  ],
  availability: 'In Stock',
},
 {
  id: 'el-extension-board',
  name: 'Extension Board',
  category: 'Electrical',
  description: 'Durable extension box with multiple power sockets for safe and convenient power distribution in homes, offices, and workshops.',
  image: '/images/extension board.jpg',
  brands: ['GM Modular', 'Anchor', 'Havells', 'Bajaj'],
  specs: [
    '4 & 6 socket options',
    'Heavy-duty copper contacts',
    'Overload protection'
  ],
  applications: [
    'Home appliances',
    'Office workstations',
    'Power tools'
  ],
  availability: 'In Stock',
},
  {
  id: 'el-mcb',
  name: 'MCB (Miniature Circuit Breaker)',
  category: 'Electrical',
  description: 'Reliable miniature circuit breaker designed to protect electrical circuits from overloads and short circuits.',
  image: '/images/mcb.jpg',
  brands: ['Havells', 'Legrand', 'Schneider Electric', 'L&T'],
  specs: [
    '6A to 63A ratings',
    'Single Pole (SP), Double Pole (DP)',
    'ISI certified'
  ],
  applications: [
    'Residential distribution boards',
    'Commercial electrical panels',
    'Industrial circuit protection'
  ],
  availability: 'In Stock',
},
 {
  id: 'el-rccb',
  name: 'RCCB (Residual Current Circuit Breaker)',
  category: 'Electrical',
  description: 'High-performance RCCB designed to protect against electric shock and earth leakage by automatically disconnecting the power supply.',
  image: '/images/rccb.jpg',
  brands: ['Havells', 'Legrand', 'Schneider Electric', 'L&T'],
  specs: [
    '25A to 63A ratings',
    '30mA & 100mA sensitivity',
    'Double Pole (DP) & Four Pole (FP)',
    'ISI certified'
  ],
  applications: [
    'Residential electrical protection',
    'Commercial distribution boards',
    'Industrial safety systems'
  ],
  availability: 'In Stock',
},
 {
  id: 'el-isolator',
  name: 'Isolator',
  category: 'Electrical',
  description: 'High-quality electrical isolator used to safely disconnect power for maintenance and protection in residential, commercial, and industrial installations.',
  image: '/images/isolator.jpg',
  brands: ['Havells', 'Legrand', 'Schneider Electric', 'L&T'],
  specs: [
    '32A to 100A ratings',
    'Double Pole (DP) & Four Pole (FP)',
    'High breaking capacity',
    'ISI certified'
  ],
  applications: [
    'Main power isolation',
    'Distribution boards',
    'Industrial control panels'
  ],
  availability: 'In Stock',
},
 {
  id: 'el-led-bulb',
  name: 'LED Bulb',
  category: 'Electrical',
  description: 'Energy-efficient LED bulbs that provide bright illumination, long life, and reduced power consumption for homes and commercial spaces.',
  image: '/images/led-bulb.jpg',
  brands: ['Philips', 'Havells', 'Crompton', 'Wipro'],
  specs: [
    '7W, 9W, 12W & 15W options',
    'Cool White, Warm White & Natural White',
    'B22 & E27 base types',
    'BIS certified'
  ],
  applications: [
    'Home lighting',
    'Office lighting',
    'Shops and commercial spaces'
  ],
  availability: 'In Stock',
},
  {
  id: 'el-ceiling-fan',
  name: 'Ceiling Fan',
  category: 'Electrical',
  description: 'Energy-efficient ceiling fans designed to deliver high air circulation with low power consumption for homes, offices, and commercial spaces.',
  image: '/images/ceiling-fan.jpg',
  brands: ['Crompton', 'Havells', 'Orient Electric', 'Usha'],
  specs: [
    '1200 mm sweep',
    'High-speed motor',
    'Energy-efficient design',
    'BIS certified'
  ],
  applications: [
    'Residential rooms',
    'Office spaces',
    'Retail shops'
  ],
  availability: 'In Stock',
},
  {
  id: 'el-table-fan',
  name: 'Table Fan',
  category: 'Electrical',
  description: 'Compact and energy-efficient table fan designed to provide powerful airflow for homes, offices, and commercial spaces.',
  image: '/images/table-fan.jpg',
  brands: ['Crompton', 'Havells', 'Usha', 'Orient Electric'],
  specs: [
    '400 mm sweep',
    '3-speed control',
    'Oscillation function',
    'Energy-efficient motor',
    'BIS certified'
  ],
  applications: [
    'Home use',
    'Office desks',
    'Retail shops'
  ],
  availability: 'In Stock',
},
 {
  id: 'el-exhaust-fan',
  name: 'Exhaust Fan',
  category: 'Electrical',
  description: 'High-performance exhaust fan designed to efficiently remove heat, smoke, moisture, and odors from homes, kitchens, bathrooms, and commercial spaces.',
  image: '/images/exhaust-fan.jpg',
  brands: ['Crompton', 'Havells', 'Orient Electric', 'Usha'],
  specs: [
    '200 mm, 250 mm & 300 mm sizes',
    'High-speed motor',
    'Low noise operation',
    'Energy-efficient design',
    'BIS certified'
  ],
  applications: [
    'Kitchens',
    'Bathrooms',
    'Offices',
    'Commercial spaces'
  ],
  availability: 'In Stock',
},
  {
  id: 'el-electrical-pipe',
  name: 'Electrical PVC Pipe',
  category: 'Electrical',
  description: 'High-quality PVC electrical conduit pipes designed to protect electrical wiring in residential, commercial, and industrial installations.',
  image: '/images/electrical-pipe.jpg',
  brands: ['Meerakunj', 'Arasan', 'Supreme', 'Finolex'],
  specs: [
    '20mm, 25mm & 32mm sizes',
    'Heavy-duty PVC construction',
    'ISI certified',
    'Flame-retardant'
  ],
  applications: [
    'Concealed wiring',
    'Surface wiring',
    'Residential buildings',
    'Commercial installations'
  ],
  availability: 'In Stock',
},
  {
  id: 'el-electrical-bend',
  name: 'Electrical PVC Bend',
  category: 'Electrical',
  description: 'High-quality PVC electrical bends designed to provide smooth directional changes in conduit systems while protecting electrical wiring.',
  image: '/images/electrical-bend.jpg',
  brands: ['Meerakunj', 'Arasan', 'Supreme', 'Finolex'],
  specs: [
    '20mm, 25mm & 32mm sizes',
    '90Â° bend',
    'Heavy-duty PVC construction',
    'ISI certified'
  ],
  applications: [
    'Concealed wiring',
    'Surface conduit installations',
    'Residential buildings',
    'Commercial electrical systems'
  ],
  availability: 'In Stock',
},
  {
  id: 'el-depth-box',
  name: 'PVC Depth Box',
  category: 'Electrical',
  description: 'Durable PVC depth box designed for securely mounting modular switches, sockets, and electrical accessories in concealed wiring systems.',
  image: '/images/depth-box.jpg',
  brands: ['Meerakunj', 'Arasan', 'Supreme', 'Finolex'],
  specs: [
    '3 Module, 6 Module & 8 Module options',
    'Heavy-duty PVC construction',
    'Concealed mounting',
    'ISI certified'
  ],
  applications: [
    'Modular switch installation',
    'Socket mounting',
    'Residential wiring',
    'Commercial electrical installations'
  ],
  availability: 'In Stock',
},
 {
  id: 'el-surface-box',
  name: 'PVC Surface Box',
  category: 'Electrical',
  description: 'High-quality PVC surface box designed for securely mounting switches and sockets in surface wiring installations.',
  image: '/images/surface-box.jpg',
  brands: ['Meerakunj', 'Arasan', 'Supreme', 'Finolex'],
  specs: [
    '3 Module, 6 Module & 8 Module options',
    'Heavy-duty PVC construction',
    'Surface mounting',
    'ISI certified'
  ],
  applications: [
    'Surface wiring',
    'Switch and socket installation',
    'Residential buildings',
    'Commercial electrical installations'
  ],
  availability: 'In Stock',
},
  {
  id: 'el-fan-box',
  name: 'PVC Fan Box',
  category: 'Electrical',
  description: 'Heavy-duty PVC fan box designed to securely support ceiling fans and lighting fixtures in concealed electrical installations.',
  image: '/images/fan-box.jpg',
  brands: ['Meerakunj', 'Arasan', 'Supreme', 'Finolex'],
  specs: [
    'Heavy-duty PVC construction',
    'Round fan box design',
    'Suitable for concealed wiring',
    'ISI certified'
  ],
  applications: [
    'Ceiling fan installation',
    'Light fixture mounting',
    'Residential buildings',
    'Commercial electrical installations'
  ],
  availability: 'In Stock',
},
  {
  id: 'el-led-street-light',
  name: 'LED Street Light',
  category: 'Electrical',
  description: 'High-efficiency LED street lights designed to provide bright, energy-saving illumination for roads, streets, parking areas, and outdoor spaces.',
  image: '/images/street light.jpg',
  brands: ['Philips', 'Havells', 'Crompton', 'Wipro'],
  specs: [
    '30W, 50W, 100W & 150W options',
    'IP65 weatherproof rating',
    'Die-cast aluminium body',
    'BIS certified'
  ],
  applications: [
    'Roads and highways',
    'Residential streets',
    'Parking areas',
    'Industrial campuses'
  ],
  availability: 'In Stock',
},
  {
  id: 'el-led-tube-light',
  name: 'LED Tube Light',
  category: 'Electrical',
  description: 'Energy-efficient LED tube lights that provide bright, uniform illumination with low power consumption and long service life.',
  image: '/images/ledtube light.jpg',
  brands: ['Philips', 'Havells', 'Crompton', 'Wipro'],
  specs: [
    '18W & 20W options',
    'Cool White, Natural White & Warm White',
    '1200 mm length',
    'BIS certified'
  ],
  applications: [
    'Homes',
    'Offices',
    'Retail shops',
    'Commercial buildings'
  ],
  availability: 'In Stock',
},
  {
    id: 'el-bell-switch',
    name: 'Bell Switch',
    category: 'Electrical',
    description: 'Push-button bell/indicator switch with neon indicator.',
    image: '/images/bell switch.jpg',
    brands: ['Havells', 'Legrand', 'Anchor'],
    specs: ['Push-to-make', 'Neon indicator', 'Modular'],
    applications: ['Doorbells', 'Indicators', 'Call systems'],
    availability: 'In Stock',
  },
 

  // ====================== PLUMBING ======================
  {
  id: 'pl-pvc-pipe',
  name: 'PVC Pipe',
  category: 'Plumbing',
  description: 'High-quality PVC pipe used for reliable water supply, drainage, and plumbing installations.',
  image: '/images/pvc pipe.jpg',
  brands: ['Supreme', 'Finolex', 'Astral', 'Ashirvad', 'Prince', 'Watertec'],
  specs: ['15mm–300mm sizes', 'IS 4985 certified', 'Various pressure classes', 'Corrosion resistant'],
  applications: ['Cold water supply', 'Drainage systems', 'Irrigation', 'Residential plumbing'],
  availability: 'In Stock',
},
  {
  id: 'pl-cpvc-pipe',
  name: 'CPVC Pipe',
  category: 'Plumbing',
  description: 'High-quality CPVC pipe designed for hot and cold water supply in residential and commercial plumbing systems.',
  image: '/images/cpvc pipe.jpg',
  brands: ['Supreme', 'Finolex', 'Astral', 'Ashirvad', 'Prince', 'Watertec'],
  specs: ['15mmâ€“110mm', 'ISI certified', 'Hot & Cold Water'],
  applications: ['Hot water supply', 'Cold water supply', 'Residential plumbing'],
  availability: 'In Stock',
},
{
  id: 'pl-upvc-pipe',
  name: 'UPVC Pipe',
  category: 'Plumbing',
  description: 'Durable UPVC pipes suitable for potable water distribution and plumbing applications.',
  image: '/images/upvc pipe.jpg',
  brands: ['Supreme', 'Finolex', 'Astral', 'Ashirvad', 'Prince', 'Watertec'],
  specs: ['20mmâ€“315mm', 'ISI certified', 'Corrosion resistant'],
  applications: ['Water supply', 'Drainage systems', 'Irrigation'],
  availability: 'In Stock',
},
{
  id: 'pl-pipe-fittings',
  name: 'Pipe Fittings',
  category: 'Plumbing',
  description: 'Premium-quality pipe fittings including elbows, tees, couplers, reducers, and end caps.',
  image: '/images/fittings.jpg',
  brands: ['Supreme', 'Finolex', 'Astral', 'Ashirvad', 'Prince', 'Watertec'],
  specs: ['15mmâ€“110mm', 'PVC & CPVC', 'Leak-proof'],
  applications: ['Pipe connections', 'Water distribution', 'Repairs'],
  availability: 'In Stock',
},
{
  id: 'pl-ball-valve',
  name: 'Ball Valve',
  category: 'Plumbing',
  description: 'High-quality ball valves for smooth water flow control and reliable shut-off.',
  image: '/images/ball valve.jpg',
  brands: ['Supreme', 'Finolex', 'Astral', 'Ashirvad', 'Prince', 'Watertec'],
  specs: ['15mmâ€“50mm', 'PVC Body', 'Quarter-turn operation'],
  applications: ['Water supply', 'Irrigation', 'Industrial plumbing'],
  availability: 'In Stock',
},
{
  id: 'pl-bib-cock',
  name: 'Bib Cock',
  category: 'Plumbing',
  description: 'Wall-mounted bib cock for convenient water flow control in homes and commercial buildings.',
  image: '/images/bib cock.jpg',
  brands: ['Supreme', 'Finolex', 'Astral', 'Ashirvad', 'Prince', 'Watertec'],
  specs: ['15mm', 'Chrome finish', 'Leak-proof'],
  applications: ['Bathrooms', 'Gardens', 'Utility areas'],
  availability: 'In Stock',
},
{
  id: 'pl-angle-cock',
  name: 'Angle Cock',
  category: 'Plumbing',
  description: 'Durable angle cock designed for regulating water flow to taps and sanitary fittings.',
  image: '/images/angle cock.jpg',
  brands: ['Supreme', 'Finolex', 'Astral', 'Ashirvad', 'Prince', 'Watertec'],
  specs: ['15mm', 'Chrome finish', 'Quarter-turn'],
  applications: ['Wash basin', 'Toilets', 'Kitchen fittings'],
  availability: 'In Stock',
},
{
  id: 'pl-shower-set',
  name: 'Shower Set',
  category: 'Plumbing',
  description: 'Modern shower sets offering efficient water flow and stylish bathroom aesthetics.',
  image: '/images/shower set.jpg',
  brands: ['Supreme', 'Finolex', 'Astral', 'Ashirvad', 'Prince', 'Watertec'],
  specs: ['Wall-mounted', 'Chrome finish', 'Rust resistant'],
  applications: ['Bathrooms', 'Hotels', 'Residential homes'],
  availability: 'In Stock',
},

{
  id: 'pl-flexible-hose',
  name: 'Flexible Hose Pipe',
  category: 'Plumbing',
  description: 'Flexible braided hose pipe for secure water connections in kitchens and bathrooms.',
  image: '/images/waste hose.jpg',
  brands: ['Supreme', 'Finolex', 'Astral', 'Ashirvad', 'Prince', 'Watertec'],
  specs: ['0.5mâ€“2m', 'Stainless steel braid', 'High pressure'],
  applications: ['Wash basin', 'Water heater', 'Kitchen sink'],
  availability: 'In Stock',
},
{
  id: 'pl-toilet-seat',
  name: 'Toilet Seat',
  category: 'Plumbing',
  description: 'Premium quality toilet seat designed for modern bathrooms with durability, comfort, and efficient water usage.',
  image: '/images/toilet.jpg',
  brands: ['Hindware', 'Parryware', 'Cera', 'Jaquar', 'Roca', 'Kohler'],
  specs: ['Ceramic body', 'S-Trap & P-Trap options', 'Water-efficient flushing', 'Easy cleaning surface'],
  applications: ['Residential bathrooms', 'Commercial washrooms', 'Hotels and apartments'],
  availability: 'In Stock',
},
{
  id: 'pl-solvent-cement',
  name: 'Solvent Cement',
  category: 'Plumbing',
  description: 'Fast-setting solvent cement for strong and leak-proof PVC and CPVC pipe joints.',
  image: '/images/solvent-cement.jpg',
  brands: ['Supreme', 'Finolex', 'Astral', 'Ashirvad', 'Prince', 'Watertec'],
  specs: ['50ml, 100ml & 500ml', 'Quick drying', 'Strong bonding'],
  applications: ['PVC pipes', 'CPVC pipes', 'Pipe fittings'],
  availability: 'In Stock',
},
{
  id: 'pl-water-tank',
  name: 'Water Tank',
  category: 'Plumbing',
  description: 'Durable multi-layer water storage tank designed for safe and hygienic water storage in residential and commercial buildings.',
  image: '/images/water tank.jpg',
  brands: ['Sintex', 'Supreme', 'Ashirvad', 'Vectus', 'Plasto'],
  specs: ['500L–10000L capacity', '3-layer & 4-layer options', 'UV resistant', 'Food-grade plastic'],
  applications: ['Home water storage', 'Apartments', 'Commercial buildings'],
  availability: 'In Stock',
},

  // ====================== HARDWARE ======================
  {
  id: 'hw-hammer',
  name: 'Hammer',
  category: 'Hardware',
  description: 'Strong and durable hammer for construction, carpentry, and general-purpose work.',
  image: '/images/hammer.jpg',
  brands: ['Taparia', 'Stanley', 'Eastman'],
  specs: ['0.25â€“2kg', 'Fibreglass handle', 'Drop-forged head'],
  applications: ['Carpentry', 'Construction', 'General use'],
  availability: 'In Stock',
},
{
  id: 'hw-combination-pliers',
  name: 'Combination Pliers',
  category: 'Hardware',
  description: 'Multi-purpose pliers for gripping, cutting, and bending wires.',
  image: '/images/combination pliers.jpg',
  brands: ['Taparia', 'Stanley', 'Nesco'],
  specs: ['6â€“10 inch', 'Cutting & gripping', 'Drop-forged steel'],
  applications: ['Electrical work', 'Wire cutting', 'Repair'],
  availability: 'In Stock',
},
{
  id: 'hw-adjustable-spanner',
  name: 'Adjustable Spanner',
  category: 'Hardware',
  description: 'Adjustable wrench suitable for different nut and bolt sizes.',
  image: '/images/adjustable spanner.jpg',
  brands: ['Taparia', 'Stanley', 'Eastman'],
  specs: ['6â€“24 inch', 'Chrome vanadium', 'Adjustable jaw'],
  applications: ['Plumbing', 'Mechanical work', 'Assembly'],
  availability: 'In Stock',
},
{
  id: 'hw-screwdriver-set',
  name: 'Screwdriver Set',
  category: 'Hardware',
  description: 'Complete screwdriver set for installation and repair works.',
  image: '/images/screwdriver set.jpg',
  brands: ['Taparia', 'Stanley', 'Eastman'],
  specs: ['6â€“12 pieces', 'Magnetic tips', 'Ergonomic grip'],
  applications: ['Electrical work', 'Assembly', 'Repair'],
  availability: 'In Stock',
},
{
  id: 'hw-measuring-tape',
  name: 'Measuring Tape',
  category: 'Hardware',
  description: 'Steel measuring tape for accurate construction measurements.',
  image: '/images/measuring tape.jpg',
  brands: ['Stanley', 'Taparia', 'Freemans'],
  specs: ['3mâ€“30m', 'Auto lock', 'Steel blade'],
  applications: ['Construction', 'Carpentry', 'Survey'],
  availability: 'In Stock',
},
{
  id: 'hw-drill-machine',
  name: 'Drill Machine',
  category: 'Hardware',
  description: 'Power drill machine for drilling wood, metal, and concrete surfaces.',
  image: '/images/drill machine.jpg',
  brands: ['Bosch', 'DeWalt', 'Makita'],
  specs: ['13mm chuck', '600â€“800W', 'Variable speed'],
  applications: ['Drilling', 'Construction', 'Installation'],
  availability: 'In Stock',
},
{
  id: 'hw-angle-grinder',
  name: 'Angle Grinder',
  category: 'Hardware',
  description: 'Heavy-duty grinder for cutting, grinding, and polishing applications.',
  image: '/images/Angle Grinder.jpg',
  brands: ['Bosch', 'DeWalt', 'Makita'],
  specs: ['4 inchâ€“9 inch', '850â€“2200W', 'High speed motor'],
  applications: ['Cutting', 'Grinding', 'Fabrication'],
  availability: 'In Stock',
},
{
  id: 'hw-cutting-disc',
  name: 'Cutting Disc',
  category: 'Hardware',
  description: 'High-quality cutting disc for metal and stone cutting.',
  image: '/images/cutting disc.jpg',
  brands: ['Bosch', 'Stanley', 'Klingspor'],
  specs: ['100â€“230mm', 'Thin cutting', 'High durability'],
  applications: ['Metal cutting', 'Tile cutting', 'Fabrication'],
  availability: 'In Stock',
},
{
  id: 'hw-nuts-bolts',
  name: 'Nuts & Bolts',
  category: 'Hardware',
  description: 'Strong fastening components used for construction and fabrication work.',
  image: '/images/nuts and bolts.jpg',
  brands: ['TVS', 'Unbrako', 'Gokul'],
  specs: ['M3â€“M72', 'MS/SS options', 'High tensile'],
  applications: ['Construction', 'Fabrication', 'Machinery'],
  availability: 'In Stock',
},
{
  id: 'hw-door-lock',
  name: 'Door Lock',
  category: 'Hardware',
  description: 'Secure door lock for residential and commercial applications.',
  image: '/images/door lock.jpg',
  brands: ['Godrej', 'Yale', 'Dorset'],
  specs: ['Mortise lock', '5 lever security', 'SS finish'],
  applications: ['Doors', 'Security', 'Homes'],
  availability: 'In Stock',
},
{
  id: 'hw-hinges',
  name: 'Hinges',
  category: 'Hardware',
  description: 'Heavy-duty hinges for doors, windows, and furniture fittings.',
  image: '/images/hinges.jpg',
  brands: ['Godrej', 'Dorset', 'Indo'],
  specs: ['2â€“6 inch', 'SS/brass/MS', 'Heavy duty'],
  applications: ['Doors', 'Windows', 'Furniture'],
  availability: 'In Stock',
},
{
  id: 'hw-silicone-sealant',
  name: 'Silicone Sealant',
  category: 'Hardware',
  description: 'Waterproof sealant for filling gaps and sealing joints.',
  image: '/images/Silicone Sealant.jpg',
  brands: ['Pidilite', 'Sika', '3M'],
  specs: ['280ml cartridge', 'Waterproof', 'Strong bonding'],
  applications: ['Sanitary', 'Glass work', 'Sealing'],
  availability: 'In Stock',
},
{
  id: 'hw-paint-brush',
  name: 'Paint Brush',
  category: 'Hardware',
  description: 'Quality paint brush for wall painting and finishing work.',
  image: '/images/paint brush.jpg',
  brands: ['Asian Paints', 'Berger', 'Nerolac'],
  specs: ['1â€“6 inch', 'Synthetic bristle', 'Wood handle'],
  applications: ['Painting', 'Primer', 'Finishing'],
  availability: 'In Stock',
},
];

export interface Brand {
  name: string;
  category: Category[];
}

export const BRANDS: Brand[] = [
  { name: 'Finolex', category: ['Electrical', 'Plumbing'] },
  { name: 'Supreme', category: ['Plumbing'] },
  { name: 'Legrand', category: ['Electrical'] },
  { name: 'Philips', category: ['Electrical'] },
  { name: 'Havells', category: ['Electrical'] },
  { name: 'Polycab', category: ['Electrical'] },
  { name: 'RR Kabel', category: ['Electrical'] },
  { name: 'Kundan', category: ['Plumbing'] },
  { name: 'CERA', category: ['Plumbing'] },
  { name: 'Parryware', category: ['Plumbing'] },
  { name: 'Ashirvad', category: ['Plumbing'] },
  { name: 'Meera', category: ['Plumbing'] },
];

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export const FEATURES: Feature[] = [
  { icon: 'ShieldCheck', title: '100% Genuine Products', description: 'Only authentic, brand-warranted stock â€” no fakes, ever.' },
  { icon: 'Tag', title: 'Best Price', description: 'Competitive wholesale & retail pricing with volume discounts.' },
  { icon: 'Store', title: 'Wholesale & Retail', description: 'Flexible buying for contractors, electricians and home owners.' },
  { icon: 'Headset', title: 'Expert Support', description: 'Technical guidance from our experienced team.' },
  { icon: 'Truck', title: 'Fast Delivery', description: 'Quick, reliable delivery across Madurai & nearby regions.' },
];
