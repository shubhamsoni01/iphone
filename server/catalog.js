export const CATALOG = [
  {
    id: 'iphone-17-pro-max',
    name: 'iPhone 17 Pro Max',
    series: '17',
    tag: 'Flagship',
    bestSeller: true,
    latestArrival: true,
    inStock: true,
    stockCount: 14,
    tagline: '6.9" Super Retina XDR. A19 Pro chip. Titanium design.',
    description:
      'Engineered with aerospace-grade titanium, the A19 Pro chip, and an advanced 48MP triple-camera system with 5x optical zoom and ProRes video.',
    images: [
      '/images/apple-iphone-17-pro-max.jpg',
      '/images/apple-iphone-17-pro.jpg',
    ],
    colors: [
      { name: 'Natural Titanium', hex: '#bab5ad' },
      { name: 'Black Titanium', hex: '#232325' },
      { name: 'Desert Titanium', hex: '#c5a689' },
      { name: 'White Titanium', hex: '#f2f2f0' },
    ],
    specs: {
      Display: '6.9-inch Super Retina XDR OLED, ProMotion 120Hz',
      Chip: 'A19 Pro chip with 6-core GPU',
      Camera: '48MP Fusion + 48MP Ultra Wide + 12MP 5x Telephoto',
      Battery: 'Up to 33 hours video playback',
      Build: 'Grade 5 Titanium with Ceramic Shield',
      Connectivity: '5G, Wi-Fi 7, USB-C (USB 3)',
    },
    storageOptions: [
      { size: '256GB', price: 144900, mrp: 149900 },
      { size: '512GB', price: 164900, mrp: 169900 },
      { size: '1TB', price: 184900, mrp: 189900 },
    ],
  },
  {
    id: 'iphone-17-pro',
    name: 'iPhone 17 Pro',
    series: '17',
    tag: 'Best Seller',
    bestSeller: true,
    latestArrival: true,
    inStock: true,
    stockCount: 19,
    tagline: '6.3" Super Retina XDR. Pro performance in a compact form.',
    description:
      'Designed for creators and professionals who want flagship A19 Pro speed, 120Hz ProMotion, and studio-grade photography in a 6.3-inch titanium frame.',
    images: [
      '/images/apple-iphone-17-pro.jpg',
      '/images/apple-iphone-17-pro-max.jpg',
    ],
    colors: [
      { name: 'Black Titanium', hex: '#232325' },
      { name: 'Natural Titanium', hex: '#bab5ad' },
      { name: 'White Titanium', hex: '#f2f2f0' },
    ],
    specs: {
      Display: '6.3-inch Super Retina XDR OLED, ProMotion 120Hz',
      Chip: 'A19 Pro chip with hardware ray tracing',
      Camera: '48MP Triple Pro Camera System',
      Battery: 'Up to 27 hours video playback',
      Build: 'Grade 5 Titanium with textured matte glass back',
      Connectivity: '5G, Wi-Fi 7, USB-C',
    },
    storageOptions: [
      { size: '128GB', price: 119900, mrp: 124900 },
      { size: '256GB', price: 129900, mrp: 134900 },
      { size: '512GB', price: 149900, mrp: 154900 },
      { size: '1TB', price: 169900, mrp: 174900 },
    ],
  },
  {
    id: 'iphone-17',
    name: 'iPhone 17',
    series: '17',
    tag: 'New Arrival',
    bestSeller: false,
    latestArrival: true,
    inStock: true,
    stockCount: 26,
    tagline: '6.3" OLED display. A19 chip. Everyday brilliance.',
    description:
      'Featuring a bright 6.3-inch OLED display, A19 efficiency, and a 48MP dual-camera system built for effortless everyday photography and all-day battery life.',
    images: [
      '/images/apple-iphone-17.jpg',
      '/images/apple-iphone-16.jpg',
    ],
    colors: [
      { name: 'Midnight Black', hex: '#1d1d1f' },
      { name: 'Starlight', hex: '#f0efe9' },
      { name: 'Warm Copper', hex: '#d97736' },
      { name: 'Silver', hex: '#d4d4d8' },
    ],
    specs: {
      Display: '6.3-inch Super Retina XDR OLED',
      Chip: 'A19 chip with 5-core GPU',
      Camera: '48MP Main + 12MP Ultra Wide',
      Battery: 'Up to 24 hours video playback',
      Build: 'Aerospace-grade aluminum & color-infused glass',
      Connectivity: '5G, Wi-Fi 7, USB-C',
    },
    storageOptions: [
      { size: '128GB', price: 79900, mrp: 82900 },
      { size: '256GB', price: 89900, mrp: 92900 },
      { size: '512GB', price: 109900, mrp: 112900 },
    ],
  },
  {
    id: 'iphone-16-pro-max',
    name: 'iPhone 16 Pro Max',
    series: '16',
    tag: 'Pro Value',
    bestSeller: true,
    latestArrival: false,
    inStock: true,
    stockCount: 9,
    tagline: '6.9" display. A18 Pro. 4K 120fps Dolby Vision.',
    description:
      'A powerhouse flagship with Camera Control, studio-quality four-microphone array, and 4K 120fps Dolby Vision video capture.',
    images: [
      '/images/apple-iphone-16-pro-max.jpg',
      '/images/apple-iphone-17-pro-max.jpg',
    ],
    colors: [
      { name: 'Desert Titanium', hex: '#c5a689' },
      { name: 'Black Titanium', hex: '#232325' },
      { name: 'Natural Titanium', hex: '#bab5ad' },
    ],
    specs: {
      Display: '6.9-inch Super Retina XDR OLED, 120Hz',
      Chip: 'A18 Pro chip',
      Camera: '48MP Fusion + 48MP Ultra Wide + 5x Telephoto',
      Battery: 'Up to 33 hours video playback',
      Build: 'Grade 5 Titanium',
      Connectivity: '5G, Wi-Fi 7, USB-C',
    },
    storageOptions: [
      { size: '256GB', price: 124900, mrp: 144900 },
      { size: '512GB', price: 144900, mrp: 164900 },
      { size: '1TB', price: 164900, mrp: 184900 },
    ],
  },
  {
    id: 'iphone-16-pro',
    name: 'iPhone 16 Pro',
    series: '16',
    tag: 'Special Offer',
    bestSeller: false,
    latestArrival: false,
    inStock: true,
    stockCount: 11,
    tagline: '6.3" ProMotion display. A18 Pro chip. Camera Control.',
    description:
      'Pro-class photography and gaming performance with a 6.3-inch Super Retina XDR display and dedicated Camera Control.',
    images: [
      '/images/apple-iphone-16-pro-max.jpg',
      '/images/apple-iphone-17-pro.jpg',
    ],
    colors: [
      { name: 'Black Titanium', hex: '#232325' },
      { name: 'Desert Titanium', hex: '#c5a689' },
      { name: 'White Titanium', hex: '#f2f2f0' },
    ],
    specs: {
      Display: '6.3-inch Super Retina XDR OLED, 120Hz',
      Chip: 'A18 Pro chip',
      Camera: '48MP Triple Pro Camera',
      Battery: 'Up to 27 hours video playback',
      Build: 'Grade 5 Titanium',
      Connectivity: '5G, Wi-Fi 7, USB-C',
    },
    storageOptions: [
      { size: '128GB', price: 104900, mrp: 119900 },
      { size: '256GB', price: 114900, mrp: 129900 },
      { size: '512GB', price: 134900, mrp: 149900 },
    ],
  },
  {
    id: 'iphone-16',
    name: 'iPhone 16',
    series: '16',
    tag: 'Popular',
    bestSeller: false,
    latestArrival: false,
    inStock: true,
    stockCount: 22,
    tagline: '6.1" display. A18 chip. Action button & Camera Control.',
    description:
      'Built for Apple Intelligence with the A18 chip, vertical dual-camera layout for spatial capture, and vibrant color-infused back glass.',
    images: [
      '/images/apple-iphone-16.jpg',
      '/images/apple-iphone-17.jpg',
    ],
    colors: [
      { name: 'Black', hex: '#1d1d1f' },
      { name: 'White', hex: '#f5f5f7' },
      { name: 'Ultramarine', hex: '#4f6ef7' },
      { name: 'Teal', hex: '#3b8288' },
    ],
    specs: {
      Display: '6.1-inch Super Retina XDR OLED',
      Chip: 'A18 chip',
      Camera: '48MP Fusion + 12MP Ultra Wide',
      Battery: 'Up to 22 hours video playback',
      Build: 'Aerospace-grade aluminum',
      Connectivity: '5G, Wi-Fi 7, USB-C',
    },
    storageOptions: [
      { size: '128GB', price: 69900, mrp: 79900 },
      { size: '256GB', price: 79900, mrp: 89900 },
      { size: '512GB', price: 99900, mrp: 109900 },
    ],
  },
];

