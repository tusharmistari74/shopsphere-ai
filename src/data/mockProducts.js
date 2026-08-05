export const SHOPPING_PERSONALITIES = [
  { id: 'budget_saver', name: '💰 Budget Saver', desc: 'Maximizes value per currency unit, prioritizes deals & cashback' },
  { id: 'tech_enthusiast', name: '⚡ Tech Enthusiast', desc: 'Wants latest specs, cutting-edge features & trends' },
  { id: 'premium_buyer', name: '👑 Premium Buyer', desc: 'Prioritizes uncompromised quality, brand prestige & craftsmanship' },
  { id: 'sustainability', name: '🌱 Sustainability Focused', desc: 'Values eco-friendly, repairable & ethical products' },
  { id: 'student', name: '🎓 Student', desc: 'Needs best value, portability & academic longevity' },
  { id: 'business', name: '🏢 Business User', desc: 'Prioritizes enterprise security, reliability & ROI' },
  { id: 'creative', name: '🎥 Creative Professional', desc: 'Requires peak color accuracy, render speeds & storage' },
  { id: 'gamer', name: '🎮 Gamer', desc: 'Demands high FPS, cooling, low latency & display refresh' },
  { id: 'minimalist', name: '🧘 Minimalist', desc: 'Prefers clean simplicity and essential feature set' },
  { id: 'impulse', name: '⚡ Impulse Buyer', desc: 'Needs thoughtful decision assistance and anti-buyer-remorse checks' }
];

export const USER_PERSONAS = [
  { id: 'all', name: 'General Buyer', icon: 'User' },
  { id: 'student', name: '🎓 Student', desc: 'Portability, battery, budget & note-taking' },
  { id: 'developer', name: '💻 Software / AI Engineer', desc: 'High RAM, CPU cores & multi-display' },
  { id: 'creative', name: '🎨 Creator / Video Editor', desc: 'Color accuracy, GPU rendering & fast storage' },
  { id: 'gamer', name: '🎮 Gamer', desc: 'High refresh rates, GPU power & low latency' },
  { id: 'traveler', name: '✈️ Traveler / Remote Worker', desc: 'Lightweight, ANC & durability' },
  { id: 'business', name: '💼 Business & Office', desc: 'Security, battery, ergonomics & reliability' },
  { id: 'fitness', name: '🏋️ Fitness Enthusiast', desc: 'Heart rate, GPS accuracy & water resistance' }
];

export const SPECIALIZED_MODES = [
  { id: 'standard', name: '🌐 Standard Mode', icon: 'Sparkles', color: '#6366f1' },
  { id: 'student', name: '🎓 Student Mode', icon: 'GraduationCap', color: '#3b82f6' },
  { id: 'gamer', name: '🎮 Gamer Mode', icon: 'Gamepad2', color: '#ec4899' },
  { id: 'developer', name: '💻 Developer Mode', icon: 'Code', color: '#10b981' },
  { id: 'creator', name: '🎥 Creator Mode', icon: 'Video', color: '#f59e0b' },
  { id: 'business', name: '🏢 Business Mode', icon: 'Briefcase', color: '#8b5cf6' },
  { id: 'sustainability', name: '🌱 Sustainability Mode', icon: 'Leaf', color: '#22c55e' },
  { id: 'gift', name: '🎁 Gift Mode', icon: 'Gift', color: '#eab308' }
];

export const PRODUCT_CATEGORIES = [
  { id: 'all', name: 'All Categories', icon: 'Sparkles' },
  { id: 'laptops', name: 'Laptops & PCs', icon: 'Laptop' },
  { id: 'smartphones', name: 'Smartphones', icon: 'Smartphone' },
  { id: 'headphones', name: 'Headphones & Audio', icon: 'Headphones' },
  { id: 'smartwatches', name: 'Smartwatches & Wearables', icon: 'Watch' },
  { id: 'gaming', name: 'Gaming Consoles & Hardware', icon: 'Gamepad2' },
  { id: 'smarthome', name: 'Smart Home & Appliances', icon: 'Home' },
  { id: 'productivity', name: 'Monitors & Office Gear', icon: 'Monitor' }
];

