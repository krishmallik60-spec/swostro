export const INITIAL_ORDERS = [
  {
    id: 'ord-1',
    name: 'Sofa L1',
    type: 'Dine In',
    time: 'just now',
    items: [
      ['Chicken Burger', 5],
      ['Chicken Momo', 8],
    ],
    amount: 3750,
    ready: false,
  },
  {
    id: 'ord-2',
    name: 'Cabin 2',
    type: 'Dine In',
    time: '4 mins ago',
    items: [['Chicken Momo', 1]],
    amount: 250,
    ready: false,
  },
  {
    id: 'ord-3',
    name: 'Table 1',
    type: 'Dine In',
    time: '4 mins ago',
    items: [['Chicken Burger', 2]],
    amount: 700,
    ready: false,
  },
  {
    id: 'ord-4',
    name: 'Sita Sharma',
    type: 'Delivery',
    time: '5 mins ago',
    items: [['Chowmein', 1]],
    amount: 220,
    ready: false,
  },
  {
    id: 'ord-5',
    name: 'Sofa L3',
    type: 'Dine In',
    time: '6 mins ago',
    items: [['Chicken Burger', 3]],
    amount: 1050,
    ready: true,
  },
];

export const SALES_SERIES = {
  today: {
    label: 'Today',
    total: 84650,
    orders: 142,
    growth: '+24.8%',
    points: [
      { label: '9am', value: 6200 },
      { label: '11am', value: 14800 },
      { label: '1pm', value: 29400 },
      { label: '3pm', value: 22100 },
      { label: '5pm', value: 38600 },
      { label: '7pm', value: 54200 },
      { label: '9pm', value: 49100 },
    ],
  },
  week: {
    label: '7 Days',
    total: 562400,
    orders: 986,
    growth: '+18.2%',
    points: [
      { label: 'Mon', value: 61000 },
      { label: 'Tue', value: 68400 },
      { label: 'Wed', value: 74200 },
      { label: 'Thu', value: 71800 },
      { label: 'Fri', value: 94500 },
      { label: 'Sat', value: 108200 },
      { label: 'Sun', value: 84300 },
    ],
  },
};

export const TOP_ITEMS = [
  {
    id: 'momo',
    name: 'Momo',
    subtitle: 'Steam & Jhol Momo',
    sold: 86,
    revenue: 18920,
    pct: 92,
    image: '/images/momo.jpg',
    tag: '#1 Seller',
  },
  {
    id: 'burger',
    name: 'Burger',
    subtitle: 'Crispy Chicken Burger',
    sold: 64,
    revenue: 22400,
    pct: 74,
    image: '/images/burger.jpg',
    tag: 'Trending',
  },
  {
    id: 'pizza',
    name: 'Pizza',
    subtitle: 'Margherita Artisan',
    sold: 48,
    revenue: 26400,
    pct: 58,
    image: '/images/pizza.jpg',
    tag: 'High Margin',
  },
];

export const FEATURES = [
  {
    id: 'qr-ordering',
    title: 'Digital QR Ordering',
    desc: 'Mobile-first menus guests browse instantly. Table QR orders route straight to KOT.',
    icon: 'qr',
    tone: 'teal',
    shotKey: 'qr',
  },
  {
    id: 'pos-orders',
    title: 'POS & Orders',
    desc: 'Fast counter billing, split checks, discounts, dine-in and takeaway tickets.',
    icon: 'pos',
    tone: 'saffron',
    shotKey: 'pos',
  },
  {
    id: 'floor-map',
    title: 'Floor Map & Rooms',
    desc: 'Visual layout of tables, floors, cabins and private dining rooms with live status.',
    icon: 'floor',
    tone: 'herb',
    shotKey: 'floor',
  },
  {
    id: 'kds',
    title: 'Kitchen Display (KDS)',
    desc: 'Digital ticket queue keeping chefs aligned with live preparation timers.',
    icon: 'kds',
    tone: 'chili',
    shotKey: 'kds',
  },
  {
    id: 'inventory',
    title: 'Inventory Management',
    desc: 'Track ingredients, low-stock alerts, suppliers and automatic recipe deduction.',
    icon: 'inventory',
    tone: 'saffron',
    shotKey: 'inventory',
  },
  {
    id: 'reports',
    title: 'Advanced Reports',
    desc: 'Daily sales, VAT summaries, best-selling items and expense tracking.',
    icon: 'reports',
    tone: 'teal',
    shotKey: 'reports',
  },
  {
    id: 'attendance',
    title: 'Staff Attendance',
    desc: 'Manage shifts, roles, permissions and daily staff attendance logs.',
    icon: 'staff',
    tone: 'herb',
    shotKey: 'floor',
  },
  {
    id: 'loyalty',
    title: 'Loyalty & Coupons',
    desc: 'Reward repeat guests with promo codes, discounts and loyalty points.',
    icon: 'loyalty',
    tone: 'saffron',
    shotKey: 'reports',
  },
  {
    id: 'table-qr',
    title: 'Table QR Ordering',
    desc: 'Dedicated numbered table stands for instant ordering and bill requests.',
    icon: 'tableQr',
    tone: 'teal',
    shotKey: 'qr',
  },
  {
    id: 'delivery',
    title: 'Delivery Integration',
    desc: 'Connect Foodmandu and Pathao Food orders into one unified kitchen queue.',
    icon: 'delivery',
    tone: 'chili',
    shotKey: 'pos',
  },
];

