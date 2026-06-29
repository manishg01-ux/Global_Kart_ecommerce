/* ============================================================
   GlobalKart — Complete Data Layer
   All products, sellers, categories, orders, reviews
   ============================================================ */

/* ── Exchange Rates (base: INR) ── */
const GK_RATES = {
  INR: 1,
  USD: 0.012,
  EUR: 0.011,
  GBP: 0.0094,
  AUD: 0.018,
  CAD: 0.016,
  AED: 0.044,
  JPY: 1.78
};

const GK_SYMBOLS = {
  INR: '₹',
  USD: '$',
  EUR: '€',
  GBP: '£',
  AUD: 'A$',
  CAD: 'C$',
  AED: 'د.إ',
  JPY: '¥'
};

/* ── Categories ── */
const GK_CATEGORIES = [
  { id: 'handloom',    name: 'Handloom',           count: 142, icon: '🧵', image: 'assets/images/banarasi_saree.png' },
  { id: 'brass',       name: 'Brass Artifacts',     count: 87,  icon: '🔔', image: 'assets/images/brass_lamp.png' },
  { id: 'pottery',     name: 'Pottery & Terracotta', count: 64,  icon: '🏺', image: 'assets/images/terracotta_pot.png' },
  { id: 'woodcraft',   name: 'Wooden Carvings',     count: 93,  icon: '🪵', image: 'assets/images/wooden_elephant.png' },
  { id: 'jewelry',     name: 'Jewelry',             count: 218, icon: '💎', image: 'assets/images/indian_jewelry.png' },
  { id: 'homedecor',   name: 'Home Decor',          count: 175, icon: '🏠', image: 'assets/images/home_decor.png' },
  { id: 'organic-tea', name: 'Tea & Coffee',        count: 56,  icon: '🍵', image: 'assets/images/assam_tea.png' },
  { id: 'spices',      name: 'Organic Spices',      count: 43,  icon: '🌶️', image: 'assets/images/indian_spices.png' },
  { id: 'textiles',    name: 'Textiles & Fabric',   count: 131, icon: '🎨', image: 'assets/images/handwoven_shawl.png' },
  { id: 'leather',     name: 'Leather Goods',       count: 48,  icon: '👜', image: 'assets/images/jute_bag.png' },
  { id: 'marble',      name: 'Marble Handicraft',   count: 37,  icon: '🗿', image: 'assets/images/marble_handicraft.png' },
  { id: 'ayurveda',    name: 'Ayurveda',            count: 29,  icon: '🌿', image: 'assets/images/indian_spices.png' },
  { id: 'paintings',   name: 'Traditional Paintings', count: 61, icon: '🎭', image: 'assets/images/home_decor.png' },
  { id: 'copper',      name: 'Copper Products',     count: 42,  icon: '🥛', image: 'assets/images/copper_bottle.png' },
  { id: 'furniture',   name: 'Furniture',           count: 78,  icon: '🪑', image: 'assets/images/wooden_elephant.png' },
  { id: 'gifts',       name: 'Gift Items',          count: 95,  icon: '🎁', image: 'assets/images/marble_handicraft.png' },
  { id: 'sarees',      name: 'Silk Sarees',         count: 109, icon: '👘', image: 'assets/images/banarasi_saree.png' },
  { id: 'bags',        name: 'Handmade Bags',       count: 53,  icon: '👝', image: 'assets/images/jute_bag.png' },
  { id: 'organic',     name: 'Organic Products',    count: 67,  icon: '🌱', image: 'assets/images/assam_tea.png' },
  { id: 'decor-art',   name: 'Decorative Art',      count: 44,  icon: '🎨', image: 'assets/images/home_decor.png' }
];