export function calculateAuthoritativeOrder(items) {
  if (!Array.isArray(items) || items.length === 0) {
    return { error: 'Your cart is empty.' };
  }

  let subtotal = 0;
  const normalizedItems = [];

  for (const item of items) {
    const product = CATALOG.find((p) => p.id === item.productId);
    if (!product) {
      return { error: `Unknown product: ${item.productId}` };
    }
    if (!product.inStock) {
      return { error: `${product.name} is currently out of stock.` };
    }
    const storageObj = product.storageOptions.find((s) => s.size === item.storage);
    if (!storageObj) {
      return { error: `Invalid storage option ${item.storage} for ${product.name}` };
    }
    const qty = Number(item.quantity);
    if (!Number.isInteger(qty) || qty < 1 || qty > 10) {
      return { error: `Invalid quantity for ${product.name}` };
    }

    const lineTotal = storageObj.price * qty;
    subtotal += lineTotal;

    normalizedItems.push({
      productId: product.id,
      name: product.name,
      storage: storageObj.size,
      color: item.color || product.colors[0].name,
      unitPrice: storageObj.price,
      quantity: qty,
      lineTotal,
      image: product.images[0],
    });
  }

  const shipping = 0; // Complimentary insured delivery across India
  const total = subtotal + shipping;

  return { items: normalizedItems, subtotal, shipping, total };
}