export const RECIPE_SHOWCASE = [
  {
    id: 'momo-recipe',
    dish: 'Buff Steam Momo',
    category: 'Starters · 10 pcs',
    sellingPrice: 220,
    image: '/images/momo.jpg',
    yieldLabel: '1 plate (10 pcs)',
    stockLeft: 42,
    ingredients: [
      { name: 'Minced buff', qty: '140 g', cost: 48, stock: '8.4 kg left', pct: 76 },
      { name: 'Refined flour (Maida)', qty: '85 g', cost: 9, stock: '24 kg left', pct: 88 },
      { name: 'Onion & cabbage', qty: '60 g', cost: 7, stock: '6.2 kg left', pct: 62 },
      { name: 'Tomato achar', qty: '45 ml', cost: 11, stock: '3.1 L left', pct: 34, low: true },
    ],
  },
  {
    id: 'burger-recipe',
    dish: 'Crispy Chicken Burger',
    category: 'Main Course · Single',
    sellingPrice: 350,
    image: '/images/burger.jpg',
    yieldLabel: '1 serving',
    stockLeft: 28,
    ingredients: [
      { name: 'Chicken fillet', qty: '130 g', cost: 68, stock: '5.5 kg left', pct: 64 },
      { name: 'Brioche sesame bun', qty: '1 pc', cost: 28, stock: '32 pcs left', pct: 45 },
      { name: 'Cheddar slice', qty: '25 g', cost: 22, stock: '1.8 kg left', pct: 70 },
      { name: 'Lettuce, tomato & sauce', qty: '55 g', cost: 18, stock: '2.9 kg left', pct: 30, low: true },
    ],
  },
  {
    id: 'pizza-recipe',
    dish: 'Margherita Pizza',
    category: 'Artisan · 12 inch',
    sellingPrice: 550,
    image: '/images/pizza.jpg',
    yieldLabel: '1 whole pizza',
    stockLeft: 19,
    ingredients: [
      { name: 'Hand-tossed dough ball', qty: '260 g', cost: 34, stock: '19 pcs left', pct: 58 },
      { name: 'Mozzarella cheese', qty: '150 g', cost: 112, stock: '4.1 kg left', pct: 68 },
      { name: 'San Marzano tomato base', qty: '80 ml', cost: 26, stock: '3.4 L left', pct: 79 },
      { name: 'Fresh basil & olive oil', qty: '15 g', cost: 21, stock: '0.4 kg left', pct: 24, low: true },
    ],
  },
];

export const SCREENSHOT_TABS = [
  { id: 'dashboard', label: 'Dashboard', desc: 'Daily revenue, VAT summary, top sellers & active table counts at a glance.' },
  { id: 'floor', label: 'Floor Map', desc: 'Live seating chart across main hall, rooftop, cabins and private dining rooms.' },
  { id: 'kds', label: 'Kitchen Display', desc: 'Color-coded ticket timers routed by station so chefs never miss a rush order.' },
  { id: 'inventory', label: 'Inventory', desc: 'Real-time ingredient levels deducted automatically from every recipe sold.' },
];

export const POS_ORDER_TYPES = ['Dine In', 'Takeaway', 'Delivery', 'QR Order'];

export const POS_CATEGORIES = ['All', 'Momo', 'Burger', 'Pizza'];

export const POS_MENU_ITEMS = [
  {
    id: 'p1',
    name: 'Buff Steam Momo',
    category: 'Momo',
    price: 220,
    prep: '10 min',
    desc: 'Steamed dumplings w/ tomato achar',
    image: '/images/momo.jpg',
    popular: true,
  },
  {
    id: 'p2',
    name: 'Crispy Chicken Burger',
    category: 'Burger',
    price: 350,
    prep: '12 min',
    desc: 'Brioche bun, cheddar & crisp lettuce',
    image: '/images/burger.jpg',
    popular: true,
  },
  {
    id: 'p3',
    name: 'Margherita Pizza',
    category: 'Pizza',
    price: 550,
    prep: '15 min',
    desc: 'Mozzarella, basil & golden crust',
    image: '/images/pizza.jpg',
    popular: true,
  },
  {
    id: 'p4',
    name: 'Chicken Jhol Momo',
    category: 'Momo',
    price: 260,
    prep: '11 min',
    desc: 'Warm spiced sesame-tomato broth',
    image: '/images/momo.jpg',
    popular: false,
  },
];