/* ── Sellers ── */
const GK_SELLERS = [
  {
    id: 'S001',
    name: 'Priya Sharma',
    company: 'Priya Handloom',
    location: 'Varanasi, Uttar Pradesh',
    avatar: 'assets/images/seller_priya.png',
    since: 2017,
    rating: 4.9,
    reviews: 342,
    productsListed: 48,
    exportCountries: ['US', 'UK', 'DE', 'AU', 'CA'],
    exportCountryNames: ['USA', 'UK', 'Germany', 'Australia', 'Canada'],
    responseRate: 98,
    responseTime: '2 hours',
    verified: true,
    category: 'Handloom & Sarees',
    bio: 'Priya Handloom is a third-generation weaving family from Varanasi, specializing in authentic Banarasi silk sarees with traditional zari weaving. Every piece is handwoven by skilled artisans preserving a 400-year-old craft tradition.',
    totalOrders: 1820
  },
  {
    id: 'S002',
    name: 'Anand Krishnan',
    company: 'Anand Metal Works',
    location: 'Kumbakonam, Tamil Nadu',
    avatar: 'assets/images/seller_anand.png',
    since: 2014,
    rating: 4.8,
    reviews: 287,
    productsListed: 62,
    exportCountries: ['US', 'UK', 'AE', 'SG', 'MY'],
    exportCountryNames: ['USA', 'UK', 'UAE', 'Singapore', 'Malaysia'],
    responseRate: 96,
    responseTime: '4 hours',
    verified: true,
    category: 'Brass & Metal Artifacts',
    bio: 'Anand Metal Works has been crafting traditional South Indian brass and bronze artifacts for over a decade. Each piece reflects the rich temple art tradition of Tamil Nadu, made using the ancient lost-wax casting technique.',
    totalOrders: 1540
  },
  {
    id: 'S003',
    name: 'Sunita Patra',
    company: 'Clay India',
    location: 'Bishnupur, West Bengal',
    avatar: 'assets/images/seller_priya.png',
    since: 2019,
    rating: 4.7,
    reviews: 198,
    productsListed: 35,
    exportCountries: ['US', 'FR', 'JP', 'AU'],
    exportCountryNames: ['USA', 'France', 'Japan', 'Australia'],
    responseRate: 94,
    responseTime: '6 hours',
    verified: true,
    category: 'Pottery & Terracotta',
    bio: 'Clay India celebrates the terracotta tradition of Bengal. Sunita and her team of village women create hand-shaped earthenware that tells stories of local myths, nature, and community. Eco-friendly, kiln-fired, and painted with natural pigments.',
    totalOrders: 876
  },
  {
    id: 'S004',
    name: 'Rajesh Sharma',
    company: 'Royal Wood Crafts',
    location: 'Jaipur, Rajasthan',
    avatar: 'assets/images/seller_anand.png',
    since: 2015,
    rating: 4.8,
    reviews: 253,
    productsListed: 74,
    exportCountries: ['US', 'UK', 'DE', 'CA', 'NZ'],
    exportCountryNames: ['USA', 'UK', 'Germany', 'Canada', 'New Zealand'],
    responseRate: 97,
    responseTime: '3 hours',
    verified: true,
    category: 'Wooden Carvings & Furniture',
    bio: 'Royal Wood Crafts from Jaipur brings the regal artistry of Rajasthan to global homes. Using sustainably sourced sheesham and teak wood, our artisans carve intricate patterns inspired by Mughal architecture and Rajput heritage.',
    totalOrders: 1320
  },
  {
    id: 'S005',
    name: 'Dipak Bora',
    company: 'Assam Tea Valley',
    location: 'Jorhat, Assam',
    avatar: 'assets/images/seller_priya.png',
    since: 2018,
    rating: 4.9,
    reviews: 412,
    productsListed: 22,
    exportCountries: ['US', 'UK', 'DE', 'JP', 'AU', 'CA'],
    exportCountryNames: ['USA', 'UK', 'Germany', 'Japan', 'Australia', 'Canada'],
    responseRate: 99,
    responseTime: '1 hour',
    verified: true,
    category: 'Organic Tea & Coffee',
    bio: 'Dipak runs a family-owned USDA-certified organic tea garden in the Brahmaputra valley. Our First Flush and Second Flush Assam teas are handpicked by experienced pluckers and processed using traditional methods for maximum flavor.',
    totalOrders: 2340
  },
  {
    id: 'S006',
    name: 'Vikram Singh',
    company: 'Copper House',
    location: 'Moradabad, Uttar Pradesh',
    avatar: 'assets/images/seller_anand.png',
    since: 2016,
    rating: 4.8,
    reviews: 176,
    productsListed: 41,
    exportCountries: ['US', 'UK', 'AE', 'DE'],
    exportCountryNames: ['USA', 'UK', 'UAE', 'Germany'],
    responseRate: 95,
    responseTime: '5 hours',
    verified: true,
    category: 'Copper & Metalware',
    bio: 'Moradabad, the "Brass City of India", is home to Copper House. We craft pure copper and brass kitchenware and lifestyle products using traditional hand-hammering techniques passed down through generations.',
    totalOrders: 980
  },
  {
    id: 'S007',
    name: 'Meena Das',
    company: 'Eco Bengal',
    location: 'Kolkata, West Bengal',
    avatar: 'assets/images/seller_priya.png',
    since: 2020,
    rating: 4.7,
    reviews: 134,
    productsListed: 29,
    exportCountries: ['US', 'UK', 'AU'],
    exportCountryNames: ['USA', 'UK', 'Australia'],
    responseRate: 93,
    responseTime: '8 hours',
    verified: false,
    category: 'Eco-friendly & Jute Products',
    bio: 'Eco Bengal is a women-led cooperative from Kolkata making sustainable, handcrafted jute products. Our bags, baskets, and home accessories are 100% natural, biodegradable, and made by rural women artisans for livelihood empowerment.',
    totalOrders: 645
  },
  {
    id: 'S008',
    name: 'Arjun Mehta',
    company: 'Agra Marble Art',
    location: 'Agra, Uttar Pradesh',
    avatar: 'assets/images/seller_anand.png',
    since: 2012,
    rating: 4.9,
    reviews: 389,
    productsListed: 56,
    exportCountries: ['US', 'UK', 'FR', 'AE', 'IT'],
    exportCountryNames: ['USA', 'UK', 'France', 'UAE', 'Italy'],
    responseRate: 98,
    responseTime: '2 hours',
    verified: true,
    category: 'Marble Handicraft',
    bio: 'Agra Marble Art continues the 400-year tradition of Mughal pietra dura inlay work. Our master craftsmen create intricate marble sculptures, table tops, and decorative pieces using the same techniques used to build the Taj Mahal.',
    totalOrders: 1870
  }
];