export const MOCK_PRODUCTS = [
  // LAPTOPS
  {
    id: 'lap-1',
    name: 'Apple MacBook Air M3 (13-inch, 2024)',
    category: 'laptops',
    personas: ['student', 'developer', 'creative', 'business', 'tech_enthusiast'],
    inrPrice: 114900,
    usdPrice: 1099,
    originalInrPrice: 124900,
    originalUsdPrice: 1299,
    refurbishedInrPrice: 89900,
    refurbishedUsdPrice: 899,
    dealBadge: '🔥 ₹10,000 OFF / $200 OFF (Lowest Price in 30 Days)',
    priceTrend: 'dropping',
    priceRange: '₹1,00,000 - ₹1,20,000 / $1,000 - $1,200',
    overallScore: 96,
    performanceRating: 9.5,
    buildRating: 10.0,
    valueRating: 9.4,
    ecoScore: 9.2,
    repairabilityScore: 4.5,
    softwareSupport: '7+ Years macOS updates',
    expectedLifespan: '6 - 8 Years',
    futureProofScore: 9.5,
    trustScore: 98,
    bestFor: 'Students, software engineers on the move, and mobile creators',
    
    benchmarks: {
      ideStartupSec: 1.2,
      fullBuildMin: 2.8,
      dockerTabsPerf: 'Seamless 100+ Tabs + 3 Docker Containers',
      render4kTime: '4m 12s (DaVinci Resolve 18)',
      deltaE: '0.8 (Professional Color Accuracy)',
      gamerFps: { valorant: 120, gtaV: 60, cyberpunk: 35 },
      academicSpan: '4-Year Engineering Degree Covered'
    },

    keyFeatures: [
      'Apple M3 chip (8-core CPU / 10-core GPU)',
      '13.6-inch Liquid Retina Display (500 nits, P3 wide color)',
      'Up to 18 hours battery life',
      'Fanless completely silent thermal design',
      'MagSafe 3 charging & 1080p FaceTime HD camera'
    ],
    advantages: [
      'Unmatched performance-per-watt efficiency',
      'Best-in-class trackpad and silent typing experience',
      'All-day 18+ hour battery endurance',
      'Stunning premium CNC aluminum unibody build',
      'High resale value retention over time'
    ],
    disadvantages: [
      'Base model starts with 8GB RAM & 256GB SSD',
      'Limited to two Thunderbolt/USB4 ports',
      'Non-upgradable internal RAM and storage after purchase'
    ],
    buildQuality: 'CNC Machined Aluminum Unibody (10/10)',
    batteryLife: '18 Hours (Real World Active Usage)',
    warranty: '1 Year Apple Warranty + AppleCare+ option',
    valueForMoneyScore: 9.4,
    isOverallBest: true,
    isBestValue: false,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
    
    accessories: [
      { name: 'Anker 577 Thunderbolt 4 Docking Station', inrPrice: 16999, usdPrice: 199, reason: 'Expands dual 4K monitors and USB-A ports' },
      { name: 'Tomtoc 360 Protective Laptop Sleeve', inrPrice: 2499, usdPrice: 29, reason: 'Military-grade drop protection for daily transit' },
      { name: 'Logitech MX Master 3S Wireless Mouse', inrPrice: 8499, usdPrice: 99, reason: 'Ergonomic precision scrolling with silent clicks' }
    ],

    buyingTips: [
      'Upgrade to 16GB RAM if you plan to compile code, edit 4K video, or run Docker containers.',
      'Check Apple Official Certified Refurbished store to save up to ₹15,000 / $200 with full 1-year warranty.',
      'Apple Student Discount knocks ₹10,000 / $100 off plus includes Apple Gift Card during summer.'
    ]
  },

  {
    id: 'lap-2',
    name: 'Dell XPS 14 (2024)',
    category: 'laptops',
    personas: ['developer', 'creative', 'business', 'premium_buyer'],
    inrPrice: 169900,
    usdPrice: 1499,
    originalInrPrice: 189900,
    originalUsdPrice: 1699,
    refurbishedInrPrice: 129900,
    refurbishedUsdPrice: 1199,
    dealBadge: '⚡ 12% Price Cut',
    priceTrend: 'stable',
    priceRange: '₹1,50,000 - ₹1,80,000 / $1,400 - $1,700',
    overallScore: 91,
    performanceRating: 9.4,
    buildRating: 9.6,
    valueRating: 8.5,
    ecoScore: 8.0,
    repairabilityScore: 6.0,
    softwareSupport: '5 Years Windows 11 updates',
    expectedLifespan: '4 - 6 Years',
    futureProofScore: 9.0,
    trustScore: 95,
    bestFor: 'Windows power users, software developers, and executive office work',
    
    benchmarks: {
      ideStartupSec: 0.9,
      fullBuildMin: 2.1,
      dockerTabsPerf: 'Smooth 100+ Tabs + Full K8s Cluster',
      render4kTime: '3m 45s (Premiere Pro)',
      deltaE: '0.5 (OLED Master Color)',
      gamerFps: { valorant: 180, gtaV: 90, cyberpunk: 55 },
      academicSpan: '4+ Years Power Productivity'
    },

    keyFeatures: [
      'Intel Core Ultra 7 155H Processor (16 cores)',
      '14.5-inch 3.2K OLED Touch Display (120Hz refresh)',
      'NVIDIA GeForce RTX 4050 6GB graphics option',
      'Seamless glass haptic touchpad & touch function row',
      'Wi-Fi 7 & Bluetooth 5.4 support'
    ],
    advantages: [
      'Breathtaking 120Hz OLED screen with vivid colors',
      'Dedicated RTX graphics in a sleek compact chassis',
      'Futuristic borderless glass touch surfaces',
      'Quad-speaker spatial audio system'
    ],
    disadvantages: [
      'Capacitive touch function row lacks physical key feel',
      'Higher price point compared to competitors',
      'Slightly heavier than MacBook Air (3.6 lbs)'
    ],
    buildQuality: 'CNC Aluminum & Gorilla Glass 3 (9.5/10)',
    batteryLife: '9.5 Hours (OLED Screen Model)',
    warranty: '1 Year Dell Onsite/In-Home Service',
    valueForMoneyScore: 8.5,
    isOverallBest: false,
    isBestValue: false,
    image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80',

    accessories: [
      { name: 'Dell UltraSharp 27 4K USB-C Hub Monitor', inrPrice: 39999, usdPrice: 480, reason: '90W Power Delivery and color accurate workflow' },
      { name: 'Dell Premier Wireless ANC Headset', inrPrice: 14999, usdPrice: 180, reason: 'Crystal clear Zoom & Teams call isolation' }
    ],

    buyingTips: [
      'Opt for the FHD+ non-touch screen version if battery endurance is your primary priority over OLED screen crispness.',
      'Look for Dell seasonal coupon codes (typically 10% off).'
    ]
  },

  {
    id: 'lap-3',
    name: 'ASUS Zenbook 14 OLED (UX3405)',
    category: 'laptops',
    personas: ['student', 'budget_saver', 'creative', 'minimalist'],
    inrPrice: 89990,
    usdPrice: 899,
    originalInrPrice: 104990,
    originalUsdPrice: 1099,
    refurbishedInrPrice: 69990,
    refurbishedUsdPrice: 699,
    dealBadge: '🏆 #1 Value Champion',
    priceTrend: 'dropping',
    priceRange: '₹80,000 - ₹95,000 / $800 - $950',
    overallScore: 94,
    performanceRating: 8.8,
    buildRating: 9.0,
    valueRating: 9.8,
    ecoScore: 8.9,
    repairabilityScore: 7.0,
    softwareSupport: '5 Years Windows updates',
    expectedLifespan: '4 - 5 Years',
    futureProofScore: 8.8,
    trustScore: 96,
    bestFor: 'Budget-conscious creators, students, and everyday productivity users',
    
    benchmarks: {
      ideStartupSec: 1.5,
      fullBuildMin: 3.4,
      dockerTabsPerf: 'Handles 50 Tabs + VS Code effortlessly',
      render4kTime: '5m 10s (CapCut 4K)',
      deltaE: '1.1 (Solid Color Calibration)',
      gamerFps: { valorant: 110, gtaV: 50, cyberpunk: 28 },
      academicSpan: '4-Year College Course Ready'
    },

    keyFeatures: [
      'Intel Core Ultra 5 125H / Intel Arc Graphics',
      '14.0-inch 3K 120Hz OLED NanoEdge Display',
      '75Wh battery with up to 15 hours endurance',
      'Full I/O array (HDMI 2.1, Thunderbolt 4, USB-A)',
      'Weight: only 2.82 lbs (1.28 kg)'
    ],
    advantages: [
      'Unbeatable price-to-performance ratio',
      'Stunning 3K 120Hz OLED screen under $900 / ₹90k',
      'Full port selection without needing dongles',
      'Lightweight yet durable military-grade chassis'
    ],
    disadvantages: [
      'Speakers are clear but lack deep bass punch',
      'Webcam shutter button is slightly stiff'
    ],
    buildQuality: 'MIL-STD-810H Military Grade All-Metal (9.0/10)',
    batteryLife: '14 Hours (75Wh battery)',
    warranty: '1 Year ASUS Global Warranty',
    valueForMoneyScore: 9.8,
    isOverallBest: false,
    isBestValue: true,
    image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=800&q=80',

    accessories: [
      { name: 'ASUS Marshmallow Silent Optical Mouse', inrPrice: 2299, usdPrice: 29, reason: 'Compact magnetic carry strap mouse' },
      { name: 'Anker 737 Power Bank (24,000mAh 140W)', inrPrice: 9999, usdPrice: 120, reason: 'Rapidly charges laptop twice on travel flights' }
    ],

    buyingTips: [
      'This laptop frequently goes on sale at Best Buy / Croma for ₹79,990 / $799, making it the undisputed value champion.',
      'Great option if you want OLED colors without paying premium flagship prices.'
    ]
  },

  // SMARTPHONES
  {
    id: 'phone-1',
    name: 'Samsung Galaxy S24 Ultra',
    category: 'smartphones',
    personas: ['creative', 'business', 'gamer', 'tech_enthusiast', 'premium_buyer'],
    inrPrice: 129999,
    usdPrice: 1299,
    originalInrPrice: 139999,
    originalUsdPrice: 1419,
    refurbishedInrPrice: 94999,
    refurbishedUsdPrice: 999,
    dealBadge: '👑 Ultimate Smartphone',
    priceTrend: 'stable',
    priceRange: '₹1,20,000 - ₹1,40,000 / $1,200 - $1,400',
    overallScore: 97,
    performanceRating: 9.9,
    buildRating: 9.8,
    valueRating: 9.0,
    ecoScore: 8.4,
    repairabilityScore: 6.5,
    softwareSupport: '7 Years Android OS & Security updates',
    expectedLifespan: '5 - 7 Years',
    futureProofScore: 9.8,
    trustScore: 99,
    bestFor: 'Power users, mobile photography enthusiasts, productivity junkies, and digital artists',
    
    benchmarks: {
      render4kTime: '45s per 1-min 4K 60fps video',
      deltaE: '0.4 (AMOLED 2600 nits Anti-Reflective)',
      gamerFps: { genshinImpact: 60, bgmi: 90, callOfDuty: 120 },
      academicSpan: '7 Years OS Support'
    },

    keyFeatures: [
      'Snapdragon 8 Gen 3 for Galaxy processor',
      '6.8-inch Dynamic AMOLED 2X (1-120Hz, 2600 nits anti-reflective)',
      '200MP Main + 50MP 5x Periscope Zoom lens',
      'Integrated S Pen stylus with remote gestures',
      '7 years of Android OS updates & Galaxy AI suite'
    ],
    advantages: [
      'Most versatile smartphone camera setup in the industry',
      'Anti-reflective Gorilla Armor glass reduces glares significantly',
      'Built-in S Pen offers unmatched note-taking and drawing',
      '7 years of guaranteed security and OS upgrades',
      'Titanium frame build feels incredibly rugged'
    ],
    disadvantages: [
      'Large, heavy body (232 grams) with sharp corners',
      '45W wired charging is slower than Chinese rivals',
      'Premium top-tier pricing'
    ],
    buildQuality: 'Titanium Frame & Armor Aluminum Interior (9.8/10)',
    batteryLife: '1.5 Days (5,000 mAh)',
    warranty: '1 Year Samsung Manufacturer Warranty',
    valueForMoneyScore: 9.0,
    isOverallBest: true,
    isBestValue: false,
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=800&q=80',

    accessories: [
      { name: 'Spigen Tough Armor Case with Kickstand', inrPrice: 1999, usdPrice: 22, reason: 'Dual-layer protection against heavy drops' },
      { name: 'Samsung 45W Super Fast Charging Wall Charger', inrPrice: 2999, usdPrice: 35, reason: 'Fills 0 to 65% in 30 minutes' },
      { name: 'Galaxy Buds3 Pro Wireless Earbuds', inrPrice: 19999, usdPrice: 229, reason: 'Seamless 24-bit audio pairing with Galaxy ecosystem' }
    ],

    buyingTips: [
      'Samsung frequently offers trade-in bonuses up to ₹40,000 / $800 on old devices directly on Samsung.com.',
      'The anti-reflective glass screen coating is best preserved with anti-glare screen protectors.'
    ]
  },

  {
    id: 'phone-2',
    name: 'Google Pixel 8a',
    category: 'smartphones',
    personas: ['student', 'budget_saver', 'sustainability', 'minimalist'],
    inrPrice: 44999,
    usdPrice: 499,
    originalInrPrice: 52999,
    originalUsdPrice: 549,
    refurbishedInrPrice: 32999,
    refurbishedUsdPrice: 389,
    dealBadge: '⭐ Best Camera Under $500 / ₹45k',
    priceTrend: 'dropping',
    priceRange: '₹40,000 - ₹50,000 / $450 - $500',
    overallScore: 93,
    performanceRating: 8.4,
    buildRating: 8.7,
    valueRating: 9.7,
    ecoScore: 9.0,
    repairabilityScore: 7.5,
    softwareSupport: '7 Years Google OS & Security updates',
    expectedLifespan: '4 - 6 Years',
    futureProofScore: 9.2,
    trustScore: 97,
    bestFor: 'Budget-conscious users who prioritize camera photo quality, stock Android software, and AI features',
    
    benchmarks: {
      render4kTime: '1m 20s per 1-min 4K 30fps video',
      deltaE: '0.9 (Actua OLED Display)',
      gamerFps: { genshinImpact: 45, bgmi: 60, callOfDuty: 60 },
      academicSpan: '7 Years Guarantee'
    },

    keyFeatures: [
      'Google Tensor G3 processor + Titan M2 security coprocessor',
      '6.1-inch Actua OLED Display (120Hz smooth refresh)',
      '64MP Quad PD main camera + 13MP ultrawide with Real Tone',
      'Magic Eraser, Best Take, Audio Magic Eraser AI features',
      '7 years of continuous OS & feature drop updates'
    ],
    advantages: [
      'Best camera quality available under $500 / ₹45,000',
      'Cleanest pure Google software with 7 years support guarantee',
      'IP67 water and dust resistance rating',
      'Vibrant color choices and comfortable matte back finish'
    ],
    disadvantages: [
      'Thicker display bezels than flagship phones',
      'Charging speed capped at 18W wired / 7.5W wireless',
      'Tensor G3 warms up during heavy gaming sessions'
    ],
    buildQuality: 'Matte Composite Back & Aluminum Frame (8.7/10)',
    batteryLife: '24+ Hours (4,492 mAh adaptive battery)',
    warranty: '1 Year Google Warranty',
    valueForMoneyScore: 9.7,
    isOverallBest: false,
    isBestValue: true,
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80',

    accessories: [
      { name: 'Google Official Silicone Case', inrPrice: 2499, usdPrice: 30, reason: 'Snug fit with soft microfiber lining' },
      { name: 'Anker 313 30W GaN Charger', inrPrice: 1499, usdPrice: 16, reason: 'Compact high-efficiency USB-C wall plug' }
    ],

    buyingTips: [
      'If you love taking photos of family, pets, and outdoor scenes, this phone outperforms $800 competitors in point-and-shoot clarity.',
      'Check for carrier promotions and bank card instant discounts (typically ₹4,000 / $50 off).'
    ]
  },

  // HEADPHONES
  {
    id: 'head-1',
    name: 'Sony WH-1000XM5 Wireless Headphones',
    category: 'headphones',
    personas: ['student', 'developer', 'business', 'creative', 'minimalist'],
    inrPrice: 29990,
    usdPrice: 398,
    originalInrPrice: 34990,
    originalUsdPrice: 449,
    refurbishedInrPrice: 21990,
    refurbishedUsdPrice: 279,
    dealBadge: '✈️ #1 ANC Noise Cancelling',
    priceTrend: 'dropping',
    priceRange: '₹26,000 - ₹30,000 / $348 - $398',
    overallScore: 95,
    performanceRating: 9.6,
    buildRating: 9.2,
    valueRating: 9.3,
    ecoScore: 8.5,
    repairabilityScore: 5.5,
    softwareSupport: 'Sony Headphones App updates',
    expectedLifespan: '4 - 5 Years',
    futureProofScore: 9.2,
    trustScore: 98,
    bestFor: 'Frequent travelers, remote workers, commuters seeking industry-leading Active Noise Cancellation (ANC)',
    
    benchmarks: {
      ancAttenuation: '-30dB Engine Hum Isolation',
      batteryHours: '30 Hrs (ANC ON) / 40 Hrs (ANC OFF)',
      micClarity: '4-Beamforming Mics + AI Noise Cancellation'
    },

    keyFeatures: [
      'Integrated Processor V1 & QN1 HD Noise Cancelling Processor',
      '30-mm custom driver unit with light dome',
      'Up to 30 hours battery life with ANC enabled (40 hours ANC off)',
      '8 microphones with Auto ANC Optimizer',
      'Multipoint connection (pair 2 Bluetooth devices simultaneously)'
    ],
    advantages: [
      'World-class noise cancellation block out engine hum and office noise',
      'Ultra-lightweight ergonomic headband cushion',
      'Crystal-clear call quality with 4 beamforming mics',
      'Speak-to-Chat automatically pauses music when you talk'
    ],
    disadvantages: [
      'Earcups do not fold inward like XM4 predecessor',
      'Water resistance rating is not officially IP certified'
    ],
    buildQuality: 'Soft Fit Synthetic Leather & ABS Polymer (9.2/10)',
    batteryLife: '30 Hours (ANC ON) / 40 Hours (ANC OFF)',
    warranty: '1 Year Sony Electronics Warranty',
    valueForMoneyScore: 9.3,
    isOverallBest: true,
    isBestValue: false,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',

    accessories: [
      { name: 'AirFly Pro Bluetooth Airplane Audio Transmitter', inrPrice: 4499, usdPrice: 54, reason: 'Connect wireless XM5s to airline inflight screens' },
      { name: 'Hard Shell Carrying Travel Storage Case', inrPrice: 1999, usdPrice: 25, reason: 'Reinforced travel safety in compact form' }
    ],

    buyingTips: [
      'Sony headphones regularly drop during Prime Day and Black Friday / Festive sales.',
      'Download the Sony Headphones Connect app to customize 5-band EQ settings.'
    ]
  },

  // GAMING
  {
    id: 'game-1',
    name: 'Sony PlayStation 5 Slim (Disc Edition)',
    category: 'gaming',
    personas: ['gamer', 'tech_enthusiast'],
    inrPrice: 54990,
    usdPrice: 499,
    originalInrPrice: 59990,
    originalUsdPrice: 549,
    refurbishedInrPrice: 41990,
    refurbishedUsdPrice: 399,
    dealBadge: '🎮 4K 120Hz Gaming Powerhouse',
    priceTrend: 'stable',
    priceRange: '₹48,000 - ₹55,000 / $450 - $500',
    overallScore: 96,
    performanceRating: 9.7,
    buildRating: 9.4,
    valueRating: 9.5,
    ecoScore: 8.1,
    repairabilityScore: 7.0,
    softwareSupport: 'System software & PSN Network support',
    expectedLifespan: '6 - 8 Years',
    futureProofScore: 9.6,
    trustScore: 99,
    bestFor: 'Gamers wanting 4K 120Hz console gaming, cinematic exclusive narrative titles, and immersive haptics',
    
    benchmarks: {
      gamerFps: { spiderMan2: 60, godOfWarRagnarok: 120, callOfDutyWarzone: 120 },
      loadTimeSec: '2.4s (Custom PCIe 4.0 SSD)'
    },

    keyFeatures: [
      'Custom AMD Zen 2 CPU + RDNA 2 GPU (10.28 TFLOPS)',
      '1TB Ultra-Fast Custom PCIe 4.0 NVMe SSD',
      'DualSense Wireless Controller with Haptic Feedback & Adaptive Triggers',
      'Tempest 3D AudioTech engine',
      'Removable Ultra HD Blu-ray Disc Drive'
    ],
    advantages: [
      'Unmatched exclusive game library (Spider-Man 2, God of War, Horizon)',
      'Revolutionary DualSense controller triggers add physical resistance',
      'Blazing fast game loading in under 3 seconds',
      '30% smaller volume footprint than original PS5'
    ],
    disadvantages: [
      'Vertical stand sold separately for $30 / ₹2,990',
      '1TB SSD fills up fast with modern 100GB+ AAA games'
    ],
    buildQuality: 'Matte & Glossy High-Durability Polycarbonate (9.4/10)',
    batteryLife: 'N/A (AC Mains Outlet)',
    warranty: '1 Year Sony Interactive Entertainment Warranty',
    valueForMoneyScore: 9.5,
    isOverallBest: true,
    isBestValue: true,
    image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=800&q=80',

    accessories: [
      { name: 'PlayStation DualSense Charging Station', inrPrice: 2490, usdPrice: 29, reason: 'Dock and charge 2 controllers simultaneously' },
      { name: 'WD_BLACK SN850X 2TB NVMe M.2 SSD with Heatsink', inrPrice: 14999, usdPrice: 150, reason: 'Instantly triples storage capacity for games' },
      { name: 'PULSE Elite Wireless Headset', inrPrice: 12990, usdPrice: 149, reason: 'Planar magnetic audio drivers for lossless 3D sound' }
    ],

    buyingTips: [
      'The Disc edition gives you the flexibility to buy cheap pre-owned physical discs or borrow games from friends.',
      'Ensure your TV supports HDMI 2.1 to enable 4K 120Hz VRR gaming mode.'
    ]
  }
];
