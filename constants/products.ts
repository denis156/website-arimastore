import type { Product } from '~~/types'

export const PRODUCTS: Product[] = [
  {
    id: 'iphone-14-pro-max-silver',
    name: 'iPhone 14 Pro Max',
    slug: 'iphone-14-pro-max-silver-256gb',
    description: 'Experience the ultimate iPhone with the 14 Pro Max. Featuring the Dynamic Island, a 48MP Main camera, and the A16 Bionic chip. This unit is in pristine condition.',
    price: 18500000,
    originalPrice: 21999000,
    categoryId: 'iphone',
    condition: 'Like New',
    images: [
      {
        id: 'img1',
        url: 'https://cdn.mos.cms.futurecdn.net/N8HvTtX5JAwd6C5Y2WLZZC-1920-80.jpg.webp',
        alt: 'iPhone 14 Pro Max Silver Back',
        isPrimary: true
      },
      {
        id: 'img2',
        url: 'https://images.unsplash.com/photo-1678652197831-2d180705cd2c?auto=format&fit=crop&q=80&w=800',
        alt: 'iPhone 14 Pro Max Front',
        isPrimary: false
      }
    ],
    specs: [
      { label: 'Storage', value: '256GB' },
      { label: 'Color', value: 'Silver' },
      { label: 'Battery Health', value: '98%' },
      { label: 'Region', value: 'International (LL/A)' }
    ],
    features: ['Dynamic Island', 'Always-On Display', 'ProMotion', 'A16 Bionic'],
    stock: 3,
    rating: 5,
    reviewCount: 12,
    tags: ['Best Seller', 'Flagship', 'Pro Camera'],
    warranty: '30 Days Store Warranty',
    createdAt: '2023-10-15T10:00:00Z'
  },
  {
    id: 'macbook-air-m2-midnight',
    name: 'MacBook Air M2',
    slug: 'macbook-air-m2-midnight-512gb',
    description: 'Supercharged by M2. The redesigned MacBook Air is more portable than ever and weighs just 1.24 kg. It’s the ultra-capable laptop that lets you work, play, or create just about anything — anywhere.',
    price: 16200000,
    originalPrice: 18999000,
    categoryId: 'laptop',
    condition: 'Excellent',
    images: [
      {
        id: 'mb1',
        url: 'https://p.turbosquid.com/ts-thumb/tC/0xv5Sy/fI/blue01/jpg/1655404344/1920x1080/fit_q87/e8c0b21cb151e3dbbb7f407e4c5a59945cee1a7b/blue01.jpg',
        alt: 'MacBook Air M2 Midnight',
        isPrimary: true
      }
    ],
    specs: [
      { label: 'Processor', value: 'Apple M2' },
      { label: 'RAM', value: '8GB' },
      { label: 'Storage', value: '512GB SSD' },
      { label: 'Cycle Count', value: '45' }
    ],
    features: ['Liquid Retina Display', 'Magsafe Charging', '1080p Facetime HD'],
    stock: 5,
    rating: 4.8,
    reviewCount: 8,
    tags: ['Lightweight', 'Powerful', 'Student Choice'],
    warranty: '14 Days Store Warranty',
    createdAt: '2023-11-01T08:30:00Z'
  },
  {
    id: 'ipad-pro-11-m1',
    name: 'iPad Pro 11" M1',
    slug: 'ipad-pro-11-m1-space-grey',
    description: 'iPad Pro features the powerful Apple M1 chip for next-level performance and all-day battery life. An immersive 11-inch Liquid Retina display is not only gorgeous, but super portable.',
    price: 11500000,
    originalPrice: 14499000,
    categoryId: 'ipad',
    condition: 'Good',
    images: [
      {
        id: 'ipad1',
        url: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=800',
        alt: 'iPad Pro 11 inch',
        isPrimary: true
      }
    ],
    specs: [
      { label: 'Processor', value: 'Apple M1' },
      { label: 'Storage', value: '128GB' },
      { label: 'Connectivity', value: 'WiFi + Cellular' }
    ],
    features: ['ProMotion', 'True Tone', 'Face ID', 'LiDAR'],
    stock: 2,
    rating: 4.5,
    reviewCount: 5,
    tags: ['Tablet', 'Creative', 'Portable'],
    warranty: '7 Days Check Warranty',
    createdAt: '2023-09-20T14:15:00Z'
  },
  {
    id: 'samsung-s23-ultra',
    name: 'Samsung Galaxy S23 Ultra',
    slug: 'samsung-s23-ultra-cream',
    description: 'Galaxy S23 Ultra redefines the premium smartphone experience. With a 200MP camera, embedded S Pen, and Snapdragon 8 Gen 2 Mobile Platform for Galaxy.',
    price: 14800000,
    originalPrice: 19999000,
    categoryId: 'android',
    condition: 'Excellent',
    images: [
      {
        id: 's23u1',
        url: 'https://images.samsung.com/id/smartphones/galaxy-s23-ultra/buy/product_color_phantom_black.png',
        alt: 'Samsung S23 Ultra',
        isPrimary: true
      }
    ],
    specs: [
      { label: 'RAM', value: '12GB' },
      { label: 'Storage', value: '256GB' },
      { label: 'Color', value: 'Cream' }
    ],
    features: ['S Pen', 'Nightography', '100x Space Zoom'],
    stock: 4,
    rating: 4.9,
    reviewCount: 20,
    tags: ['Android King', 'Photography', 'Stylus'],
    warranty: '30 Days Store Warranty',
    createdAt: '2023-12-05T09:00:00Z'
  },
  {
    id: 'iphone-13-pink',
    name: 'iPhone 13',
    slug: 'iphone-13-pink-128gb',
    description: 'iPhone 13. The most advanced dual-camera system ever on iPhone. Lightning-fast A15 Bionic chip. A big leap in battery life. Durable design. Superfast 5G.',
    price: 9500000,
    originalPrice: 12999000,
    categoryId: 'iphone',
    condition: 'Good',
    images: [
      {
        id: 'i13p1',
        url: 'https://images.unsplash.com/photo-1632661674596-df8be070a5c5?auto=format&fit=crop&q=80&w=800',
        alt: 'iPhone 13 Pink',
        isPrimary: true
      }
    ],
    specs: [
      { label: 'Storage', value: '128GB' },
      { label: 'Battery Health', value: '88%' },
      { label: 'Color', value: 'Pink' }
    ],
    features: ['Ceramic Shield', 'A15 Bionic', 'Cinematic Mode'],
    stock: 8,
    rating: 4.7,
    reviewCount: 35,
    tags: ['Budget Friendly', 'Compact', 'Colorful'],
    warranty: '14 Days Store Warranty',
    createdAt: '2023-08-10T11:20:00Z'
  },
  {
    id: 'macbook-pro-14-m1',
    name: 'MacBook Pro 14" M1 Pro',
    slug: 'macbook-pro-14-m1-pro-512gb',
    description: 'The most powerful MacBook Pro ever is here. With the blazing-fast M1 Pro chip, stunning Liquid Retina XDR display, and all the ports you need.',
    price: 24500000,
    originalPrice: 29999000,
    categoryId: 'laptop',
    condition: 'Like New',
    images: [
      {
        id: 'mbp14-1',
        url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=800',
        alt: 'MacBook Pro 14 inch',
        isPrimary: true
      }
    ],
    specs: [
      { label: 'Processor', value: 'Apple M1 Pro 8-core' },
      { label: 'RAM', value: '16GB' },
      { label: 'Storage', value: '512GB SSD' },
      { label: 'Cycle Count', value: '28' }
    ],
    features: ['Liquid Retina XDR', 'ProMotion 120Hz', 'HDMI Port', 'SD Card Slot'],
    stock: 2,
    rating: 5,
    reviewCount: 15,
    tags: ['Professional', 'High Performance', 'Content Creator'],
    warranty: '30 Days Store Warranty',
    createdAt: '2023-11-20T10:30:00Z'
  },
  {
    id: 'airpods-pro-2',
    name: 'AirPods Pro 2nd Gen',
    slug: 'airpods-pro-2nd-generation',
    description: 'AirPods Pro (2nd generation) deliver up to 2x more Active Noise Cancellation. Adaptive Transparency reduces external noise, while Personalized Spatial Audio immerses you in sound.',
    price: 3200000,
    originalPrice: 3999000,
    categoryId: 'accessories',
    condition: 'Excellent',
    images: [
      {
        id: 'app2-1',
        url: 'https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?auto=format&fit=crop&q=80&w=800',
        alt: 'AirPods Pro 2nd Generation',
        isPrimary: true
      }
    ],
    specs: [
      { label: 'Type', value: 'In-Ear Wireless' },
      { label: 'Chip', value: 'Apple H2' },
      { label: 'Case', value: 'MagSafe & Speaker' }
    ],
    features: ['Active Noise Cancellation', 'Adaptive Transparency', 'Spatial Audio', 'IPX4 Water Resistant'],
    stock: 6,
    rating: 4.8,
    reviewCount: 42,
    tags: ['Audio', 'Wireless', 'Premium'],
    warranty: '14 Days Store Warranty',
    createdAt: '2023-12-01T14:00:00Z'
  }
]