/* ── Products ── */
const GK_PRODUCTS = [
  {
    id: 'P001',
    name: 'Banarasi Silk Saree — Deep Crimson Gold',
    category: 'sarees',
    categoryName: 'Silk Sarees',
    sellerId: 'S001',
    price_inr: 8900,
    moq: 1,
    qty: 45,
    rating: 4.9,
    reviewCount: 214,
    origin: 'Varanasi, India',
    material: 'Pure Silk, Gold Zari',
    dimensions: '5.5m × 1.2m',
    weight: '800g',
    deliveryDays: '7-14 business days',
    images: [
      'assets/images/banarasi_saree.png',
      'assets/images/handwoven_shawl.png',
      'assets/images/home_decor.png',
      'assets/images/indian_jewelry.png',
      'assets/images/hero_banner.png'
    ],
    description: 'Authentic hand-woven Banarasi silk saree from the legendary weavers of Varanasi. Each saree takes 15-25 days to complete, featuring intricate gold zari brocade with traditional motifs of flowers, paisleys, and geometric patterns. The rich crimson base is woven from the finest pure silk threads. Perfect for weddings, festivals, and ceremonial occasions.',
    specifications: {
      'Fabric Type': 'Katan Silk (Pure Silk)',
      'Weave': 'Zari Brocade (Handloom)',
      'Blouse Piece': 'Included (0.8m)',
      'Zari Type': '100% Pure Gold Zari',
      'Wash Care': 'Dry clean only',
      'GSI Certified': 'Yes — Handloom Mark'
    },
    tags: ['saree', 'silk', 'banarasi', 'wedding', 'traditional'],
    featured: true,
    badge: 'Best Seller'
  },
  {
    id: 'P002',
    name: 'Ornate Brass Temple Lamp (Diya)',
    category: 'brass',
    categoryName: 'Brass Artifacts',
    sellerId: 'S002',
    price_inr: 4500,
    moq: 2,
    qty: 120,
    rating: 4.8,
    reviewCount: 187,
    origin: 'Kumbakonam, Tamil Nadu',
    material: 'Pure Brass (90% copper)',
    dimensions: '45cm × 18cm × 18cm',
    weight: '2.4kg',
    deliveryDays: '10-18 business days',
    images: [
      'assets/images/brass_lamp.png',
      'assets/images/home_decor.png',
      'assets/images/indian_spices.png',
      'assets/images/marble_handicraft.png',
      'assets/images/wooden_elephant.png'
    ],
    description: 'A masterpiece of South Indian temple metalcraft, this standing brass diya (oil lamp) is handcrafted using the ancient Panchaloha technique. Featuring a multi-tier stem with intricate peacock and lotus motifs hand-engraved by master craftsmen. Creates a warm, spiritual ambience at home altars, living rooms, or as a decorative centerpiece.',
    specifications: {
      'Metal': 'Pure Brass — 90% Copper Alloy',
      'Craft': 'Hand-engraved, sand-cast',
      'Finish': 'Natural brass polish',
      'Wick Holders': '5 wicks',
      'Oil Capacity': '200ml',
      'Care': 'Polish with lemon/tamarind paste'
    },
    tags: ['brass', 'lamp', 'diya', 'temple', 'decor'],
    featured: true,
    badge: 'Artisan Pick'
  },
  {
    id: 'P003',
    name: 'Handmade Terracotta Flower Vase',
    category: 'pottery',
    categoryName: 'Pottery & Terracotta',
    sellerId: 'S003',
    price_inr: 950,
    moq: 5,
    qty: 200,
    rating: 4.7,
    reviewCount: 98,
    origin: 'Bishnupur, West Bengal',
    material: 'Terracotta Clay',
    dimensions: '30cm × 14cm diameter',
    weight: '600g',
    deliveryDays: '8-15 business days',
    images: [
      'assets/images/terracotta_pot.png',
      'assets/images/home_decor.png',
      'assets/images/indian_spices.png',
      'assets/images/copper_bottle.png',
      'assets/images/brass_lamp.png'
    ],
    description: 'A beautiful hand-shaped terracotta vase from the pottery capital of Bengal — Bishnupur. Crafted from local red clay, kiln-fired at high temperatures, and decorated with traditional folk motifs using natural pigments. Each vase is unique, carrying the fingerprints of the artisan who shaped it. Suitable for fresh flowers, dried arrangements, or as standalone decor.',
    specifications: {
      'Clay Type': 'Local red terracotta',
      'Firing': 'High-temperature kiln fired',
      'Finish': 'Natural pigment painted',
      'Waterproofing': 'Lacquer sealed inside',
      'Craft Style': 'Bishnupur folk art',
      'Eco-Friendly': 'Yes — 100% natural materials'
    },
    tags: ['pottery', 'terracotta', 'vase', 'folk art', 'eco'],
    featured: false,
    badge: 'Eco Pick'
  },
  {
    id: 'P004',
    name: 'Hand-Carved Teak Elephant Sculpture',
    category: 'woodcraft',
    categoryName: 'Wooden Carvings',
    sellerId: 'S004',
    price_inr: 2200,
    moq: 1,
    qty: 80,
    rating: 4.8,
    reviewCount: 165,
    origin: 'Jaipur, Rajasthan',
    material: 'Sheesham Teak Wood',
    dimensions: '22cm × 10cm × 18cm',
    weight: '900g',
    deliveryDays: '10-20 business days',
    images: [
      'assets/images/wooden_elephant.png',
      'assets/images/home_decor.png',
      'assets/images/marble_handicraft.png',
      'assets/images/brass_lamp.png',
      'assets/images/terracotta_pot.png'
    ],
    description: 'A stunning hand-carved wooden elephant from the master woodworkers of Jaipur. Crafted from premium sheesham (Indian rosewood), this sculpture features a raised trunk — a symbol of good fortune — with exquisitely painted saddle cloth in gold and jewel tones. Each elephant takes 3-4 days to carve and paint by individual artisans.',
    specifications: {
      'Wood Type': 'Sheesham (Indian Rosewood)',
      'Paint': 'Non-toxic acrylic with gold leaf',
      'Carving': '100% hand-carved',
      'Finish': 'Lacquer coated',
      'Craft': 'Jaipur traditional woodcraft',
      'Symbolism': 'Raised trunk = good luck'
    },
    tags: ['wooden', 'elephant', 'sculpture', 'rajasthan', 'decor'],
    featured: true,
    badge: 'Trending'
  },
  {
    id: 'P005',
    name: 'Organic Assam First Flush Tea (250g)',
    category: 'organic-tea',
    categoryName: 'Tea & Coffee',
    sellerId: 'S005',
    price_inr: 650,
    moq: 10,
    qty: 500,
    rating: 4.9,
    reviewCount: 312,
    origin: 'Jorhat, Assam',
    material: '100% Organic Tea Leaves',
    dimensions: '15cm × 8cm × 5cm (box)',
    weight: '250g',
    deliveryDays: '5-10 business days',
    images: [
      'assets/images/assam_tea.png',
      'assets/images/indian_spices.png',
      'assets/images/home_decor.png',
      'assets/images/copper_bottle.png',
      'assets/images/hero_banner.png'
    ],
    description: 'Exceptional single-estate organic Assam tea from the Brahmaputra valley — harvested during the coveted First Flush season (March-April) when the season\'s freshest young leaves produce a bright, brisk cup with a delicate muscatel character. USDA Organic certified, handpicked by experienced women tea pluckers. A true taste of authentic Assam.',
    specifications: {
      'Grade': 'TGFOP1 (Tippy Golden Flowery Orange Pekoe)',
      'Flush': 'First Flush — Spring harvest',
      'Certification': 'USDA Organic, Rainforest Alliance',
      'Processing': 'CTC & Orthodox',
      'Brewing': '3-4 min at 90°C',
      'Cups per pack': 'Approx. 125 cups'
    },
    tags: ['tea', 'organic', 'assam', 'first-flush', 'export'],
    featured: true,
    badge: 'Top Rated'
  },
  {
    id: 'P006',
    name: 'Pure Copper Water Bottle (1L)',
    category: 'copper',
    categoryName: 'Copper Products',
    sellerId: 'S006',
    price_inr: 799,
    moq: 6,
    qty: 350,
    rating: 4.8,
    reviewCount: 223,
    origin: 'Moradabad, Uttar Pradesh',
    material: 'Pure Copper (99.5%)',
    dimensions: '28cm × 8cm diameter',
    weight: '380g',
    deliveryDays: '7-12 business days',
    images: [
      'assets/images/copper_bottle.png',
      'assets/images/brass_lamp.png',
      'assets/images/home_decor.png',
      'assets/images/indian_spices.png',
      'assets/images/assam_tea.png'
    ],
    description: 'An Ayurvedic wellness essential — our pure 99.5% copper water bottle is hand-hammered by traditional Moradabad craftsmen with intricate floral engravings. Store water overnight for 8+ hours to enjoy naturally ionized, alkaline copper water known for antimicrobial properties. Leakproof screw cap, food-safe, no lacquer coating.',
    specifications: {
      'Copper Purity': '99.5% pure copper',
      'Capacity': '1000ml (1 litre)',
      'Coating': 'None — fully natural copper',
      'Care': 'Hand wash only, occasional lemon cleaning',
      'Certification': 'BIS and food-safe tested',
      'Engraving': 'Hand-hammered floral pattern'
    },
    tags: ['copper', 'bottle', 'ayurveda', 'wellness', 'eco'],
    featured: false,
    badge: 'Wellness Pick'
  },
  {
    id: 'P007',
    name: 'Handmade Jute Tote Bag — Block Print',
    category: 'bags',
    categoryName: 'Handmade Bags',
    sellerId: 'S007',
    price_inr: 599,
    moq: 12,
    qty: 420,
    rating: 4.7,
    reviewCount: 87,
    origin: 'Kolkata, West Bengal',
    material: 'Natural Jute, Organic Dye',
    dimensions: '42cm × 38cm × 12cm',
    weight: '250g',
    deliveryDays: '8-14 business days',
    images: [
      'assets/images/jute_bag.png',
      'assets/images/home_decor.png',
      'assets/images/handwoven_shawl.png',
      'assets/images/terracotta_pot.png',
      'assets/images/hero_banner.png'
    ],
    description: 'Eco-conscious and beautifully crafted, this handmade jute tote bag features traditional Indian block-printing in indigo and rust tones. Made by a women\'s cooperative in rural West Bengal, each bag supports livelihood programs for artisan families. The sturdy natural jute handles 10+ kg load. 100% biodegradable, zero synthetic material.',
    specifications: {
      'Material': 'Natural golden jute',
      'Print': 'Hand block-printed with organic dye',
      'Handle': 'Reinforced jute braided handles',
      'Lining': 'Unlined / breathable',
      'Load': 'Tested to 12kg',
      'Care': 'Hand wash in cold water'
    },
    tags: ['jute', 'bag', 'eco', 'handmade', 'sustainable'],
    featured: false,
    badge: 'Eco Favourite'
  },
  {
    id: 'P008',
    name: 'Kashmiri Pashmina Shawl — Paisley Embroidery',
    category: 'textiles',
    categoryName: 'Textiles & Fabric',
    sellerId: 'S001',
    price_inr: 12500,
    moq: 1,
    qty: 28,
    rating: 4.9,
    reviewCount: 143,
    origin: 'Srinagar, Kashmir',
    material: 'Pure Pashmina (Grade A)',
    dimensions: '200cm × 90cm',
    weight: '150g',
    deliveryDays: '12-20 business days',
    images: [
      'assets/images/handwoven_shawl.png',
      'assets/images/banarasi_saree.png',
      'assets/images/indian_jewelry.png',
      'assets/images/home_decor.png',
      'assets/images/hero_banner.png'
    ],
    description: 'Grade A pure pashmina shawl from the valleys of Kashmir, embroidered with the traditional tilla (gold thread) paisley pattern — a motif that has adorned Kashmiri craft for centuries. The ultra-fine cashmere wool is sourced from Himalayan Changthangi goats. So light it can pass through a ring, yet warm enough for sub-zero temperatures.',
    specifications: {
      'Wool Grade': 'Grade A Pashmina — 12-14 microns',
      'Embroidery': 'Hand-embroidered tilla work',
      'Ply': 'Double ply for durability',
      'GI Tag': 'Kashmir Pashmina GI Certified',
      'Care': 'Dry clean or gentle hand wash',
      'Weight': '150g — ultra-lightweight'
    },
    tags: ['pashmina', 'shawl', 'kashmir', 'luxury', 'embroidery'],
    featured: true,
    badge: 'Luxury'
  },
  {
    id: 'P009',
    name: 'White Marble Taj Mahal Sculpture (6")',
    category: 'marble',
    categoryName: 'Marble Handicraft',
    sellerId: 'S008',
    price_inr: 3800,
    moq: 1,
    qty: 64,
    rating: 4.9,
    reviewCount: 276,
    origin: 'Agra, Uttar Pradesh',
    material: 'Makrana White Marble',
    dimensions: '15cm × 10cm × 10cm',
    weight: '1.2kg',
    deliveryDays: '10-18 business days',
    images: [
      'assets/images/marble_handicraft.png',
      'assets/images/wooden_elephant.png',
      'assets/images/brass_lamp.png',
      'assets/images/home_decor.png',
      'assets/images/indian_jewelry.png'
    ],
    description: 'A miniature masterpiece of the Taj Mahal, carved from pristine Makrana white marble — the same marble used in the original Taj Mahal. Master craftsmen in Agra spend days intricately carving the architectural details and inlaying colored stone in the traditional pietra dura style. The ideal gift representing India\'s architectural heritage.',
    specifications: {
      'Marble': 'Makrana White Marble (Rajasthan)',
      'Craft': 'Pietra dura inlay + hand carving',
      'Inlay Stones': 'Lapis, turquoise, malachite',
      'Finish': 'Hand-polished marble finish',
      'UNESCO': 'Traditional Agra inlay art',
      'Gift Pack': 'Included with certificate'
    },
    tags: ['marble', 'taj mahal', 'agra', 'gift', 'heritage'],
    featured: true,
    badge: 'Heritage Craft'
  },
  {
    id: 'P010',
    name: 'Kundan Meenakari Necklace Set',
    category: 'jewelry',
    categoryName: 'Jewelry',
    sellerId: 'S004',
    price_inr: 6500,
    moq: 1,
    qty: 38,
    rating: 4.8,
    reviewCount: 132,
    origin: 'Jaipur, Rajasthan',
    material: 'Brass, Kundan, Enamel',
    dimensions: 'Necklace: 42cm + earrings',
    weight: '120g',
    deliveryDays: '12-20 business days',
    images: [
      'assets/images/indian_jewelry.png',
      'assets/images/banarasi_saree.png',
      'assets/images/home_decor.png',
      'assets/images/handwoven_shawl.png',
      'assets/images/marble_handicraft.png'
    ],
    description: 'A regal Kundan Meenakari jewelry set from Jaipur — the jewelry capital of India. This necklace set features the distinctive Rajput combination of Kundan stone-setting (uncut polished gemstones set in gold foil) with vibrant Meenakari enamel work on the reverse. Worn by Rajput queens for centuries, now handcrafted for the modern connoisseur.',
    specifications: {
      'Base Metal': 'Brass with gold plating',
      'Stones': 'Kundan (uncut glass/gems)',
      'Enamel': 'Meenakari — 5 colors',
      'Includes': 'Necklace + earrings + maang tikka',
      'Closure': 'Hook with extender',
      'Packaging': 'Velvet gift box'
    },
    tags: ['jewelry', 'kundan', 'meenakari', 'jaipur', 'bridal'],
    featured: false,
    badge: 'Bridal Pick'
  },
  {
    id: 'P011',
    name: 'Organic Spice Gift Box (8 varieties)',
    category: 'spices',
    categoryName: 'Organic Spices',
    sellerId: 'S005',
    price_inr: 1200,
    moq: 5,
    qty: 300,
    rating: 4.8,
    reviewCount: 189,
    origin: 'Kerala & Rajasthan',
    material: 'Organic dried spices',
    dimensions: '25cm × 20cm × 8cm',
    weight: '400g',
    deliveryDays: '5-10 business days',
    images: [
      'assets/images/indian_spices.png',
      'assets/images/assam_tea.png',
      'assets/images/home_decor.png',
      'assets/images/copper_bottle.png',
      'assets/images/hero_banner.png'
    ],
    description: 'A curated gift box of 8 premium organic Indian spices — the flavors that built trade routes and captured the world. Includes: saffron, green cardamom, black pepper, turmeric, cumin, coriander, fenugreek, and garam masala blend. USDA Organic certified, sourced directly from small family farms. Zero additives, zero preservatives.',
    specifications: {
      'Contents': '8 spices × 50g each',
      'Certification': 'USDA Organic + FSSAI',
      'Saffron': 'Kashmir Grade A+',
      'Shelf Life': '18 months from packing',
      'Packaging': 'Eco kraft gift box with jars',
      'Sourcing': 'Direct farmer partnerships'
    },
    tags: ['spices', 'organic', 'gift', 'saffron', 'export'],
    featured: false,
    badge: 'Gift Set'
  },
  {
    id: 'P012',
    name: 'Hand-Painted Madhubani Wall Art',
    category: 'paintings',
    categoryName: 'Traditional Paintings',
    sellerId: 'S003',
    price_inr: 2800,
    moq: 1,
    qty: 52,
    rating: 4.7,
    reviewCount: 76,
    origin: 'Mithila, Bihar',
    material: 'Handmade paper, natural pigments',
    dimensions: '60cm × 45cm',
    weight: '200g',
    deliveryDays: '8-15 business days',
    images: [
      'assets/images/home_decor.png',
      'assets/images/terracotta_pot.png',
      'assets/images/banarasi_saree.png',
      'assets/images/indian_jewelry.png',
      'assets/images/brass_lamp.png'
    ],
    description: 'An authentic Madhubani (Mithila) painting from Bihar — one of India\'s oldest and most celebrated folk art traditions, dating back 2500 years. Hand-painted by certified Mithila artisans on handmade paper using natural pigments derived from plants, flowers, and minerals. Features the iconic grid-style filled with mythological scenes, nature motifs, and geometric patterns.',
    specifications: {
      'Style': 'Madhubani / Mithila art',
      'Medium': 'Natural pigments + black ink',
      'Paper': 'Handmade Lokta paper',
      'Motifs': 'Krishna Radha, peacock, lotus',
      'Artist': 'GI-certified Mithila artisan',
      'Frame': 'Unframed (frame ready)'
    },
    tags: ['painting', 'madhubani', 'folk art', 'bihar', 'wall art'],
    featured: false,
    badge: 'Heritage Art'
  }
];