export const QR_MENU_ITEMS = [
  { id: 'q1', name: 'Buff Momo', price: 220, image: '/images/momo.jpg', desc: '10 pcs w/ tomato achar' },
  { id: 'q2', name: 'Chicken Burger', price: 350, image: '/images/burger.jpg', desc: 'Brioche bun & cheddar' },
  { id: 'q3', name: 'Margherita Pizza', price: 550, image: '/images/pizza.jpg', desc: 'Fresh basil & mozzarella' },
];

export const TIMELINE_STEPS = [
  {
    num: '01',
    title: 'Set up your restaurant',
    desc: 'Create your profile, add branches, floor layout, tables and staff roles in minutes.',
    icon: 'restaurant',
    cardTitle: 'Floor A · 12 Tables',
    cardMeta: '3 Private Rooms · Ready',
    cardBadge: 'Live Setup',
  },
  {
    num: '02',
    title: 'Add your menu & recipes',
    desc: 'Upload categories, dishes and pricing, and link ingredients for automatic stock tracking.',
    icon: 'chef',
    cardTitle: 'Chicken Momo',
    cardMeta: 'Recipe linked · 8 ingredients',
    cardBadge: 'NPR 220',
  },
  {
    num: '03',
    title: 'Connect your tables & QR',
    desc: 'Generate table-specific QR codes for instant guest ordering and faster service.',
    icon: 'qr',
    cardTitle: 'Table 05 QR Stand',
    cardMeta: 'Auto-synced with KOT',
    cardBadge: 'QR Active',
  },
  {
    num: '04',
    title: 'Start taking orders',
    desc: 'Accept dine-in, table QR, takeaway and delivery orders into one unified queue and grow with live reports.',
    icon: 'analytics',
    cardTitle: 'Today’s Revenue',
    cardMeta: '142 orders completed',
    cardBadge: '+24.8%',
  },
];

export const TUTORIALS = [
  {
    id: 't1',
    title: 'Getting started with Swostro',
    desc: 'Set up your restaurant profile, tables and staff accounts in minutes.',
    duration: '2:45',
    tag: 'Setup Guide',
    variant: 'dashboard',
  },
  {
    id: 't2',
    title: 'How to manage orders',
    desc: 'Handle dine-in, QR and delivery orders smoothly from counter to kitchen.',
    duration: '3:20',
    tag: 'POS & KOT',
    variant: 'orders',
  },
  {
    id: 't3',
    title: 'How to manage your menu',
    desc: 'Add categories, dishes and pricing, and connect ingredients for inventory.',
    duration: '4:10',
    tag: 'Menu & Stock',
    variant: 'menu',
  },
  {
    id: 't4',
    title: 'Setting up Table QR Ordering',
    desc: 'Print table QR stands and route guest orders directly to kitchen stations.',
    duration: '2:15',
    tag: 'QR Ordering',
    variant: 'qr',
  },
];

export const FAQS = [
  {
    q: 'What is Swostro?',
    a: 'Swostro is an all-in-one restaurant management software built to help restaurants, cafes and hospitality businesses manage orders, POS, QR ordering, kitchen displays, inventory and reporting from one platform.',
  },
  {
    q: 'What features does Swostro provide?',
    a: 'Digital QR ordering, POS & orders, floor map & rooms, kitchen display system, inventory management, advanced reports, staff attendance, loyalty & coupons, table QR ordering, and delivery integrations.',
  },
  {
    q: 'Can customers order through QR codes?',
    a: 'Yes. Guests scan the QR code on their table, browse your digital menu and place orders directly into your restaurant queue and kitchen display.',
  },
  {
    q: 'Does Swostro support delivery platforms?',
    a: 'Swostro is designed to integrate with Nepali delivery platforms such as Foodmandu and Pathao Food so you can manage multi-channel orders from one system.',
  },
  {
    q: 'Can I manage inventory and recipes?',
    a: 'Yes. Add ingredients, build recipes for each dish and track stock usage automatically with low-stock alerts as orders are fulfilled.',
  },
  {
    q: 'Does Swostro work on mobile?',
    a: 'Yes. Swostro works on desktops, tablets and mobile devices so you can monitor operations, sales and active tables from anywhere.',
  },
  {
    q: 'Can I request a demo?',
    a: 'Yes. Use the Book a Demo button or the contact form below to schedule a guided live walkthrough with our team.',
  },
  {
    q: 'Is there a free trial?',
    a: 'Yes. Start a free trial to explore Swostro with your team before choosing a plan.',
  },
];