/* ── Pre-seeded Orders ── */
const GK_ORDERS = [
  {
    id: 'GK104523',
    productId: 'P001',
    productName: 'Banarasi Silk Saree — Deep Crimson Gold',
    sellerId: 'S001',
    qty: 2,
    price_inr: 17800,
    currency: 'USD',
    buyerName: 'Emma Wilson',
    buyerCountry: 'United States',
    shippingMethod: 'Air Freight',
    placedDate: '2026-05-12',
    currentStep: 6,
    steps: [
      { name: 'Order Placed',        icon: '📋', done: true,   date: '12 May 2026, 10:30 AM',  desc: 'Order confirmed and payment received' },
      { name: 'Seller Accepted',     icon: '✅', done: true,   date: '12 May 2026, 2:15 PM',   desc: 'Priya Handloom accepted your order' },
      { name: 'Packed',              icon: '📦', done: true,   date: '14 May 2026, 11:00 AM',  desc: 'Item carefully packed and quality checked' },
      { name: 'Dispatched',          icon: '🚚', done: true,   date: '15 May 2026, 9:00 AM',   desc: 'Shipped via DHL Express from Varanasi' },
      { name: 'In Transit',          icon: '✈️', done: true,   date: '16 May 2026, 6:30 AM',   desc: 'En route from Mumbai to New York' },
      { name: 'Customs Clearance',   icon: '🛂', done: true,   date: '18 May 2026, 3:00 PM',   desc: 'Cleared US Customs — JFK facility' },
      { name: 'Out For Delivery',    icon: '🏃', done: false,  date: 'Expected: 20 May 2026',  desc: 'With local courier — FedEx' },
      { name: 'Delivered',           icon: '🎉', done: false,  date: 'Expected: 20 May 2026',  desc: 'Delivery to your address' }
    ]
  },
  {
    id: 'GK105812',
    productId: 'P009',
    productName: 'White Marble Taj Mahal Sculpture (6")',
    sellerId: 'S008',
    qty: 3,
    price_inr: 11400,
    currency: 'GBP',
    buyerName: 'John Peterson',
    buyerCountry: 'Canada',
    shippingMethod: 'Standard Shipping',
    placedDate: '2026-06-01',
    currentStep: 3,
    steps: [
      { name: 'Order Placed',        icon: '📋', done: true,   date: '01 Jun 2026, 8:00 AM',   desc: 'Order confirmed and payment received' },
      { name: 'Seller Accepted',     icon: '✅', done: true,   date: '01 Jun 2026, 11:30 AM',  desc: 'Agra Marble Art accepted your order' },
      { name: 'Packed',              icon: '📦', done: true,   date: '04 Jun 2026, 2:00 PM',   desc: 'Packed with protective foam in wooden crate' },
      { name: 'Dispatched',          icon: '🚚', done: false,  date: 'Expected: 08 Jun 2026',  desc: 'Will be shipped via India Post Express' },
      { name: 'In Transit',          icon: '✈️', done: false,  date: 'Expected: 10 Jun 2026',  desc: 'International transit' },
      { name: 'Customs Clearance',   icon: '🛂', done: false,  date: 'Expected: 14 Jun 2026',  desc: 'Canada Border Services' },
      { name: 'Out For Delivery',    icon: '🏃', done: false,  date: 'Expected: 17 Jun 2026',  desc: 'Local delivery' },
      { name: 'Delivered',           icon: '🎉', done: false,  date: 'Expected: 17 Jun 2026',  desc: 'Delivery to your address' }
    ]
  },
  {
    id: 'GK106908',
    productId: 'P005',
    productName: 'Organic Assam First Flush Tea (250g)',
    sellerId: 'S005',
    qty: 20,
    price_inr: 13000,
    currency: 'EUR',
    buyerName: 'Maria Lopez',
    buyerCountry: 'Spain',
    shippingMethod: 'Sea Freight',
    placedDate: '2026-06-18',
    currentStep: 1,
    steps: [
      { name: 'Order Placed',        icon: '📋', done: true,   date: '18 Jun 2026, 4:30 PM',   desc: 'Order confirmed and payment received' },
      { name: 'Seller Accepted',     icon: '✅', done: false,  date: 'Expected: 19 Jun 2026',  desc: 'Awaiting Assam Tea Valley confirmation' },
      { name: 'Packed',              icon: '📦', done: false,  date: 'Expected: 21 Jun 2026',  desc: 'Packing and quality check' },
      { name: 'Dispatched',          icon: '🚚', done: false,  date: 'Expected: 25 Jun 2026',  desc: 'Sea freight loading at JNPT Mumbai' },
      { name: 'In Transit',          icon: '✈️', done: false,  date: 'Expected: 10 Jul 2026',  desc: 'Sea freight via Suez Canal' },
      { name: 'Customs Clearance',   icon: '🛂', done: false,  date: 'Expected: 20 Jul 2026',  desc: 'Spain customs clearance' },
      { name: 'Out For Delivery',    icon: '🏃', done: false,  date: 'Expected: 23 Jul 2026',  desc: 'Last mile delivery' },
      { name: 'Delivered',           icon: '🎉', done: false,  date: 'Expected: 24 Jul 2026',  desc: 'Delivery to your warehouse' }
    ]
  }
];

/* ── Reviews ── */
const GK_REVIEWS = [
  {
    id: 'R001',
    productId: 'P001',
    buyerName: 'Emma Wilson',
    buyerCountry: 'USA',
    buyerAvatar: '🇺🇸',
    rating: 5,
    date: '2026-04-15',
    text: 'Absolutely breathtaking! The Banarasi saree exceeded all my expectations. The zari work is incredibly intricate and the silk quality is superior to anything I\'ve bought before. Priya\'s team packed it beautifully in a hand-embroidered pouch. Will definitely order again!'
  },
  {
    id: 'R002',
    productId: 'P009',
    buyerName: 'John Peterson',
    buyerCountry: 'Canada',
    buyerAvatar: '🇨🇦',
    rating: 5,
    date: '2026-05-02',
    text: 'The Taj Mahal sculpture is a work of art. The inlay work is incredibly detailed — you can see each tiny stone perfectly placed. Packaging was excellent — wrapped in foam and sent in a wooden crate. Arrived without a scratch after the long journey from Agra.'
  },
  {
    id: 'R003',
    productId: 'P005',
    buyerName: 'Maria Lopez',
    buyerCountry: 'Spain',
    buyerAvatar: '🇪🇸',
    rating: 5,
    date: '2026-03-28',
    text: 'The Assam tea is absolutely divine — nothing like the tea bags from the supermarket! Rich, malty, and incredibly fresh. I ordered for my specialty tea shop and my customers are already asking for more. Exactly as described, excellent communication from the seller.'
  },
  {
    id: 'R004',
    productId: 'P002',
    buyerName: 'Ahmed Al Rashid',
    buyerCountry: 'UAE',
    buyerAvatar: '🇦🇪',
    rating: 5,
    date: '2026-04-10',
    text: 'Very satisfied with the brass lamp — it now holds pride of place in my majlis. The workmanship is exceptional and the peacock engravings are beautifully detailed. Arrived in 12 days with careful packaging. GlobalKart made it easy to connect with such talented Indian craftsmen.'
  },
  {
    id: 'R005',
    productId: 'P008',
    buyerName: 'Sophie Martin',
    buyerCountry: 'France',
    buyerAvatar: '🇫🇷',
    rating: 5,
    date: '2026-05-20',
    text: 'The pashmina shawl is absolute luxury! So light yet so warm — I wore it in the Paris winter and was perfectly comfortable. The paisley embroidery is exquisite. The GI tag certificate gives authenticity. Worth every euro — a true investment piece.'
  },
  {
    id: 'R006',
    productId: 'P004',
    buyerName: 'Liam O\'Brien',
    buyerCountry: 'Ireland',
    buyerAvatar: '🇮🇪',
    rating: 4,
    date: '2026-05-08',
    text: 'Lovely wooden elephant, excellent craftsmanship and paint detail. Slight delay in shipping but the seller communicated throughout. Would recommend for anyone looking for authentic Indian decor.'
  },
  {
    id: 'R007',
    productId: 'P006',
    buyerName: 'Yuki Tanaka',
    buyerCountry: 'Japan',
    buyerAvatar: '🇯🇵',
    rating: 5,
    date: '2026-05-14',
    text: 'The copper bottle is beautiful and functional. I\'ve been drinking copper-charged water for 2 months now and feel great. The engraving is very fine. Japanese customers really appreciate the quality craftsmanship from Moradabad.'
  },
  {
    id: 'R008',
    productId: 'P010',
    buyerName: 'Aisha Patel',
    buyerCountry: 'UK',
    buyerAvatar: '🇬🇧',
    rating: 5,
    date: '2026-06-01',
    text: 'I bought this kundan set for my daughter\'s wedding and it was the star of the show! The meenakari colors are vibrant and the stones shine beautifully. The velvet gift box made presentation perfect. Priced very fairly for the quality — would easily sell for 3x in London shops.'
  }
];