export const MARQUEE_ITEMS = [
  'QR ordering',
  'POS & billing',
  'Kitchen display',
  'Inventory',
  'Floor map',
  'Loyalty',
  'Foodmandu',
  'Pathao Food',
  'Staff attendance',
  'Live reports',
];

export const PRICING_PLANS = [
  {
    id: 'basic',
    name: 'Basic',
    outlets: '1 outlet',
    tagline: 'Core POS, floor management, billing & payment QR for a single outlet.',
    initialPrice: 35000,
    renewalPrice: 10000,
    popular: false,
    cta: 'Continue with Basic',
    features: [
      'POS & Orders',
      'Floor map & Rooms',
      'Recipes & BOM',
      'Direct printing',
      'Fonepay QR on bills',
      'NepalPay QR on bills',
      'Customers / CRM',
    ],
  },
  {
    id: 'standard',
    name: 'Standard',
    outlets: '1 outlet',
    tagline: 'Full kitchen, inventory, staff, loyalty & Table QR ordering.',
    initialPrice: 45000,
    renewalPrice: 18000,
    popular: true,
    badge: 'Recommended',
    cta: 'Continue with Standard',
    features: [
      'Everything in Basic, plus:',
      'Kitchen Display (KDS)',
      'Inventory',
      'Advanced reports',
      'Staff attendance',
      'Loyalty and coupons',
      'Table QR ordering',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    outlets: 'Up to 2 outlets',
    tagline: 'Multi-outlet power with central kitchen, website, bookings & delivery.',
    initialPrice: 60000,
    renewalPrice: 30000,
    popular: false,
    cta: 'Continue with Pro',
    features: [
      'Everything in Standard, plus:',
      'Central kitchen',
      'Restaurant website',
      'Table booking',
      'Banquets and events',
      'Delivery apps (Foodmandu, Pathao)',
    ],
  },
];

export const PRICING_COMPARISON = [
  { feature: 'Outlets', basic: '1 outlet', standard: '1 outlet', pro: 'Up to 2 outlets' },
  { feature: 'POS & Orders', basic: true, standard: true, pro: true },
  { feature: 'Floor map & Rooms', basic: true, standard: true, pro: true },
  { feature: 'Recipes & BOM', basic: true, standard: true, pro: true },
  { feature: 'Direct printing', basic: true, standard: true, pro: true },
  { feature: 'Fonepay QR on bills', basic: true, standard: true, pro: true },
  { feature: 'NepalPay QR on bills', basic: true, standard: true, pro: true },
  { feature: 'Customers / CRM', basic: true, standard: true, pro: true },
  { feature: 'Kitchen Display (KDS)', basic: false, standard: true, pro: true },
  { feature: 'Inventory', basic: false, standard: true, pro: true },
  { feature: 'Advanced reports', basic: false, standard: true, pro: true },
  { feature: 'Staff attendance', basic: false, standard: true, pro: true },
  { feature: 'Loyalty and coupons', basic: false, standard: true, pro: true },
  { feature: 'Table QR ordering', basic: false, standard: true, pro: true },
  { feature: 'Central kitchen', basic: false, standard: false, pro: true },
  { feature: 'Restaurant website', basic: false, standard: false, pro: true },
  { feature: 'Table booking', basic: false, standard: false, pro: true },
  { feature: 'Banquets and events', basic: false, standard: false, pro: true },
  { feature: 'Delivery apps (Foodmandu, Pathao)', basic: false, standard: false, pro: true },
];

export const PRICING_FAQS = [
  {
    q: 'How does Swostro pricing and annual renewal work?',
    a: 'You start with a free trial and pay only when your trial ends. Each plan has a first-year setup fee (NPR 35,000 Basic, NPR 45,000 Standard, or NPR 60,000 Pro), followed by a lower annual renewal (NPR 10,000, NPR 18,000, or NPR 30,000 per year).',
  },
  {
    q: 'Do listed prices include VAT?',
    a: 'Listed base prices exclude 13% VAT. Use the VAT toggle at the top of the pricing page to preview totals with 13% VAT included.',
  },
  {
    q: 'Can I upgrade from Basic or Standard later?',
    a: 'Yes. You can upgrade anytime as your restaurant grows — your menu, tables, recipes and sales history carry right over.',
  },
  {
    q: 'What if I only need Accounting?',
    a: 'If you only need accounting without full restaurant POS features, click "Sign up for Accounting" below the plans and our team will set you up.',
  },
];