/* ── Impact Stories ── */
const GK_IMPACT = [
  {
    name: 'Priya Sharma',
    title: 'The Weaver from Varanasi',
    location: 'Varanasi, UP',
    image: 'assets/images/seller_priya.png',
    story: 'Priya learned weaving from her grandmother at age 12. Today she leads a 24-artisan cooperative exporting Banarasi sarees to 12 countries, earning 4x her previous income.'
  },
  {
    name: 'Anand Krishnan',
    title: 'The Metal Artist of Tamil Nadu',
    location: 'Kumbakonam, TN',
    image: 'assets/images/seller_anand.png',
    story: 'Anand\'s family has cast brass temples lamps for 3 generations. GlobalKart helped him reach buyers in the Middle East and Singapore, tripling his workshop income.'
  },
  {
    name: 'Sunita Patra',
    title: 'The Potter of West Bengal',
    location: 'Bishnupur, WB',
    image: 'assets/images/seller_priya.png',
    story: 'Sunita runs a women\'s pottery collective with 18 village women. She started selling online in 2022. Her terracotta art now ships to Japan, USA, and France.'
  },
  {
    name: 'Meena Das',
    title: 'The Eco Entrepreneur',
    location: 'Kolkata, WB',
    image: 'assets/images/seller_priya.png',
    story: 'Meena leads 35 rural women making eco-friendly jute products. Her cooperative earns fair wages while eliminating plastic waste — winning the State Women\'s Empowerment Award.'
  }
];

/* ── Collections ── */
const GK_COLLECTIONS = [
  {
    id: 'C001',
    name: 'Festival Gifting',
    description: 'Curated authentic Indian gifts for every celebration',
    image: 'assets/images/hero_banner.png',
    productIds: ['P001', 'P009', 'P010', 'P011', 'P012']
  },
  {
    id: 'C002',
    name: 'Home Décor Luxury',
    description: 'Transform your living space with premium Indian artisan pieces',
    image: 'assets/images/home_decor.png',
    productIds: ['P002', 'P003', 'P004', 'P009', 'P012']
  },
  {
    id: 'C003',
    name: 'Organic India',
    description: 'Pure, certified organic products from farm to your home',
    image: 'assets/images/assam_tea.png',
    productIds: ['P005', 'P006', 'P007', 'P011']
  },
  {
    id: 'C004',
    name: 'Traditional Textiles',
    description: 'Centuries-old weaving traditions, preserved for the modern world',
    image: 'assets/images/banarasi_saree.png',
    productIds: ['P001', 'P008', 'P010', 'P012']
  }
];

/* ── Shipping Methods ── */
const GK_SHIPPING = [
  { id: 'standard',  name: 'Standard Shipping',  icon: '📦', days: '15-30 days', note: 'Most economical',  multiplier: 1.0 },
  { id: 'express',   name: 'Express Shipping',    icon: '⚡', days: '7-12 days',  note: 'Faster delivery', multiplier: 2.2 },
  { id: 'air',       name: 'Air Freight',         icon: '✈️', days: '5-8 days',   note: 'For urgent orders', multiplier: 3.5 },
  { id: 'sea',       name: 'Sea Freight',         icon: '🚢', days: '30-45 days', note: 'Best for bulk',   multiplier: 0.6 },
  { id: 'pickup',    name: 'Pickup from Seller',  icon: '🏭', days: '0 days',     note: 'Self arrange',    multiplier: 0 }
];

/* ── Payment Options ── */
const GK_PAYMENT_METHODS = [
  { id: 'card',       name: 'Credit / Debit Card', icon: '💳', popular: true },
  { id: 'paypal',     name: 'PayPal',              icon: '🔵', popular: true },
  { id: 'upi',        name: 'UPI',                 icon: '📱', popular: false },
  { id: 'netbanking', name: 'Net Banking',         icon: '🏦', popular: false },
  { id: 'wallet',     name: 'Digital Wallet',      icon: '👝', popular: false }
];

/* ── Helper Functions ── */

/** Convert INR to selected currency and format */
function gkFormatPrice(inr, currency = 'INR', decimals = 2) {
  const rate = GK_RATES[currency] || 1;
  const symbol = GK_SYMBOLS[currency] || '₹';
  const converted = inr * rate;

  if (currency === 'INR') {
    return `₹${Math.round(converted).toLocaleString('en-IN')}`;
  }

  if (converted < 1) {
    return `${symbol}${converted.toFixed(4)}`;
  }

  return `${symbol}${converted.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
}

/** Get seller by ID */
function gkGetSeller(id) {
  return GK_SELLERS.find(s => s.id === id) || null;
}

/** Get product by ID */
function gkGetProduct(id) {
  return GK_PRODUCTS.find(p => p.id === id) || null;
}

/** Get products by category */
function gkGetByCategory(catId) {
  return GK_PRODUCTS.filter(p => p.category === catId);
}

/** Get order by ID */
function gkGetOrder(orderId) {
  return GK_ORDERS.find(o => o.id.toUpperCase() === orderId.toUpperCase()) || null;
}

/** Generate order ID */
function gkGenerateOrderId() {
  return 'GK' + Math.floor(100000 + Math.random() * 900000);
}

/** Render star rating HTML */
function gkStars(rating) {
  const full  = Math.floor(rating);
  const half  = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}

/** Current currency (stored in localStorage) */
function gkGetCurrency() {
  return localStorage.getItem('gk_currency') || 'INR';
}

function gkSetCurrency(cur) {
  localStorage.setItem('gk_currency', cur);
  document.dispatchEvent(new CustomEvent('gk:currency-changed', { detail: { currency: cur } }));
}

/** Wishlist helpers */
function gkGetWishlist() {
  return JSON.parse(localStorage.getItem('gk_wishlist') || '[]');
}

function gkToggleWishlist(productId) {
  let list = gkGetWishlist();
  if (list.includes(productId)) {
    list = list.filter(id => id !== productId);
  } else {
    list.push(productId);
  }
  localStorage.setItem('gk_wishlist', JSON.stringify(list));
  document.dispatchEvent(new CustomEvent('gk:wishlist-changed', { detail: { list } }));
  return list;
}

function gkIsWishlisted(productId) {
  return gkGetWishlist().includes(productId);
}

/** Cart helpers */
function gkGetCart() {
  return JSON.parse(localStorage.getItem('gk_cart') || 'null');
}

function gkSetCart(cartData) {
  localStorage.setItem('gk_cart', JSON.stringify(cartData));
}

function gkClearCart() {
  localStorage.removeItem('gk_cart');
}
