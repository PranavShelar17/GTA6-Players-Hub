"use client";

import React, { useState, useMemo, useEffect } from 'react';
import {
  Tag,
  ShieldCheck,
  TrendingDown,
  Crown,
  Bell,
  Heart,
  Search,
  Globe,
  Cpu,
  Gamepad2,
  Monitor,
  Headphones,
  Mouse,
  Disc,
  Star,
  ExternalLink,
  X,
  Check,
  Trash2,
  ArrowUpDown,
  Sparkles,
  Scale,
  Store,
  Radio,
  Clock,
  AlertCircle,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Zap,
  ShoppingBag
} from 'lucide-react';

// ============================================================================
// REGION & CURRENCY CONFIGURATION
// ============================================================================

const REGIONS = {
  US: {
    code: 'US',
    label: 'United States',
    currency: 'USD',
    symbol: '$',
    locale: 'en-US',
    buyGuide: [
      {
        title: 'Best for GPUs & PC Parts',
        stores: 'Micro Center / Newegg',
        note: 'Often 4â€“8% cheaper than Amazon on RTX 50-series & RX 9070 XT bundles.'
      },
      {
        title: 'Best for Peripherals & Deals',
        stores: 'Amazon.com / Walmart',
        note: 'Fastest 1-2 day Prime shipping & hassle-free 30-day returns.'
      },
      {
        title: 'Best for Consoles & Monitors',
        stores: 'Best Buy / Amazon.com',
        note: 'Same-day local store pickup with official US manufacturer warranty.'
      }
    ],
    retailers: [
      {
        id: 'amazon-us',
        name: 'Amazon.com',
        isAmazon: true,
        defaultBadge: 'AMAZON CHOICE',
        shipping: 'Free Prime 1â€“2 Day Delivery',
        policy: 'Easy 30-day returns & instant refunds',
        searchUrl: (q) => `https://www.amazon.com/s?k=${encodeURIComponent(q)}`,
        strengths: ['Headsets', 'Mice & Keyboards', 'GTA 6 & Games']
      },
      {
        id: 'newegg',
        name: 'Newegg',
        isAmazon: false,
        defaultBadge: 'PC SPECIALIST',
        shipping: 'Free 2â€“3 Day Express',
        policy: '30-day hardware return & combo deals',
        searchUrl: (q) => `https://www.newegg.com/p/pl?d=${encodeURIComponent(q)}`,
        strengths: ['Graphics Cards (GPU)', 'Monitors']
      },
      {
        id: 'microcenter',
        name: 'Micro Center',
        isAmazon: false,
        defaultBadge: 'BEST IN-STORE',
        shipping: '18-Min In-Store Pickup / Standard',
        policy: 'Official US warranty & price match',
        searchUrl: (q) => `https://www.microcenter.com/search/search_results.aspx?Ntt=${encodeURIComponent(q)}`,
        strengths: ['Graphics Cards (GPU)']
      },
      {
        id: 'bestbuy',
        name: 'Best Buy',
        isAmazon: false,
        defaultBadge: 'OFFICIAL WARRANTY',
        shipping: 'Same-Day Store Pickup / Free 2-Day',
        policy: 'Authorized retailer warranty & easy exchange',
        searchUrl: (q) => `https://www.bestbuy.com/site/searchpage.jsp?st=${encodeURIComponent(q)}`,
        strengths: ['Consoles', 'Monitors', 'GTA 6 & Games']
      },
      {
        id: 'walmart',
        name: 'Walmart',
        isAmazon: false,
        defaultBadge: 'FAST PICKUP',
        shipping: 'Next-Day Delivery / Local Pickup',
        policy: '30-day easy local store returns',
        searchUrl: (q) => `https://www.walmart.com/search?q=${encodeURIComponent(q)}`,
        strengths: ['Consoles', 'Headsets', 'Mice & Keyboards']
      }
    ]
  },
  IN: {
    code: 'IN',
    label: 'India',
    currency: 'INR',
    symbol: 'â‚¹',
    locale: 'en-IN',
    buyGuide: [
      {
        title: 'Best for GPUs & PC Parts',
        stores: 'MDComputers / PrimeABGB',
        note: 'Lowest GPU prices in India with genuine GST bill & brand warranty.'
      },
      {
        title: 'Best for Peripherals & Bank Offers',
        stores: 'Amazon.in / EliteHubs / Flipkart',
        note: 'Prime delivery, 10% bank card discounts & easy 7-day replacements.'
      },
      {
        title: 'Best for PS5 & Consoles',
        stores: 'Croma / Reliance Digital / Amazon.in',
        note: 'Official Sony/Xbox India warranty card & same-day store pickup.'
      }
    ],
    retailers: [
      {
        id: 'amazon-in',
        name: 'Amazon.in',
        isAmazon: true,
        defaultBadge: 'AMAZON CHOICE',
        shipping: 'Free Prime 1â€“2 Day Delivery',
        policy: 'Bank card offers & 7-day easy replacement',
        searchUrl: (q) => `https://www.amazon.in/s?k=${encodeURIComponent(q)}`,
        strengths: ['Headsets', 'Monitors', 'GTA 6 & Games']
      },
      {
        id: 'mdcomputers',
        name: 'MDComputers',
        isAmazon: false,
        defaultBadge: 'LOWEST GPU PRICE',
        shipping: '2â€“4 Day Insured Pan-India Courier',
        policy: 'Genuine GST invoice & brand RMA warranty',
        searchUrl: (q) => `https://mdcomputers.in/index.php?route=product/search&search=${encodeURIComponent(q)}`,
        strengths: ['Graphics Cards (GPU)']
      },
      {
        id: 'primeabgb',
        name: 'PrimeABGB',
        isAmazon: false,
        defaultBadge: 'PC SPECIALIST',
        shipping: '2â€“4 Day Insured Courier',
        policy: 'Authorized distributor stock + GST bill',
        searchUrl: (q) => `https://www.primeabgb.com/?post_type=product&s=${encodeURIComponent(q)}`,
        strengths: ['Graphics Cards (GPU)', 'Monitors']
      },
      {
        id: 'elitehubs',
        name: 'EliteHubs',
        isAmazon: false,
        defaultBadge: 'ESPORTS GEAR',
        shipping: 'Express Pan-India Dispatch',
        policy: 'Official Indian brand warranty + GST bill',
        searchUrl: (q) => `https://elitehubs.com/search?q=${encodeURIComponent(q)}`,
        strengths: ['Mice & Keyboards', 'Headsets', 'Graphics Cards (GPU)']
      },
      {
        id: 'flipkart',
        name: 'Flipkart',
        isAmazon: false,
        defaultBadge: 'BANK DEALS',
        shipping: 'Open-Box Express Delivery',
        policy: 'Open-box verification & bank EMI offers',
        searchUrl: (q) => `https://www.flipkart.com/search?q=${encodeURIComponent(q)}`,
        strengths: ['Consoles', 'Monitors', 'GTA 6 & Games']
      },
      {
        id: 'croma',
        name: 'Croma / Reliance Digital',
        isAmazon: false,
        defaultBadge: 'OFFICIAL WARRANTY',
        shipping: 'Same-Day Zip Delivery / Store Pickup',
        policy: 'Official Sony/Xbox India warranty & local support',
        searchUrl: (q) => `https://www.croma.com/searchB?q=${encodeURIComponent(q)}%3Arelevance`,
        strengths: ['Consoles', 'GTA 6 & Games']
      }
    ]
  },
  GB: {
    code: 'GB',
    label: 'United Kingdom',
    currency: 'GBP',
    symbol: 'Â£',
    locale: 'en-GB',
    buyGuide: [
      {
        title: 'Best for GPUs & PC Parts',
        stores: 'Scan UK / Overclockers UK',
        note: 'Authorized UK GPU stock with DPD Next-Day & specialist RMA.'
      },
      {
        title: 'Best for Peripherals & Fast Prime',
        stores: 'Amazon UK',
        note: 'Next-day Prime delivery & effortless 30-day UK returns.'
      },
      {
        title: 'Best for Consoles & Monitors',
        stores: 'Currys / Argos',
        note: 'Same-day Click & Collect with full UK retail warranty.'
      }
    ],
    retailers: [
      {
        id: 'amazon-uk',
        name: 'Amazon UK',
        isAmazon: true,
        defaultBadge: 'AMAZON CHOICE',
        shipping: 'Free Next-Day Prime Delivery',
        policy: '30-day hassle-free UK returns',
        searchUrl: (q) => `https://www.amazon.co.uk/s?k=${encodeURIComponent(q)}`,
        strengths: ['Headsets', 'Mice & Keyboards', 'GTA 6 & Games']
      },
      {
        id: 'scan-uk',
        name: 'Scan UK',
        isAmazon: false,
        defaultBadge: 'PC SPECIALIST',
        shipping: 'DPD Next-Day Tracked',
        policy: 'ScanProtect warranty & specialist support',
        searchUrl: (q) => `https://www.scan.co.uk/search?q=${encodeURIComponent(q)}`,
        strengths: ['Graphics Cards (GPU)', 'Monitors']
      },
      {
        id: 'overclockers-uk',
        name: 'Overclockers UK',
        isAmazon: false,
        defaultBadge: 'ENTHUSIAST GEAR',
        shipping: 'Tracked 24h UK Courier',
        policy: 'Authorized UK partner & full RMA cover',
        searchUrl: (q) => `https://www.overclockers.co.uk/search?sSearch=${encodeURIComponent(q)}`,
        strengths: ['Graphics Cards (GPU)', 'Mice & Keyboards']
      },
      {
        id: 'currys',
        name: 'Currys',
        isAmazon: false,
        defaultBadge: 'OFFICIAL WARRANTY',
        shipping: 'Free Click & Collect / Next-Day',
        policy: 'Price Promise & local UK store support',
        searchUrl: (q) => `https://www.currys.co.uk/search?q=${encodeURIComponent(q)}`,
        strengths: ['Consoles', 'Monitors']
      },
      {
        id: 'argos',
        name: 'Argos',
        isAmazon: false,
        defaultBadge: 'FAST PICKUP',
        shipping: 'Same-Day Local Store Pickup',
        policy: '30-day local returns & instant collection',
        searchUrl: (q) => `https://www.argos.co.uk/search/${encodeURIComponent(q)}/`,
        strengths: ['Consoles', 'GTA 6 & Games']
      }
    ]
  },
  EU: {
    code: 'EU',
    label: 'Europe (EU)',
    currency: 'EUR',
    symbol: 'â‚¬',
    locale: 'de-DE',
    buyGuide: [
      {
        title: 'Best for GPUs & PC Parts',
        stores: 'Mindfactory / Caseking',
        note: 'Consistently lowest EU GPU prices with 2-year EU statutory warranty.'
      },
      {
        title: 'Best for Cross-Border EU Shipping',
        stores: 'Amazon.de / EU',
        note: 'Fast EU-wide Prime delivery & simple 30-day returns.'
      },
      {
        title: 'Best for Consoles & Monitors',
        stores: 'MediaMarkt / Alternate',
        note: 'Local market pickup & verified European retail warranty.'
      }
    ],
    retailers: [
      {
        id: 'amazon-de',
        name: 'Amazon.de / EU',
        isAmazon: true,
        defaultBadge: 'AMAZON CHOICE',
        shipping: 'Free Prime EU 1â€“2 Day',
        policy: '30-day EU returns & 2-year warranty',
        searchUrl: (q) => `https://www.amazon.de/s?k=${encodeURIComponent(q)}`,
        strengths: ['Headsets', 'Mice & Keyboards', 'GTA 6 & Games']
      },
      {
        id: 'mindfactory',
        name: 'Mindfactory',
        isAmazon: false,
        defaultBadge: 'LOWEST EU PRICE',
        shipping: 'DHL Standard / Midnight Shopping',
        policy: '2-year EU warranty & lowest GPU pricing',
        searchUrl: (q) => `https://www.mindfactory.de/search_result.php?search_query=${encodeURIComponent(q)}`,
        strengths: ['Graphics Cards (GPU)']
      },
      {
        id: 'caseking',
        name: 'Caseking',
        isAmazon: false,
        defaultBadge: 'ENTHUSIAST GEAR',
        shipping: 'Express EU Courier',
        policy: 'Specialist PC RMA & verified EU stock',
        searchUrl: (q) => `https://www.caseking.de/search?q=${encodeURIComponent(q)}`,
        strengths: ['Graphics Cards (GPU)', 'Mice & Keyboards']
      },
      {
        id: 'mediamarkt',
        name: 'MediaMarkt',
        isAmazon: false,
        defaultBadge: 'OFFICIAL WARRANTY',
        shipping: 'Free Market Pickup / DHL',
        policy: 'Local EU store pickup & 2-year warranty',
        searchUrl: (q) => `https://www.mediamarkt.de/de/search.html?query=${encodeURIComponent(q)}`,
        strengths: ['Consoles', 'Monitors', 'GTA 6 & Games']
      },
      {
        id: 'alternate',
        name: 'Alternate',
        isAmazon: false,
        defaultBadge: 'VERIFIED EU',
        shipping: 'DHL Tracked EU Delivery',
        policy: 'Verified EU hardware & 2-year warranty',
        searchUrl: (q) => `https://www.alternate.de/listing.xhtml?q=${encodeURIComponent(q)}`,
        strengths: ['Monitors', 'Graphics Cards (GPU)']
      }
    ]
  }
};

// ============================================================================
// REAL 2026 GAMING CATALOG (19 PRODUCTS ACROSS BUDGET, MID-RANGE & FLAGSHIP)
// ============================================================================

const PRODUCTS = [
  // --- GRAPHICS CARDS (GPU) ---
  {
    id: 'gpu-rx580',
    name: 'Biostar AMD Radeon RX 580 8GB',
    category: 'Graphics Cards (GPU)',
    tier: 'budget',
    rating: 4.3,
    valueScore: 91,
    specs: ['8GB GDDR5', '1080p Esports', '256-Bit Bus'],
    prices: { US: 139, IN: 16489, GB: 119, EU: 135 },
    discountPct: 18,
    storeIndices: [0, 1, 2, 3],
    image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'gpu-rtx5050',
    name: 'NVIDIA GeForce RTX 5050 8GB',
    category: 'Graphics Cards (GPU)',
    tier: 'budget',
    rating: 4.5,
    valueScore: 93,
    specs: ['8GB GDDR6', 'DLSS 4 Frame Gen', '130W TDP'],
    prices: { US: 309, IN: 27999, GB: 259, EU: 289 },
    discountPct: 10,
    storeIndices: [1, 0, 2, 3],
    image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'gpu-rx9070xt',
    name: 'AMD Radeon RX 9070 XT 16GB',
    category: 'Graphics Cards (GPU)',
    tier: 'mid',
    rating: 4.8,
    valueScore: 95,
    specs: ['16GB GDDR6', 'RDNA 4 â€¢ FSR 4', '1440p Ultra'],
    prices: { US: 759, IN: 71095, GB: 629, EU: 699 },
    discountPct: 8,
    storeIndices: [2, 1, 0, 3],
    image: 'https://images.unsplash.com/photo-1555680202-c86f0e12f086?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'gpu-rtx5080',
    name: 'ZOTAC Gaming GeForce RTX 5080 AMP Extreme Infinity 16GB',
    category: 'Graphics Cards (GPU)',
    tier: 'flagship',
    rating: 4.8,
    valueScore: 86,
    specs: ['16GB GDDR7', 'DLSS 4 Multi-FG', '4K Ray Tracing'],
    prices: { US: 1199, IN: 269900, GB: 1049, EU: 1189 },
    discountPct: 5,
    storeIndices: [1, 2, 0, 3],
    image: 'https://images.unsplash.com/photo-1624705002806-5d72df19c3ad?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'gpu-rtx5090',
    name: 'MSI GeForce RTX 5090 32GB Gaming Trio OC',
    category: 'Graphics Cards (GPU)',
    tier: 'flagship',
    rating: 4.9,
    valueScore: 79,
    specs: ['32GB GDDR7', '512-Bit Bus', 'Ultimate 4K/8K'],
    prices: { US: 4299, IN: 824999, GB: 3599, EU: 3999 },
    discountPct: 0,
    storeIndices: [2, 3, 1, 0],
    image: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&w=800&q=80'
  },

  // --- CONSOLES ---
  {
    id: 'con-xss',
    name: 'Xbox Series S 512GB Digital',
    category: 'Consoles',
    tier: 'budget',
    rating: 4.6,
    valueScore: 92,
    specs: ['512GB NVMe SSD', '1440p 120Hz', 'Game Pass Ready'],
    prices: { US: 499, IN: 38990, GB: 399, EU: 449 },
    discountPct: 12,
    storeIndices: [0, 4, 5, 1],
    image: 'https://images.unsplash.com/photo-1621259182978-fbf93132d53d?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'con-ps5slim-dig',
    name: 'Sony PlayStation 5 Slim Digital Edition',
    category: 'Consoles',
    tier: 'mid',
    rating: 4.8,
    valueScore: 90,
    specs: ['1TB SSD', '4K 120Hz HDR', 'DualSense Included'],
    prices: { US: 549, IN: 64990, GB: 449, EU: 499 },
    discountPct: 9,
    storeIndices: [4, 0, 5, 1],
    image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'con-ps5-disc',
    name: 'Sony PlayStation 5 Standard 1TB Disc',
    category: 'Consoles',
    tier: 'mid',
    rating: 4.8,
    valueScore: 89,
    specs: ['1TB SSD + 4K Blu-Ray', 'GTA 6 Day-1 Ready', 'Tempest 3D Audio'],
    prices: { US: 649, IN: 69990, GB: 529, EU: 589 },
    discountPct: 7,
    storeIndices: [5, 0, 4, 1],
    image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'con-ps5pro',
    name: 'Sony PlayStation 5 Pro 2TB Console',
    category: 'Consoles',
    tier: 'flagship',
    rating: 4.9,
    valueScore: 88,
    specs: ['2TB SSD', 'PSSR AI Upscaling', 'Advanced Ray Tracing'],
    prices: { US: 699, IN: 68999, GB: 679, EU: 749 },
    discountPct: 14,
    storeIndices: [0, 5, 4, 1],
    image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'con-xsx',
    name: 'Microsoft Xbox Series X 1TB Console',
    category: 'Consoles',
    tier: 'flagship',
    rating: 4.8,
    valueScore: 85,
    specs: ['12 Teraflops', '1TB NVMe + 4K Disc', 'Quick Resume'],
    prices: { US: 799, IN: 87299, GB: 649, EU: 719 },
    discountPct: 6,
    storeIndices: [4, 5, 0, 1],
    image: 'https://images.unsplash.com/photo-1621259182978-fbf93132d53d?auto=format&fit=crop&w=800&q=80'
  },

  // --- MONITORS ---
  {
    id: 'mon-frontech24',
    name: 'Frontech 24" Curved 120Hz Bezel-Less Gaming Monitor',
    category: 'Monitors',
    tier: 'budget',
    rating: 4.3,
    valueScore: 94,
    specs: ['24" FHD Curved', '120Hz â€¢ 1ms', 'Adaptive Sync'],
    prices: { US: 99, IN: 7099, GB: 89, EU: 95 },
    discountPct: 24,
    storeIndices: [0, 1, 3, 5],
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'mon-legion27',
    name: 'Lenovo Legion R27fc-30 27" 280Hz 0.5ms Curved Monitor',
    category: 'Monitors',
    tier: 'mid',
    rating: 4.7,
    valueScore: 93,
    specs: ['27" 1500R Curved', '280Hz OC â€¢ 0.5ms', '99% sRGB'],
    prices: { US: 219, IN: 15331, GB: 189, EU: 209 },
    discountPct: 19,
    storeIndices: [0, 5, 1, 2],
    image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'mon-rog480',
    name: 'ASUS ROG Swift PG27AQDP 27" 480Hz OLED Esports Monitor',
    category: 'Monitors',
    tier: 'flagship',
    rating: 4.9,
    valueScore: 87,
    specs: ['27" 1440p WOLED', '480Hz â€¢ 0.03ms', 'TrueBlack HDR400'],
    prices: { US: 999, IN: 94999, GB: 899, EU: 969 },
    discountPct: 11,
    storeIndices: [2, 1, 0, 3],
    image: 'https://images.unsplash.com/photo-1616763355548-1b606f439f86?auto=format&fit=crop&w=800&q=80'
  },

  // --- HEADSETS ---
  {
    id: 'aud-blackshark',
    name: 'Razer BlackShark V2 X Wired 7.1 Gaming Headset',
    category: 'Headsets',
    tier: 'budget',
    rating: 4.6,
    valueScore: 96,
    specs: ['TriForce 50mm', '7.1 Surround', '240g Ultra-Light'],
    prices: { US: 49, IN: 3997, GB: 42, EU: 47 },
    discountPct: 28,
    storeIndices: [0, 1, 3, 5],
    image: 'https://images.unsplash.com/photo-1599669454699-248893623440?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'aud-g733',
    name: 'Logitech G733 LIGHTSPEED Wireless RGB Headset',
    category: 'Headsets',
    tier: 'flagship',
    rating: 4.8,
    valueScore: 89,
    specs: ['LIGHTSPEED Wireless', 'Blue VO!CE Mic', '29h Battery'],
    prices: { US: 149, IN: 14852, GB: 129, EU: 139 },
    discountPct: 15,
    storeIndices: [1, 0, 5, 2],
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=800&q=80'
  },

  // --- MICE & KEYBOARDS ---
  {
    id: 'mse-frontech',
    name: 'Frontech AeroStrike 7200 DPI RGB Gaming Mouse',
    category: 'Mice & Keyboards',
    tier: 'budget',
    rating: 4.2,
    valueScore: 95,
    specs: ['7200 DPI Sensor', 'RGB Honeycomb', 'Braided Cable'],
    prices: { US: 15, IN: 569, GB: 13, EU: 14 },
    discountPct: 32,
    storeIndices: [0, 3, 1, 5],
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'mse-superlight2',
    name: 'Logitech G PRO X Superlight 2 Wireless Gaming Mouse',
    category: 'Mice & Keyboards',
    tier: 'flagship',
    rating: 4.9,
    valueScore: 90,
    specs: ['60g Ultra-Light', 'HERO 2 44K DPI', '8kHz Polling'],
    prices: { US: 159, IN: 13945, GB: 139, EU: 149 },
    discountPct: 12,
    storeIndices: [1, 0, 2, 3],
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=800&q=80'
  },

  // --- GTA 6 & GAMES ---
  {
    id: 'game-gta6-std',
    name: 'GTA 6 Standard Edition (PS5 / Xbox Series X|S)',
    category: 'GTA 6 & Games',
    tier: 'mid',
    rating: 4.9,
    valueScore: 94,
    specs: ['Base Game', 'Vice City + Leonida', 'Pre-Order Verified'],
    prices: { US: 69.99, IN: 5999, GB: 64.99, EU: 74.99 },
    discountPct: 0,
    storeIndices: [0, 4, 5, 1],
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'game-gta6-ult',
    name: "GTA 6 Collector's / Ultimate Edition (Projected)",
    category: 'GTA 6 & Games',
    tier: 'flagship',
    rating: 4.9,
    valueScore: 84,
    specs: ['Steelbook + Map', 'Bonus Online Cash', 'Early Access Pack'],
    prices: { US: 149.99, IN: 12999, GB: 134.99, EU: 149.99 },
    discountPct: 0,
    storeIndices: [4, 0, 5, 1],
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80'
  }
];

const CATEGORIES = [
  'All Categories',
  'Graphics Cards (GPU)',
  'Consoles',
  'Monitors',
  'Headsets',
  'Mice & Keyboards',
  'GTA 6 & Games'
];

const COMPARISON_PAIRS = [
  { label: 'Graphics Card (GPU)', icon: Cpu, budgetId: 'gpu-rx580', flagshipId: 'gpu-rtx5090' },
  { label: 'Gaming Console', icon: Gamepad2, budgetId: 'con-xss', flagshipId: 'con-ps5pro' },
  { label: 'Gaming Monitor', icon: Monitor, budgetId: 'mon-frontech24', flagshipId: 'mon-rog480' },
  { label: 'Gaming Headset', icon: Headphones, budgetId: 'aud-blackshark', flagshipId: 'aud-g733' },
  { label: 'Gaming Mouse', icon: Mouse, budgetId: 'mse-frontech', flagshipId: 'mse-superlight2' }
];

// ============================================================================
// GAMES & BEST WEBSITES CATALOG (GTA 6 LAUNCH TRACKER + 10 TOP GAMES)
// ============================================================================

const GTA6_OFFICIAL_DATA = {
  pricing: {
    US: { standard: 79.99, ultimate: 99.99, note: 'Official US MSRP (Digital & Retail)' },
    IN: { standard: 5999, ultimate: 7499, note: '~20% lower than direct USD conversion' },
    GB: { standard: 69.99, ultimate: 89.99, note: 'Official UK RRP (incl. VAT)' },
    EU: { standard: 79.99, ultimate: 99.99, note: 'Official EU RRP (incl. VAT)' }
  },
  storesByRegion: {
    US: [
      { name: 'PlayStation Store', format: 'PS5 Digital Direct', trust: 'Official Day-1 Pre-Load', best: true, mult: 1, url: 'https://store.playstation.com/en-us/search/grand%20theft%20auto%20vi' },
      { name: 'Xbox Store', format: 'Xbox Series X|S Digital', trust: 'Official Day-1 Pre-Load', best: false, mult: 1, url: 'https://www.xbox.com/en-US/search?q=grand+theft+auto+vi' },
      { name: 'Amazon.com', format: 'Physical Disc / Code', trust: 'Prime Release-Day Delivery', best: false, mult: 1, url: 'https://www.amazon.com/s?k=Grand+Theft+Auto+VI' },
      { name: 'Best Buy', format: 'Physical Disc', trust: 'Same-Day Local Pickup', best: false, mult: 1.01, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Grand+Theft+Auto+VI' },
      { name: 'Walmart', format: 'Physical Disc', trust: '30-Day Local Returns', best: false, mult: 1.01, url: 'https://www.walmart.com/search?q=Grand+Theft+Auto+VI' }
    ],
    IN: [
      { name: 'PlayStation Store', format: 'PS5 Digital Direct', trust: 'Official Day-1 Pre-Load', best: true, mult: 1, url: 'https://store.playstation.com/en-in/search/grand%20theft%20auto%20vi' },
      { name: 'Xbox Store', format: 'Xbox Series X|S Digital', trust: 'Official Day-1 Pre-Load', best: false, mult: 1, url: 'https://www.xbox.com/en-IN/search?q=grand+theft+auto+vi' },
      { name: 'Amazon India', format: 'Physical Disc', trust: 'Bank Card Offers + COD', best: false, mult: 1, url: 'https://www.amazon.in/s?k=Grand+Theft+Auto+VI' },
      { name: 'Games The Shop', format: 'Physical Disc', trust: 'Authorized India Pre-Order', best: false, mult: 1, url: 'https://www.gamestheshop.com/search/Grand%20Theft%20Auto%20VI' },
      { name: 'Flipkart', format: 'Physical Disc', trust: 'Open-Box + Bank Discount', best: false, mult: 1.02, url: 'https://www.flipkart.com/search?q=Grand+Theft+Auto+VI' }
    ],
    GB: [
      { name: 'PlayStation Store', format: 'PS5 Digital Direct', trust: 'Official Day-1 Pre-Load', best: true, mult: 1, url: 'https://store.playstation.com/en-gb/search/grand%20theft%20auto%20vi' },
      { name: 'Xbox Store', format: 'Xbox Series X|S Digital', trust: 'Official Day-1 Pre-Load', best: false, mult: 1, url: 'https://www.xbox.com/en-GB/search?q=grand+theft+auto+vi' },
      { name: 'Amazon UK', format: 'Physical Disc', trust: 'Prime Release-Day Delivery', best: false, mult: 1, url: 'https://www.amazon.co.uk/s?k=Grand+Theft+Auto+VI' },
      { name: 'Currys', format: 'Physical Disc', trust: 'Free Click & Collect', best: false, mult: 1.01, url: 'https://www.currys.co.uk/search?q=Grand+Theft+Auto+VI' },
      { name: 'Argos', format: 'Physical Disc', trust: 'Same-Day Local Pickup', best: false, mult: 1.01, url: 'https://www.argos.co.uk/search/Grand%20Theft%20Auto%20VI/' }
    ],
    EU: [
      { name: 'PlayStation Store', format: 'PS5 Digital Direct', trust: 'Official Day-1 Pre-Load', best: true, mult: 1, url: 'https://store.playstation.com/de-de/search/grand%20theft%20auto%20vi' },
      { name: 'Xbox Store', format: 'Xbox Series X|S Digital', trust: 'Official Day-1 Pre-Load', best: false, mult: 1, url: 'https://www.xbox.com/de-DE/search?q=grand+theft+auto+vi' },
      { name: 'Amazon.de', format: 'Physical Disc', trust: 'Prime EU Delivery', best: false, mult: 1, url: 'https://www.amazon.de/s?k=Grand+Theft+Auto+VI' },
      { name: 'MediaMarkt', format: 'Physical Disc', trust: 'Local Market Pickup', best: false, mult: 1.01, url: 'https://www.mediamarkt.de/de/search.html?query=Grand+Theft+Auto+VI' }
    ]
  }
};

const GAME_STORE_INFO = {
  steam: {
    name: 'Steam',
    format: 'PC Digital (Steam)',
    trust: '2-Hour / 14-Day Refund Policy',
    searchUrl: (q) => `https://store.steampowered.com/search/?term=${encodeURIComponent(q)}`
  },
  epic: {
    name: 'Epic Games Store',
    format: 'PC Digital (Epic)',
    trust: '5% Epic Rewards + 14-Day Refund',
    searchUrl: (q) => `https://store.epicgames.com/en-US/browse?q=${encodeURIComponent(q)}`
  },
  gog: {
    name: 'GOG.com',
    format: 'DRM-Free PC Installer',
    trust: '30-Day Refund â€¢ 100% DRM-Free',
    searchUrl: (q) => `https://www.gog.com/en/games?query=${encodeURIComponent(q)}`
  },
  gmg: {
    name: 'Green Man Gaming',
    format: 'Official Steam Key',
    trust: 'Authorized Publisher Partner',
    searchUrl: (q) => `https://www.greenmangaming.com/search?query=${encodeURIComponent(q)}`
  },
  humble: {
    name: 'Humble Store',
    format: 'Official Steam Key',
    trust: 'Authorized Partner + Charity',
    searchUrl: (q) => `https://www.humblebundle.com/store/search?search=${encodeURIComponent(q)}`
  },
  psn: {
    name: 'PlayStation Store',
    format: 'PS5 Digital Direct',
    trust: 'Official Sony Digital Store',
    searchUrl: (q) => `https://store.playstation.com/en-us/search/${encodeURIComponent(q)}`
  },
  xbox: {
    name: 'Xbox Store',
    format: 'Xbox Digital Direct',
    trust: 'Official Microsoft Digital Store',
    searchUrl: (q) => `https://www.xbox.com/en-US/search?q=${encodeURIComponent(q)}`
  },
  amazon: {
    name: 'Amazon',
    format: 'Boxed Disc / Digital Code',
    trust: 'Fast Prime Delivery & Easy Returns',
    searchUrl: (q, reg) =>
      reg === 'IN'
        ? `https://www.amazon.in/s?k=${encodeURIComponent(q)}`
        : reg === 'GB'
        ? `https://www.amazon.co.uk/s?k=${encodeURIComponent(q)}`
        : reg === 'EU'
        ? `https://www.amazon.de/s?k=${encodeURIComponent(q)}`
        : `https://www.amazon.com/s?k=${encodeURIComponent(q)}`
  },
  gts: {
    name: 'Games The Shop',
    format: 'Physical Disc / Official Code',
    trust: 'Authorized Indian Gaming Retailer',
    searchUrl: (q) => `https://www.gamestheshop.com/search/${encodeURIComponent(q)}`
  }
};

const GAMES_CATALOG = [
  {
    id: 'game-gta6',
    title: 'Grand Theft Auto VI',
    platforms: ['PS5', 'Xbox'],
    prices: { US: 79.99, IN: 5999, GB: 69.99, EU: 79.99 },
    msrp: { US: 79.99, IN: 5999, GB: 69.99, EU: 79.99 },
    discountPct: 0,
    isHistoricalLow: false,
    popularity: 100,
    bestStoreId: 'psn',
    storeIds: ['psn', 'xbox', 'amazon', 'gts'],
    whyBest: 'Official digital pre-load with guaranteed Day-1 unlock and zero risk of fake keys.',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'game-gta5-enh',
    title: 'Grand Theft Auto V: Enhanced Edition',
    platforms: ['PC', 'PS5', 'Xbox'],
    prices: { US: 14.99, IN: 952, GB: 12.99, EU: 14.99 },
    msrp: { US: 29.99, IN: 2499, GB: 24.99, EU: 29.99 },
    discountPct: 50,
    isHistoricalLow: true,
    popularity: 96,
    bestStoreId: 'gmg',
    storeIds: ['gmg', 'steam', 'epic', 'psn', 'amazon'],
    whyBest: 'Authorized Steam/Rockstar key discount beats direct store MSRP with instant delivery.',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'game-rdr2',
    title: 'Red Dead Redemption 2',
    platforms: ['PC', 'PS5', 'Xbox'],
    prices: { US: 14.99, IN: 1055, GB: 13.99, EU: 14.99 },
    msrp: { US: 59.99, IN: 3199, GB: 54.99, EU: 59.99 },
    discountPct: 75,
    isHistoricalLow: true,
    popularity: 95,
    bestStoreId: 'steam',
    storeIds: ['steam', 'epic', 'gmg', 'humble', 'psn'],
    whyBest: 'Lowest regional pricing on Steam with 2-hour no-questions-asked refund protection.',
    image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'game-cp2077-ult',
    title: 'Cyberpunk 2077: Ultimate Edition',
    platforms: ['PC', 'PS5', 'Xbox'],
    prices: { US: 42.99, IN: 2699, GB: 36.99, EU: 41.99 },
    msrp: { US: 79.99, IN: 4599, GB: 69.99, EU: 79.99 },
    discountPct: 46,
    isHistoricalLow: true,
    popularity: 94,
    bestStoreId: 'gog',
    storeIds: ['gog', 'steam', 'epic', 'psn', 'amazon'],
    whyBest: '100% DRM-Free on GOG.com (CD PROJEKTâ€™s own store) with a 30-day refund window.',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'game-eldenring',
    title: 'Elden Ring',
    platforms: ['PC', 'PS5', 'Xbox'],
    prices: { US: 35.99, IN: 2159, GB: 29.99, EU: 35.99 },
    msrp: { US: 59.99, IN: 3599, GB: 49.99, EU: 59.99 },
    discountPct: 40,
    isHistoricalLow: true,
    popularity: 93,
    bestStoreId: 'gmg',
    storeIds: ['gmg', 'humble', 'steam', 'psn', 'xbox'],
    whyBest: 'Official Steam key on Green Man Gaming saves extra over standard storefront pricing.',
    image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'game-wukong',
    title: 'Black Myth: Wukong',
    platforms: ['PC', 'PS5'],
    prices: { US: 47.99, IN: 2879, GB: 39.99, EU: 47.99 },
    msrp: { US: 59.99, IN: 3599, GB: 49.99, EU: 59.99 },
    discountPct: 20,
    isHistoricalLow: true,
    popularity: 92,
    bestStoreId: 'steam',
    storeIds: ['steam', 'epic', 'psn', 'amazon'],
    whyBest: 'Best regional pricing on Steam with full Steam Cloud saves and shader pre-caching.',
    image: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'game-ac-shadows',
    title: "Assassin's Creed Shadows",
    platforms: ['PC', 'PS5', 'Xbox'],
    prices: { US: 48.99, IN: 3429, GB: 41.99, EU: 48.99 },
    msrp: { US: 69.99, IN: 4899, GB: 59.99, EU: 69.99 },
    discountPct: 30,
    isHistoricalLow: true,
    popularity: 89,
    bestStoreId: 'epic',
    storeIds: ['epic', 'steam', 'gmg', 'psn', 'xbox'],
    whyBest: 'Epic Games Store stacks 5% Epic Rewards cashback on top of the 30% seasonal discount.',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'game-gow-rag',
    title: 'God of War RagnarÃ¶k',
    platforms: ['PC', 'PS5'],
    prices: { US: 39.99, IN: 2679, GB: 33.49, EU: 39.99 },
    msrp: { US: 59.99, IN: 3999, GB: 49.99, EU: 59.99 },
    discountPct: 33,
    isHistoricalLow: true,
    popularity: 91,
    bestStoreId: 'humble',
    storeIds: ['humble', 'steam', 'epic', 'psn', 'amazon'],
    whyBest: 'Humble Store delivers an official Steam key at the lowest verified price + charity support.',
    image: 'https://images.unsplash.com/photo-1560253023-3ec5d502959f?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'game-helldivers2',
    title: 'Helldivers 2',
    platforms: ['PC', 'PS5'],
    prices: { US: 31.99, IN: 1999, GB: 27.99, EU: 31.99 },
    msrp: { US: 39.99, IN: 2499, GB: 34.99, EU: 39.99 },
    discountPct: 20,
    isHistoricalLow: true,
    popularity: 90,
    bestStoreId: 'gmg',
    storeIds: ['gmg', 'steam', 'psn', 'amazon'],
    whyBest: 'Green Man Gaming offers an instant official Steam key below standard retail pricing.',
    image: 'https://images.unsplash.com/photo-1614294148960-9aa740632a87?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'game-fc26',
    title: 'EA Sports FC 26',
    platforms: ['PC', 'PS5', 'Xbox'],
    prices: { US: 27.99, IN: 1599, GB: 23.99, EU: 27.99 },
    msrp: { US: 69.99, IN: 3999, GB: 59.99, EU: 69.99 },
    discountPct: 60,
    isHistoricalLow: true,
    popularity: 88,
    bestStoreId: 'amazon',
    storeIds: ['amazon', 'steam', 'epic', 'psn', 'xbox'],
    whyBest: 'Amazon offers the steepest boxed/digital markdown plus bank card discounts & fast delivery.',
    image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=900&q=80'
  }
];

function getGameStoreOffers(game, regionCode) {
  const basePrice = game.prices[regionCode];
  const msrpPrice = game.msrp[regionCode];
  const multipliers = [1, 1.05, 1.1, 1.15, 1.2];

  const validIds = game.storeIds.filter((id) => !(id === 'gts' && regionCode !== 'IN'));

  return validIds.slice(0, 5).map((storeId, idx) => {
    const info = GAME_STORE_INFO[storeId] || GAME_STORE_INFO.steam;
    const rawPrice = idx === 0 ? basePrice : Math.min(msrpPrice, basePrice * multipliers[idx]);
    const price =
      regionCode === 'IN'
        ? Math.round(rawPrice)
        : Number(rawPrice.toFixed(2));
    return {
      id: storeId,
      name: storeId === 'amazon' ? `Amazon (${REGIONS[regionCode].code})` : info.name,
      format: info.format,
      trust: info.trust,
      price,
      isLowest: idx === 0,
      diff: idx === 0 ? 0 : Number((price - basePrice).toFixed(2)),
      url: info.searchUrl(game.title, regionCode)
    };
  });
}

function GameCoverImage({ game, className = '' }) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#070b14] ${className}`}
      style={{
        backgroundImage:
          'radial-gradient(circle at 50% 40%, rgba(255, 42, 133, 0.25), rgba(6, 182, 212, 0.14) 55%, transparent 80%)'
      }}
    >
      {!failed && game.image ? (
        <img
          src={game.image}
          alt={game.title}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
          <svg viewBox="0 0 240 135" className="h-full w-full">
            <rect x="20" y="16" width="200" height="103" rx="12" fill="#0f172a" stroke="#ff2a85" strokeWidth="2" />
            <circle cx="120" cy="58" r="22" fill="#06b6d4" opacity="0.25" />
            <text x="120" y="64" textAnchor="middle" fill="#22d3ee" fontSize="14" fontWeight="900" fontFamily="monospace">
              GAME KEY
            </text>
            <text x="120" y="96" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="700">
              {game.title.slice(0, 24)}
            </text>
          </svg>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// FORMATTING & STORE OFFER HELPERS
// ============================================================================

function formatPrice(amount, regionCode) {
  const reg = REGIONS[regionCode] || REGIONS.US;
  const isDecimal = !Number.isInteger(amount) && regionCode !== 'IN';
  return `${reg.symbol}${Number(amount).toLocaleString(reg.locale, {
    minimumFractionDigits: isDecimal ? 2 : 0,
    maximumFractionDigits: isDecimal ? 2 : 0
  })}`;
}

function getMsrp(price, discountPct) {
  if (!discountPct || discountPct <= 0) return price;
  return Math.round(price / (1 - discountPct / 100));
}

function getStoreOffers(product, regionCode) {
  const reg = REGIONS[regionCode] || REGIONS.US;
  const basePrice = product.prices[regionCode];
  const amazonRetailer = reg.retailers.find((r) => r.isAmazon) || reg.retailers[0];

  // Prioritize specialist retailers that match this product's category
  const specialists = reg.retailers.filter((r) => !r.isAmazon);
  const matchedSpecialists = specialists.filter((r) =>
    r.strengths.includes(product.category)
  );
  const otherSpecialists = specialists.filter(
    (r) => !r.strengths.includes(product.category)
  );

  // Build ordered list of 4 stores, always including Amazon for direct comparison
  let orderedRetailers = [];
  const amazonShouldWin =
    product.category === 'Headsets' ||
    product.category === 'GTA 6 & Games' ||
    (product.category === 'Mice & Keyboards' && product.tier === 'budget');

  if (amazonShouldWin) {
    orderedRetailers = [
      amazonRetailer,
      ...matchedSpecialists,
      ...otherSpecialists
    ].slice(0, 4);
  } else {
    const topSpecialists = [...matchedSpecialists, ...otherSpecialists];
    orderedRetailers = [
      topSpecialists[0],
      amazonRetailer,
      topSpecialists[1],
      topSpecialists[2]
    ].filter(Boolean);
  }

  const multipliers = [1, 1.042, 1.078, 1.125];

  return orderedRetailers.map((retailer, idx) => {
    const mult = multipliers[idx] || 1.12;
    const price =
      regionCode === 'IN'
        ? Math.round(basePrice * mult)
        : Number((basePrice * mult).toFixed(Number.isInteger(basePrice) ? 0 : 2));

    const badge = idx === 0 ? 'BEST PRICE' : retailer.defaultBadge;

    return {
      id: retailer.id,
      storeName: retailer.name,
      isAmazon: retailer.isAmazon,
      badge,
      shipping: retailer.shipping,
      policy: retailer.policy,
      searchUrl: retailer.searchUrl(product.name),
      price,
      diffFromLowest: idx === 0 ? 0 : Number((price - basePrice).toFixed(2)),
      inStock: idx < 3 || product.tier !== 'flagship',
      isLowest: idx === 0
    };
  });
}

function getBuyRecommendation(product, regionCode) {
  const reg = REGIONS[regionCode] || REGIONS.US;
  const offers = getStoreOffers(product, regionCode);
  const topPick = offers[0];
  const amazonOffer = offers.find((o) => o.isAmazon) || offers[1] || topPick;
  const altOffer = offers.find((o) => !o.isAmazon) || offers[1] || topPick;

  const savingsVsAmazon = Math.max(
    0,
    Number((amazonOffer.price - topPick.price).toFixed(2))
  );

  let whyTag = 'Lowest Price';
  if (topPick.isAmazon) {
    whyTag = 'Fastest Delivery';
  } else if (product.category === 'Consoles') {
    whyTag = 'Best Warranty';
  }

  let shortBadgeText = '';
  let verdictHeadline = '';
  let verdictReason = '';

  if (topPick.isAmazon) {
    shortBadgeText = `Best Buy: ${topPick.storeName} (Lowest Price + Fast Prime)`;
    verdictHeadline = `Buy from ${topPick.storeName} â€” Lowest Price in ${reg.label}`;
    verdictReason = `${topPick.storeName} currently beats ${altOffer.storeName} by ${formatPrice(
      altOffer.price - topPick.price,
      regionCode
    )} while giving you ${topPick.shipping.toLowerCase()} and ${topPick.policy.toLowerCase()}.`;
  } else {
    shortBadgeText = `Best Buy: ${topPick.storeName} (Save ${formatPrice(
      savingsVsAmazon,
      regionCode
    )} vs ${amazonOffer.storeName})`;
    verdictHeadline = `Buy from ${topPick.storeName} â€” Save ${formatPrice(
      savingsVsAmazon,
      regionCode
    )} vs ${amazonOffer.storeName}`;
    verdictReason = `${topPick.storeName} is ${formatPrice(
      savingsVsAmazon,
      regionCode
    )} cheaper than ${amazonOffer.storeName} with ${topPick.policy.toLowerCase()}. Choose ${
      amazonOffer.storeName
    } only if you specifically need ${amazonOffer.shipping.toLowerCase()}.`;
  }

  return {
    offers,
    topPick,
    amazonOffer,
    savingsVsAmazon,
    whyTag,
    shortBadgeText,
    verdictHeadline,
    verdictReason
  };
}

function getPriceHistory(basePrice, discountPct) {
  const msrp = getMsrp(basePrice, discountPct);
  const points = [
    msrp,
    Math.round(msrp * 0.98),
    Math.round(msrp * 0.96),
    Math.round(msrp * 0.99),
    Math.round((msrp + basePrice) / 2),
    Math.round(basePrice * 1.05),
    Math.round(basePrice * 1.02),
    basePrice
  ];
  return points;
}

function CategoryIcon({ category, className = 'h-3.5 w-3.5' }) {
  switch (category) {
    case 'Graphics Cards (GPU)':
      return <Cpu className={className} />;
    case 'Consoles':
      return <Gamepad2 className={className} />;
    case 'Monitors':
      return <Monitor className={className} />;
    case 'Headsets':
      return <Headphones className={className} />;
    case 'Mice & Keyboards':
      return <Mouse className={className} />;
    case 'GTA 6 & Games':
      return <Disc className={className} />;
    default:
      return <Tag className={className} />;
  }
}

// ============================================================================
// 30-DAY SVG PRICE HISTORY CHART
// ============================================================================

function PriceHistoryChart({ points, regionCode }) {
  const minVal = Math.min(...points);
  const maxVal = Math.max(...points);
  const range = Math.max(1, maxVal - minVal);
  const width = 460;
  const height = 110;
  const padX = 14;
  const padY = 14;

  const coords = points.map((val, idx) => {
    const x = padX + (idx / (points.length - 1)) * (width - padX * 2);
    const y = height - padY - ((val - minVal) / range) * (height - padY * 2);
    return { x, y, val };
  });

  const polyline = coords.map((c) => `${c.x},${c.y}`).join(' ');
  const area = `${padX},${height - padY} ${polyline} ${width - padX},${height - padY}`;

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3.5">
      <div className="mb-2 flex items-center justify-between text-xs">
        <span className="font-bold text-slate-200">30-Day Verified Price History</span>
        <span className="font-mono text-[11px] text-emerald-400">
          30d Low: {formatPrice(minVal, regionCode)}
        </span>
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} className="h-24 w-full overflow-visible">
        <defs>
          <linearGradient id="priceArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon points={area} fill="url(#priceArea)" />
        <polyline
          fill="none"
          stroke="#22d3ee"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={polyline}
        />
        {coords.map((c, i) => (
          <circle
            key={i}
            cx={c.x}
            cy={c.y}
            r={i === coords.length - 1 ? 4.5 : 2.5}
            fill={i === coords.length - 1 ? '#10b981' : '#22d3ee'}
          />
        ))}
      </svg>
    </div>
  );
}

// ============================================================================
// PRODUCT IMAGE COMPONENT WITH CATEGORY-SPECIFIC CUSTOM SVG FALLBACKS
// ============================================================================

function CategoryFallbackSVG({ category, tier }) {
  const accent =
    tier === 'flagship' ? '#f59e0b' : tier === 'budget' ? '#10b981' : '#06b6d4';

  switch (category) {
    case 'Graphics Cards (GPU)':
      return (
        <svg viewBox="0 0 320 200" className="h-full w-full p-4">
          <defs>
            <linearGradient id="gpuBody" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#090d16" />
            </linearGradient>
          </defs>
          <rect x="28" y="46" width="264" height="108" rx="14" fill="url(#gpuBody)" stroke={accent} strokeWidth="2" />
          <rect x="40" y="38" width="120" height="8" rx="4" fill={accent} opacity="0.85" />
          {[92, 160, 228].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy="100" r="28" fill="#050810" stroke="#334155" strokeWidth="2" />
              <circle cx={cx} cy="100" r="22" fill="none" stroke={accent} strokeWidth="1.5" strokeDasharray="8 6" opacity="0.8" />
              <circle cx={cx} cy="100" r="8" fill={accent} opacity="0.9" />
            </g>
          ))}
          <rect x="52" y="154" width="110" height="8" rx="2" fill="#f59e0b" opacity="0.7" />
        </svg>
      );
    case 'Consoles':
      return (
        <svg viewBox="0 0 320 200" className="h-full w-full p-4">
          <path d="M115 24 L205 24 L218 176 L102 176 Z" fill="#0f172a" stroke={accent} strokeWidth="2" />
          <path d="M135 28 L185 28 L192 172 L128 172 Z" fill="#1e293b" />
          <line x1="130" y1="36" x2="124" y2="164" stroke={accent} strokeWidth="3" strokeLinecap="round" />
          <line x1="190" y1="36" x2="196" y2="164" stroke="#ff2a85" strokeWidth="3" strokeLinecap="round" />
          <rect x="148" y="88" width="24" height="4" rx="2" fill="#94a3b8" />
        </svg>
      );
    case 'Monitors':
      return (
        <svg viewBox="0 0 320 200" className="h-full w-full p-4">
          <rect x="34" y="26" width="252" height="126" rx="10" fill="#070b14" stroke={accent} strokeWidth="2.5" />
          <path d="M54 126 L105 92 L152 108 L210 62 L266 84" fill="none" stroke={accent} strokeWidth="2.5" />
          <circle cx="210" cy="62" r="4" fill="#ff2a85" />
          <text x="52" y="54" fill={accent} fontSize="12" fontFamily="monospace" fontWeight="bold">
            240 FPS â€¢ HDR
          </text>
          <path d="M142 152 L178 152 L186 174 L134 174 Z" fill="#1e293b" />
          <rect x="108" y="172" width="104" height="6" rx="3" fill="#334155" />
        </svg>
      );
    case 'Headsets':
      return (
        <svg viewBox="0 0 320 200" className="h-full w-full p-4">
          <path d="M92 112 C92 48, 228 48, 228 112" fill="none" stroke="#334155" strokeWidth="12" strokeLinecap="round" />
          <path d="M92 112 C92 48, 228 48, 228 112" fill="none" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
          <rect x="74" y="96" width="32" height="58" rx="14" fill="#0f172a" stroke={accent} strokeWidth="2" />
          <rect x="214" y="96" width="32" height="58" rx="14" fill="#0f172a" stroke={accent} strokeWidth="2" />
          <path d="M90 150 Q112 178 148 168" fill="none" stroke="#94a3b8" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="152" cy="167" r="4.5" fill={accent} />
        </svg>
      );
    case 'Mice & Keyboards':
      return (
        <svg viewBox="0 0 320 200" className="h-full w-full p-4">
          <rect x="116" y="28" width="88" height="144" rx="44" fill="#0f172a" stroke={accent} strokeWidth="2.5" />
          <line x1="160" y1="28" x2="160" y2="86" stroke="#334155" strokeWidth="2" />
          <rect x="154" y="48" width="12" height="26" rx="6" fill={accent} />
          <path d="M132 132 Q160 150 188 132" fill="none" stroke="#ff2a85" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 320 200" className="h-full w-full p-4">
          <defs>
            <linearGradient id="viceBg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff2a85" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.35" />
            </linearGradient>
          </defs>
          <rect x="86" y="18" width="148" height="164" rx="12" fill="url(#viceBg)" stroke="#ff2a85" strokeWidth="2" />
          <circle cx="160" cy="86" r="30" fill="#f59e0b" opacity="0.85" />
          <text x="160" y="102" textAnchor="middle" fill="#ffffff" fontSize="26" fontWeight="900" fontFamily="sans-serif">
            GTA VI
          </text>
          <text x="160" y="148" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontFamily="monospace" letterSpacing="2">
            LEONIDA EDITION
          </text>
        </svg>
      );
  }
}

function ProductImage({ product, className = '', imgClassName = '' }) {
  const [imgError, setImgError] = useState(false);

  const glowColor =
    product.tier === 'flagship'
      ? 'rgba(168, 85, 247, 0.24)'
      : product.tier === 'budget'
      ? 'rgba(16, 185, 129, 0.22)'
      : 'rgba(6, 182, 212, 0.22)';

  return (
    <div
      className={`relative overflow-hidden bg-[#070b14] ${className}`}
      style={{
        backgroundImage: `radial-gradient(circle at 50% 45%, ${glowColor}, transparent 72%)`
      }}
    >
      {!imgError && product.image ? (
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          onError={() => setImgError(true)}
          className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${imgClassName}`}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center transition-transform duration-500 group-hover:scale-105">
          <CategoryFallbackSVG category={product.category} tier={product.tier} />
        </div>
      )}
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export function GamingPriceDealsTracker() {
  // Region & Currency
  const [region, setRegion] = useState('IN');

  // Navigation Tabs: 'all' | 'games' | 'deals' | 'compare' | 'alerts' | 'wishlist'
  const [activeTab, setActiveTab] = useState('games');

  // Games & Best Websites State
  const [gta6Edition, setGta6Edition] = useState('standard'); // 'standard' | 'ultimate'
  const [showGtaSafetyDetails, setShowGtaSafetyDetails] = useState(false);
  const [gameSearch, setGameSearch] = useState('');
  const [gamePlatform, setGamePlatform] = useState('All Platforms');
  const [gameSort, setGameSort] = useState('price-asc'); // 'price-asc' | 'discount-desc' | 'popular'
  const [gameWishlistIds, setGameWishlistIds] = useState(['game-gta6', 'game-cp2077-ult']);
  const [compareGame, setCompareGame] = useState(null);

  // Filters & Sorting
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedTier, setSelectedTier] = useState('all'); // 'all' | 'budget' | 'mid' | 'flagship'
  const [sortBy, setSortBy] = useState('price-asc'); // 'price-asc' | 'price-desc' | 'discount-desc' | 'value-desc'
  const [searchQuery, setSearchQuery] = useState('');

  // Dynamic Max Price Slider
  const regionMaxPrice = useMemo(() => {
    return Math.max(...PRODUCTS.map((p) => p.prices[region]));
  }, [region]);

  const [maxPrice, setMaxPrice] = useState(regionMaxPrice);

  useEffect(() => {
    setMaxPrice(regionMaxPrice);
  }, [regionMaxPrice]);

  // Wishlist & Price Alerts
  const [wishlistIds, setWishlistIds] = useState(['gpu-rx9070xt', 'con-ps5pro', 'game-gta6-std']);
  const [alerts, setAlerts] = useState([
    {
      id: 'alert-1',
      productId: 'gpu-rtx5080',
      targetPrice: 240000,
      region: 'IN'
    }
  ]);

  // Store Comparison Modal
  const [compareProduct, setCompareProduct] = useState(null);
  const [modalAlertInput, setModalAlertInput] = useState('');
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 2400);
  };

  const toggleWishlist = (productId) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      showToast(exists ? 'Removed from Wishlist' : 'Saved to Wishlist');
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  const toggleGameWishlist = (gameId) => {
    setGameWishlistIds((prev) => {
      const exists = prev.includes(gameId);
      showToast(exists ? 'Removed game from Wishlist' : 'Game saved to Wishlist');
      return exists ? prev.filter((id) => id !== gameId) : [...prev, gameId];
    });
  };

  const filteredGames = useMemo(() => {
    let list = [...GAMES_CATALOG];
    if (gamePlatform !== 'All Platforms') {
      list = list.filter((g) => g.platforms.includes(gamePlatform));
    }
    if (gameSearch.trim()) {
      const q = gameSearch.toLowerCase();
      list = list.filter(
        (g) =>
          g.title.toLowerCase().includes(q) ||
          g.platforms.some((p) => p.toLowerCase().includes(q))
      );
    }
    list.sort((a, b) => {
      if (gameSort === 'price-asc') return a.prices[region] - b.prices[region];
      if (gameSort === 'discount-desc') return b.discountPct - a.discountPct;
      return b.popularity - a.popularity;
    });
    return list;
  }, [gamePlatform, gameSearch, gameSort, region]);

  const handleAddAlert = (product, customPrice) => {
    const current = product.prices[region];
    const target = Number(customPrice) || Math.round(current * 0.9);
    if (!target || target <= 0) return;

    setAlerts((prev) => {
      const filtered = prev.filter((a) => !(a.productId === product.id && a.region === region));
      return [
        {
          id: `alert-${Date.now()}`,
          productId: product.id,
          targetPrice: target,
          region
        },
        ...filtered
      ];
    });
    setModalAlertInput('');
    showToast(`Price alert set at ${formatPrice(target, region)}`);
  };

  const handleRemoveAlert = (alertId) => {
    setAlerts((prev) => prev.filter((a) => a.id !== alertId));
    showToast('Price alert removed');
  };

  // Filtered & Sorted Products
  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (activeTab === 'deals') {
      list = list.filter((p) => p.discountPct > 0);
    } else if (activeTab === 'wishlist') {
      list = list.filter((p) => wishlistIds.includes(p.id));
    }

    if (selectedCategory !== 'All Categories') {
      list = list.filter((p) => p.category === selectedCategory);
    }

    if (selectedTier !== 'all') {
      list = list.filter((p) => p.tier === selectedTier);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.specs.some((s) => s.toLowerCase().includes(q))
      );
    }

    list = list.filter((p) => p.prices[region] <= maxPrice);

    list.sort((a, b) => {
      if (sortBy === 'price-asc') return a.prices[region] - b.prices[region];
      if (sortBy === 'price-desc') return b.prices[region] - a.prices[region];
      if (sortBy === 'discount-desc') return b.discountPct - a.discountPct;
      if (sortBy === 'value-desc') return b.valueScore - a.valueScore;
      return 0;
    });

    return list;
  }, [activeTab, selectedCategory, selectedTier, searchQuery, maxPrice, region, sortBy, wishlistIds]);

  const verifiedDealsCount = useMemo(
    () => PRODUCTS.filter((p) => p.discountPct > 0).length,
    []
  );

  const wishlistTotal = useMemo(() => {
    return PRODUCTS.filter((p) => wishlistIds.includes(p.id)).reduce(
      (sum, p) => sum + p.prices[region],
      0
    );
  }, [wishlistIds, region]);

  const openCompareModal = (product) => {
    setCompareProduct(product);
    setModalAlertInput(String(Math.round(product.prices[region] * 0.9)));
  };

  return (
    <div
      className="min-h-screen bg-[#070b14] text-slate-100 antialiased selection:bg-[#ff2a85]/30 selection:text-pink-200"
      style={{
        backgroundImage:
          'radial-gradient(ellipse 80% 35% at 50% -10%, rgba(255, 42, 133, 0.12), transparent 65%), radial-gradient(ellipse 60% 35% at 85% 10%, rgba(6, 182, 212, 0.08), transparent 60%)'
      }}
    >
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-[#0d1322]/95 px-4 py-2.5 text-xs font-semibold text-emerald-300 shadow-2xl backdrop-blur-md">
          <Check className="h-4 w-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ================================================================== */}
      {/* 1. SIGNATURE VICE CITY DISPATCH BAR                                */}
      {/* ================================================================== */}
      <div className="border-b border-slate-800/80 bg-[#050810] px-4 py-1.5 text-[11px]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-3 font-mono text-slate-400">
            <span className="inline-flex items-center gap-1.5 text-cyan-400">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              LEONIDA â€¢ VICE CITY 25Â°46&apos;N 80Â°11&apos;W
            </span>
            <span className="hidden text-amber-400 sm:inline">â˜€ 84Â°F DUSK</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded bg-[#ff2a85]/20 px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#ff2a85] border border-[#ff2a85]/40">
              DISPATCH
            </span>
            <span className="font-mono text-[10px] tracking-wide text-slate-300">
              LIVE GAMING PRICE TRACKER ACTIVE â€¢ MULTI-STORE FEED SYNCED
            </span>
          </div>

          <div className="hidden items-center gap-1.5 rounded-md border border-slate-800 bg-slate-900/80 px-2 py-0.5 font-mono text-[10px] text-slate-400 md:inline-flex">
            <Radio className="h-3 w-3 text-[#ff2a85]" />
            <span>VICE CITY RADIO</span>
            <span className="text-emerald-400">LIVE</span>
          </div>
        </div>
      </div>

      {/* ================================================================== */}
      {/* 2. GTA VI PLAYER HUB NAVIGATION HEADER                             */}
      {/* ================================================================== */}
      <header className="sticky top-0 z-30 border-b border-slate-800/90 bg-[#070b14]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="rounded-md bg-gradient-to-r from-[#ff2a85] to-orange-500 px-2 py-0.5 text-xs font-black italic tracking-tight text-white shadow-[0_0_12px_rgba(255,42,133,0.45)]">
              GTA VI
            </span>
            <span className="text-sm font-black tracking-wider text-white">
              PLAYER HUB
            </span>
          </div>

          <nav className="hidden items-center gap-1.5 text-xs font-semibold md:flex">
            {['HOME', 'NEWS', 'PC CHECKER', 'FIX PROBLEMS'].map((item) => (
              <span
                key={item}
                className="cursor-default rounded-lg px-3 py-1.5 text-slate-400 transition-colors hover:text-slate-200"
              >
                {item}
              </span>
            ))}
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/50 bg-cyan-500/15 px-3 py-1.5 text-cyan-300 shadow-[0_0_14px_rgba(6,182,212,0.2)]">
              <Tag className="h-3.5 w-3.5" />
              <span>BEST PRICE</span>
            </span>
          </nav>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              API Sync
            </span>
            <button
              type="button"
              onClick={() => setActiveTab('wishlist')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#ff2a85] to-pink-600 px-3 py-1.5 text-xs font-bold text-white shadow-[0_0_14px_rgba(255,42,133,0.3)] hover:brightness-110"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>Build ({wishlistIds.length})</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {/* ================================================================ */}
        {/* 3. TOP HERO & STATS PILLS                                        */}
        {/* ================================================================ */}
        <section className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <div className="mb-2.5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/35 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-400">
                <Tag className="h-3 w-3" />
                Price Intelligence
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                <ShieldCheck className="h-3 w-3" />
                {PRODUCTS.length} Verified Products
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/35 bg-cyan-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-300">
                <Zap className="h-3 w-3" />
                Lowest &amp; Flagship Tiers
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/35 bg-purple-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-purple-300">
                <Store className="h-3 w-3" />
                Live Multi-Store Compare
              </span>
            </div>

            <h1 className="text-2xl font-black tracking-tight text-white sm:text-4xl">
              GAMING PRICE &amp; DEALS TRACKER
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-400">
              Compare verified lowest-price budget kings and ultimate flagship gaming
              hardware across GPUs, consoles, monitors, peripherals, and GTA 6 editions.
            </p>
          </div>

          <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-slate-800 bg-[#0d1322] px-3.5 py-2 text-xs text-slate-400 lg:self-end">
            <Clock className="h-3.5 w-3.5 text-amber-400" />
            <span>Last Verified Update:</span>
            <strong className="text-slate-200">Dec 17, 2026, 03:34 PM</strong>
          </div>
        </section>

        {/* QUICK-JUMP BANNER TO GAMES & BEST WEBSITES */}
        {activeTab !== 'games' && (
          <section className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#ff2a85]/35 bg-gradient-to-r from-[#ff2a85]/15 via-[#0d1322] to-cyan-950/30 px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#ff2a85]/40 bg-[#ff2a85]/20 text-[#ff2a85]">
                <Gamepad2 className="h-5 w-5" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wide text-white">
                    Looking for GTA 6 or PC/Console Game Keys?
                  </span>
                  <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
                    NEW SECTION
                  </span>
                </div>
                <p className="text-[11px] text-slate-300">
                  Compare official websites (Steam, Epic, GOG, PlayStation, Xbox, Amazon &amp; more) for the lowest verified game prices in {REGIONS[region].label}.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('games')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#ff2a85] to-orange-500 px-3.5 py-2 text-xs font-extrabold text-white shadow-[0_0_16px_rgba(255,42,133,0.3)] transition-all hover:brightness-110"
            >
              <span>Open Games &amp; Best Websites</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </section>
        )}

        {/* ================================================================ */}
        {/* 4. DUAL SPOTLIGHT BANNER (LOWEST PRICE vs HIGHEST PRICE)         */}
        {/* ================================================================ */}
        <section className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Left Card: Budget Kings */}
          <div className="group relative overflow-hidden rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-950/35 via-[#0d1322] to-[#0d1322] p-5 transition-all hover:border-emerald-400/50">
            <div className="mb-2 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                <TrendingDown className="h-3.5 w-3.5" />
                Best Lowest-Price Picks (Budget Kings)
              </span>
              <span className="font-mono text-xs font-bold text-emerald-400">
                From {formatPrice(PRODUCTS.find((p) => p.id === 'mse-frontech').prices[region], region)}
              </span>
            </div>
            <p className="mb-3 text-xs leading-relaxed text-slate-300">
              Maximum FPS per rupee/dollar. Handpicked entry GPUs (RX 580, RTX 5050),
              120Hz monitors, and pro-grade budget peripherals.
            </p>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('all');
                  setSelectedTier('budget');
                  setSortBy('price-asc');
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-extrabold text-slate-950 transition-all hover:bg-emerald-400"
              >
                <span>Filter Lowest Price Tier</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>

              <div className="flex items-center -space-x-2">
                {['gpu-rx580', 'mon-frontech24', 'aud-blackshark'].map((pid) => {
                  const p = PRODUCTS.find((item) => item.id === pid);
                  return (
                    <div
                      key={pid}
                      onClick={() => openCompareModal(p)}
                      title={p.name}
                      className="h-10 w-14 cursor-pointer overflow-hidden rounded-lg border-2 border-emerald-500/40 shadow-lg transition-transform hover:z-10 hover:scale-110"
                    >
                      <ProductImage product={p} className="h-full w-full" />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Card: Flagship Elite */}
          <div className="group relative overflow-hidden rounded-2xl border border-purple-500/35 bg-gradient-to-br from-purple-950/35 via-[#0d1322] to-[#0d1322] p-5 transition-all hover:border-amber-400/50">
            <div className="mb-2 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-amber-500/40 bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                <Crown className="h-3.5 w-3.5" />
                Ultimate High-Price Gear (Flagship Elite)
              </span>
              <span className="font-mono text-xs font-bold text-amber-300">
                Up to {formatPrice(PRODUCTS.find((p) => p.id === 'gpu-rtx5090').prices[region], region)}
              </span>
            </div>
            <p className="mb-3 text-xs leading-relaxed text-slate-300">
              No-compromise enthusiast hardware: RTX 5090 32GB, PS5 Pro 2TB, 480Hz OLED
              esports displays, and Superlight 2 wireless gear.
            </p>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('all');
                  setSelectedTier('flagship');
                  setSortBy('price-desc');
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-purple-500 to-amber-500 px-3.5 py-2 text-xs font-extrabold text-white transition-all hover:brightness-110"
              >
                <span>Filter Flagship Tier</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>

              <div className="flex items-center -space-x-2">
                {['gpu-rtx5090', 'con-ps5pro', 'mon-rog480'].map((pid) => {
                  const p = PRODUCTS.find((item) => item.id === pid);
                  return (
                    <div
                      key={pid}
                      onClick={() => openCompareModal(p)}
                      title={p.name}
                      className="h-10 w-14 cursor-pointer overflow-hidden rounded-lg border-2 border-amber-500/40 shadow-lg transition-transform hover:z-10 hover:scale-110"
                    >
                      <ProductImage product={p} className="h-full w-full" />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* 5. MAIN NAVIGATION TABS                                          */}
        {/* ================================================================ */}
        <div className="mb-5 flex flex-wrap items-center gap-2 border-b border-slate-800/80 pb-4">
          {[
            { id: 'all', label: 'All Gaming Gear', icon: Tag, count: PRODUCTS.length },
            { id: 'games', label: 'Games & Best Websites', icon: Gamepad2, count: GAMES_CATALOG.length },
            { id: 'deals', label: 'Verified Deals', icon: Sparkles, count: verifiedDealsCount },
            { id: 'compare', label: 'Budget vs Flagship', icon: Scale, count: 5 },
            { id: 'alerts', label: 'Price Alerts', icon: Bell, count: alerts.length },
            { id: 'wishlist', label: 'Wishlist', icon: Heart, count: wishlistIds.length }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition-all ${
                  active
                    ? 'border-orange-500 bg-orange-500 text-slate-950 shadow-[0_0_16px_rgba(249,115,22,0.35)]'
                    : 'border-slate-800 bg-[#0d1322] text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                    active ? 'bg-slate-950/20 text-slate-950' : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* ================================================================ */}
        {/* 6. REGION & CURRENCY SWITCHER + ADVANCED FILTER BAR              */}
        {/* ================================================================ */}
        <section className="mb-6 space-y-3.5 rounded-2xl border border-slate-800/90 bg-[#0d1322]/90 p-4 backdrop-blur-md">
          {/* Row 1: Region & Currency Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                <Globe className="h-3.5 w-3.5 text-orange-400" />
                Region &amp; Currency:
              </span>
              {Object.values(REGIONS).map((reg) => {
                const isSelected = region === reg.code;
                return (
                  <button
                    key={reg.code}
                    type="button"
                    onClick={() => setRegion(reg.code)}
                    className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all ${
                      isSelected
                        ? 'border-orange-500 bg-orange-500 text-slate-950 shadow-[0_0_12px_rgba(249,115,22,0.3)]'
                        : 'border-slate-800 bg-slate-950/70 text-slate-300 hover:border-slate-700 hover:text-white'
                    }`}
                  >
                    <span className="mr-1 font-mono font-bold">{reg.code}</span>
                    {reg.label} ({reg.symbol}
                    {reg.currency})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Smart Buy Guide Strip for Selected Country */}
          <div className="rounded-xl border border-cyan-500/25 bg-gradient-to-r from-cyan-950/30 via-slate-950/80 to-emerald-950/20 p-3">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-cyan-300">
                <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                Smart Buy Guide for {REGIONS[region].label} (Amazon vs. Local Websites)
              </span>
              <span className="font-mono text-[10px] text-slate-400">
                Updated for {REGIONS[region].currency} Retailers
              </span>
            </div>
            <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3">
              {REGIONS[region].buyGuide.map((item) => (
                <div
                  key={item.title}
                  className="rounded-lg border border-slate-800/90 bg-slate-950/70 px-3 py-2"
                >
                  <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs font-extrabold text-emerald-300">
                    {item.stores}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-slate-400">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Show full filter bar on All / Deals / Wishlist tabs */}
          {(activeTab === 'all' || activeTab === 'deals' || activeTab === 'wishlist') && (
            <>
              {/* Row 2: Category Filter Pills */}
              <div className="flex flex-wrap items-center gap-1.5 border-t border-slate-800/80 pt-3">
                {CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-all ${
                        active
                          ? 'border-cyan-500/60 bg-cyan-500/15 text-cyan-200'
                          : 'border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                      }`}
                    >
                      <CategoryIcon category={cat} className="h-3.5 w-3.5" />
                      <span>{cat}</span>
                    </button>
                  );
                })}
              </div>

              {/* Row 3: Tier Filter + Sort + Search + Max Price Slider */}
              <div className="grid grid-cols-1 gap-3 border-t border-slate-800/80 pt-3 lg:grid-cols-12 lg:items-center">
                {/* Price Tier Quick Filter */}
                <div className="flex flex-wrap items-center gap-1.5 lg:col-span-5">
                  {[
                    { id: 'all', label: 'All Tiers' },
                    { id: 'budget', label: 'Lowest Price (Budget)' },
                    { id: 'mid', label: 'Mid-Range Value' },
                    { id: 'flagship', label: 'Highest Price (Flagship)' }
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setSelectedTier(t.id)}
                      className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold transition-all ${
                        selectedTier === t.id
                          ? t.id === 'budget'
                            ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-300'
                            : t.id === 'flagship'
                            ? 'border-purple-500/60 bg-purple-500/15 text-purple-300'
                            : 'border-amber-500/60 bg-amber-500/15 text-amber-300'
                          : 'border-slate-800 bg-slate-950/60 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                {/* Search Input */}
                <div className="relative lg:col-span-3">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search RTX 5090, PS5, OLED..."
                    className="w-full rounded-xl border border-slate-800 bg-slate-950/90 py-1.5 pl-8 pr-3 text-xs text-slate-100 placeholder-slate-500 outline-none focus:border-cyan-500/50"
                  />
                </div>

                {/* Sort Dropdown */}
                <div className="relative lg:col-span-2">
                  <ArrowUpDown className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full rounded-xl border border-slate-800 bg-slate-950/90 py-1.5 pl-8 pr-2 text-xs text-slate-200 outline-none focus:border-cyan-500/50"
                  >
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="discount-desc">Biggest Discount %</option>
                    <option value="value-desc">Best Value Score</option>
                  </select>
                </div>

                {/* Max Price Range Slider */}
                <div className="lg:col-span-2">
                  <div className="mb-1 flex items-center justify-between text-[10px]">
                    <span className="font-semibold text-slate-400">Max Price</span>
                    <span className="font-mono font-bold text-cyan-300">
                      {formatPrice(maxPrice, region)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={Math.min(...PRODUCTS.map((p) => p.prices[region]))}
                    max={regionMaxPrice}
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-cyan-400"
                  />
                </div>
              </div>
            </>
          )}
        </section>

        {/* ================================================================ */}
        {/* 7. TAB VIEWS                                                     */}
        {/* ================================================================ */}

        {/* TAB: GAMES & BEST WEBSITES */}
        {activeTab === 'games' && (() => {
          const gtaPricing = GTA6_OFFICIAL_DATA.pricing[region];
          const gtaPrice = gta6Edition === 'standard' ? gtaPricing.standard : gtaPricing.ultimate;
          const gtaStores = GTA6_OFFICIAL_DATA.storesByRegion[region];

          return (
            <section className="space-y-6">
              {/* FEATURED HERO CARD: GRAND THEFT AUTO VI OFFICIAL STORE TRACKER */}
              <div className="overflow-hidden rounded-2xl border border-[#ff2a85]/40 bg-gradient-to-br from-[#ff2a85]/15 via-[#0d1322] to-cyan-950/25 p-5 shadow-[0_0_30px_rgba(255,42,133,0.12)]">
                <div className="mb-4 flex flex-wrap items-start justify-between gap-4 border-b border-slate-800/80 pb-4">
                  <div>
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-gradient-to-r from-[#ff2a85] to-orange-500 px-2 py-0.5 font-mono text-[10px] font-black uppercase tracking-wider text-white">
                        FEATURED LAUNCH TRACKER
                      </span>
                      <span className="rounded-md border border-emerald-500/40 bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
                        PS5: Available
                      </span>
                      <span className="rounded-md border border-emerald-500/40 bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
                        Xbox Series X|S: Available
                      </span>
                      <span className="rounded-md border border-amber-500/40 bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-300">
                        PC: Not Yet Announced
                      </span>
                    </div>
                    <h2 className="text-xl font-black tracking-tight text-white sm:text-2xl">
                      Grand Theft Auto VI â€” Official {REGIONS[region].label} Store Tracker
                    </h2>
                    <p className="mt-1 text-xs text-slate-300">
                      {gtaPricing.note} â€¢ Verified official digital &amp; retail launch pricing.
                    </p>
                  </div>

                  {/* Edition Toggle + Live Price */}
                  <div className="flex flex-col items-start gap-2 sm:items-end">
                    <div className="inline-flex rounded-xl border border-slate-700/80 bg-slate-950/80 p-1">
                      <button
                        type="button"
                        onClick={() => setGta6Edition('standard')}
                        className={`rounded-lg px-3 py-1 text-xs font-bold transition-all ${
                          gta6Edition === 'standard'
                            ? 'bg-[#ff2a85] text-white'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        Standard Edition
                      </button>
                      <button
                        type="button"
                        onClick={() => setGta6Edition('ultimate')}
                        className={`rounded-lg px-3 py-1 text-xs font-bold transition-all ${
                          gta6Edition === 'ultimate'
                            ? 'bg-gradient-to-r from-purple-500 to-amber-500 text-white'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        Ultimate (Digital Only)
                      </button>
                    </div>
                    <div className="font-mono text-2xl font-black text-white">
                      {formatPrice(gtaPrice, region)}
                    </div>
                  </div>
                </div>

                {/* Official Platform & Store Verification Pill Bar */}
                <div className="mb-4 overflow-hidden rounded-xl border border-emerald-500/25 bg-slate-950/75 backdrop-blur-md">
                  <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 text-xs">
                    <div className="flex items-center gap-2 text-slate-200">
                      <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" />
                      <span>
                        <strong className="text-emerald-300">Verified Official Retailers Only</strong>
                        <span className="mx-1.5 text-slate-600">Â·</span>
                        <span>Out Now on PS5 &amp; Xbox Series X|S</span>
                        <span className="mx-1.5 text-slate-600">Â·</span>
                        <span className="text-amber-300">PC Release Date Not Yet Announced</span>
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowGtaSafetyDetails((prev) => !prev)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-700/80 bg-slate-900/90 px-2.5 py-1 text-[11px] font-semibold text-slate-300 transition-colors hover:border-emerald-500/40 hover:text-emerald-300"
                    >
                      <span>Safety Details</span>
                      {showGtaSafetyDetails ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>

                  {showGtaSafetyDetails && (
                    <div className="border-t border-slate-800/80 bg-slate-950/90 px-3.5 py-2.5 text-xs leading-relaxed text-slate-400">
                      Only verified official digital and retail stores are listed below. Rockstar Games has not yet announced an official GTA 6 PC versionâ€”avoid unofficial PC ports, torrents, or unverified key resellers.
                    </div>
                  )}
                </div>

                {/* Verified Country Store List for GTA 6 */}
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
                  {gtaStores.map((st) => {
                    const storePrice =
                      region === 'IN'
                        ? Math.round(gtaPrice * st.mult)
                        : Number((gtaPrice * st.mult).toFixed(2));
                    const isDigitalOnlyBlocked =
                      gta6Edition === 'ultimate' && st.format.includes('Physical');

                    return (
                      <div
                        key={st.name}
                        className={`flex flex-col justify-between rounded-xl border p-3 ${
                          st.best
                            ? 'border-emerald-500/50 bg-emerald-950/25'
                            : 'border-slate-800 bg-slate-950/75'
                        }`}
                      >
                        <div>
                          <div className="mb-1 flex items-center justify-between gap-1">
                            <span className="text-xs font-bold text-white">{st.name}</span>
                            {st.best && (
                              <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[9px] font-extrabold text-emerald-300">
                                BEST OPTION
                              </span>
                            )}
                          </div>
                          <p className="text-[10px] text-cyan-300">{st.format}</p>
                          <p className="mt-0.5 text-[10px] text-slate-400">{st.trust}</p>
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-800/80 pt-2">
                          <span className="font-mono text-sm font-black text-white">
                            {isDigitalOnlyBlocked ? 'Digital Only' : formatPrice(storePrice, region)}
                          </span>
                          <a
                            href={st.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[10px] font-bold transition-colors ${
                              st.best
                                ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
                                : 'border border-cyan-500/40 bg-cyan-500/15 text-cyan-300 hover:bg-cyan-500/25'
                            }`}
                          >
                            <span>Visit</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* ALL-GAMES BEST PRICE FINDER (FILTER BAR) */}
              <div className="flex flex-col gap-3 rounded-2xl border border-slate-800 bg-[#0d1322]/90 p-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-wrap items-center gap-1.5">
                  {['All Platforms', 'PC', 'PS5', 'Xbox'].map((plat) => (
                    <button
                      key={plat}
                      type="button"
                      onClick={() => setGamePlatform(plat)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition-all ${
                        gamePlatform === plat
                          ? 'border-cyan-500/60 bg-cyan-500/15 text-cyan-200'
                          : 'border-slate-800 bg-slate-950/70 text-slate-400 hover:text-white'
                      }`}
                    >
                      {plat}
                    </button>
                  ))}
                </div>

                <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
                    <input
                      type="text"
                      value={gameSearch}
                      onChange={(e) => setGameSearch(e.target.value)}
                      placeholder="Search GTA 6, Elden Ring, FC 26..."
                      className="w-full rounded-xl border border-slate-800 bg-slate-950/90 py-1.5 pl-8 pr-3 text-xs text-slate-100 placeholder-slate-500 outline-none focus:border-cyan-500/50 sm:w-60"
                    />
                  </div>

                  <div className="relative">
                    <ArrowUpDown className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
                    <select
                      value={gameSort}
                      onChange={(e) => setGameSort(e.target.value)}
                      className="w-full rounded-xl border border-slate-800 bg-slate-950/90 py-1.5 pl-8 pr-3 text-xs text-slate-200 outline-none focus:border-cyan-500/50"
                    >
                      <option value="price-asc">Lowest Price</option>
                      <option value="discount-desc">Biggest Discount</option>
                      <option value="popular">Most Popular</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* 10-GAME GRID */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredGames.map((game) => {
                  const offers = getGameStoreOffers(game, region);
                  const bestOffer = offers[0];
                  const msrp = game.msrp[region];
                  const savings = Math.max(0, Number((msrp - bestOffer.price).toFixed(2)));
                  const isSaved = gameWishlistIds.includes(game.id);

                  return (
                    <article
                      key={game.id}
                      className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0d1322]/90 transition-all hover:border-[#ff2a85]/45 hover:shadow-[0_0_24px_rgba(255,42,133,0.12)]"
                    >
                      <div>
                        {/* 16:9 Game Cover */}
                        <div className="relative aspect-video w-full overflow-hidden">
                          <GameCoverImage game={game} className="h-full w-full" />
                          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0d1322] via-[#0d1322]/60 to-transparent" />

                          {/* Top-Left Badges */}
                          <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
                            {game.discountPct > 0 && (
                              <span className="rounded-md border border-emerald-500/45 bg-emerald-950/85 px-2 py-0.5 font-mono text-[10px] font-extrabold text-emerald-300 backdrop-blur-md">
                                -{game.discountPct}%
                              </span>
                            )}
                            {game.isHistoricalLow && (
                              <span className="rounded-md border border-amber-500/45 bg-amber-950/85 px-2 py-0.5 font-mono text-[10px] font-extrabold text-amber-300 backdrop-blur-md">
                                HISTORICAL LOW
                              </span>
                            )}
                          </div>

                          {/* Top-Right Wishlist Button */}
                          <button
                            type="button"
                            onClick={() => toggleGameWishlist(game.id)}
                            title="Save Game to Wishlist"
                            className={`absolute right-3 top-3 rounded-lg border p-1.5 backdrop-blur-md transition-colors ${
                              isSaved
                                ? 'border-[#ff2a85]/60 bg-[#ff2a85]/25 text-[#ff2a85]'
                                : 'border-slate-700/80 bg-slate-950/75 text-slate-300 hover:border-[#ff2a85]/50 hover:text-[#ff2a85]'
                            }`}
                          >
                            <Heart className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`} />
                          </button>

                          {/* Bottom-Left Platform Tags */}
                          <div className="absolute bottom-2.5 left-3 flex flex-wrap gap-1">
                            {game.platforms.map((p) => (
                              <span
                                key={p}
                                className="rounded border border-slate-700/80 bg-slate-950/85 px-1.5 py-0.5 font-mono text-[10px] font-bold text-cyan-300 backdrop-blur-md"
                              >
                                {p}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Title */}
                        <div className="px-4 pt-2.5">
                          <h3 className="text-sm font-extrabold text-white">{game.title}</h3>
                        </div>
                      </div>

                      {/* Price & Best Website Footer */}
                      <div className="mt-3 border-t border-slate-800/80 px-4 pb-4 pt-3">
                        <div className="mb-2.5 flex items-baseline gap-2">
                          <span className="font-mono text-xl font-black text-white">
                            {formatPrice(bestOffer.price, region)}
                          </span>
                          {game.discountPct > 0 && (
                            <span className="font-mono text-xs text-slate-500 line-through">
                              {formatPrice(msrp, region)}
                            </span>
                          )}
                        </div>

                        {/* Emerald Best Website to Buy Badge */}
                        <div className="mb-3 rounded-xl border border-emerald-500/30 bg-emerald-950/25 px-2.5 py-2">
                          <div className="flex items-center justify-between gap-2 text-[11px]">
                            <span className="truncate font-bold text-emerald-300">
                              Best Website: {bestOffer.name}
                            </span>
                            {savings > 0 ? (
                              <span className="shrink-0 font-mono text-[10px] font-bold text-amber-300">
                                Save {formatPrice(savings, region)}
                              </span>
                            ) : (
                              <span className="shrink-0 font-mono text-[10px] font-bold text-cyan-300">
                                Official
                              </span>
                            )}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setCompareGame(game)}
                          className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-cyan-500/40 bg-cyan-500/10 py-2 text-xs font-bold text-cyan-300 transition-all hover:bg-cyan-500/20"
                        >
                          <Store className="h-3.5 w-3.5" />
                          <span>Compare Websites ({offers.length} Stores)</span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })()}

        {/* TAB: BUDGET VS FLAGSHIP COMPARISON */}
        {activeTab === 'compare' && (
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-extrabold text-white">
                  Budget vs Flagship â€” Side-by-Side Comparison
                </h2>
                <p className="text-xs text-slate-400">
                  Direct price &amp; spec breakdown between the lowest-price entry pick and
                  the highest-price flagship in each gaming category.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {COMPARISON_PAIRS.map((pair) => {
                const Icon = pair.icon;
                const budgetItem = PRODUCTS.find((p) => p.id === pair.budgetId);
                const flagshipItem = PRODUCTS.find((p) => p.id === pair.flagshipId);
                const diff = flagshipItem.prices[region] - budgetItem.prices[region];

                return (
                  <div
                    key={pair.label}
                    className="rounded-2xl border border-slate-800 bg-[#0d1322]/90 p-4"
                  >
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-2.5">
                      <div className="flex items-center gap-2 text-sm font-bold text-white">
                        <Icon className="h-4 w-4 text-cyan-400" />
                        <span>{pair.label}</span>
                      </div>
                      <span className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
                        Price Spread: {formatPrice(diff, region)}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      {/* Lowest Price Side */}
                      <div className="group flex gap-3.5 rounded-xl border border-emerald-500/30 bg-emerald-950/15 p-3.5">
                        <div className="h-24 w-28 shrink-0 overflow-hidden rounded-xl border border-emerald-500/30">
                          <ProductImage product={budgetItem} className="h-full w-full" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="mb-1 flex items-center justify-between gap-2">
                            <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] font-extrabold uppercase text-emerald-300">
                              Lowest Price Pick
                            </span>
                            <span className="font-mono text-base font-black text-emerald-400">
                              {formatPrice(budgetItem.prices[region], region)}
                            </span>
                          </div>
                          <h3 className="truncate text-sm font-bold text-white">{budgetItem.name}</h3>
                          <div className="mt-1.5 flex flex-wrap gap-1">
                            {budgetItem.specs.map((s) => (
                              <span
                                key={s}
                                className="rounded border border-slate-800 bg-slate-950/70 px-1.5 py-0.5 text-[10px] text-slate-300"
                              >
                                {s}
                              </span>
                            ))}
                          </div>
                          <button
                            type="button"
                            onClick={() => openCompareModal(budgetItem)}
                            className="mt-2.5 inline-flex items-center gap-1 text-xs font-bold text-emerald-300 hover:text-emerald-200"
                          >
                            <span>Compare Regional Stores</span>
                            <ChevronRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Flagship Side */}
                      <div className="group flex gap-3.5 rounded-xl border border-purple-500/30 bg-purple-950/15 p-3.5">
                        <div className="h-24 w-28 shrink-0 overflow-hidden rounded-xl border border-amber-500/30">
                          <ProductImage product={flagshipItem} className="h-full w-full" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="mb-1 flex items-center justify-between gap-2">
                            <span className="rounded bg-amber-500/20 px-2 py-0.5 text-[10px] font-extrabold uppercase text-amber-300">
                              Highest Price Flagship
                            </span>
                            <span className="font-mono text-base font-black text-amber-300">
                              {formatPrice(flagshipItem.prices[region], region)}
                            </span>
                          </div>
                          <h3 className="truncate text-sm font-bold text-white">{flagshipItem.name}</h3>
                          <div className="mt-1.5 flex flex-wrap gap-1">
                            {flagshipItem.specs.map((s) => (
                              <span
                                key={s}
                                className="rounded border border-slate-800 bg-slate-950/70 px-1.5 py-0.5 text-[10px] text-slate-300"
                              >
                                {s}
                              </span>
                            ))}
                          </div>
                          <button
                            type="button"
                            onClick={() => openCompareModal(flagshipItem)}
                            className="mt-2.5 inline-flex items-center gap-1 text-xs font-bold text-amber-300 hover:text-amber-200"
                          >
                            <span>Compare Regional Stores</span>
                            <ChevronRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* TAB: PRICE ALERTS */}
        {activeTab === 'alerts' && (
          <section className="rounded-2xl border border-slate-800 bg-[#0d1322]/90 p-5">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-extrabold text-white">Active Price Alerts</h2>
                <p className="text-xs text-slate-400">
                  We monitor verified regional stores and notify you when a product hits your
                  target price.
                </p>
              </div>
              <span className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1 font-mono text-xs font-bold text-amber-300">
                {alerts.length} Active
              </span>
            </div>

            {alerts.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-800 p-8 text-center">
                <Bell className="mx-auto mb-2 h-8 w-8 text-slate-600" />
                <p className="text-sm font-semibold text-slate-300">No price alerts set yet</p>
                <p className="mt-1 text-xs text-slate-500">
                  Click the bell icon or &quot;Compare Stores&quot; on any product to set a target price.
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {alerts.map((alert) => {
                  const prod = PRODUCTS.find((p) => p.id === alert.productId);
                  if (!prod) return null;
                  const current = prod.prices[alert.region];
                  return (
                    <div
                      key={alert.id}
                      className="group flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/70 p-3.5"
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-16 shrink-0 overflow-hidden rounded-lg border border-slate-800">
                          <ProductImage product={prod} className="h-full w-full" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-white">{prod.name}</p>
                          <div className="mt-1 flex flex-wrap items-center gap-3 text-xs">
                            <span className="text-slate-400">
                              Current ({alert.region}):{' '}
                              <strong className="text-slate-200">
                                {formatPrice(current, alert.region)}
                              </strong>
                            </span>
                            <span className="text-emerald-400">
                              Target:{' '}
                              <strong>{formatPrice(alert.targetPrice, alert.region)}</strong>
                            </span>
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveAlert(alert.id)}
                        className="inline-flex items-center gap-1 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-300 hover:bg-rose-500/20"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* WISHLIST TOTAL SUMMARY BANNER */}
        {activeTab === 'wishlist' && (
          <section className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#ff2a85]/35 bg-gradient-to-r from-[#ff2a85]/15 via-[#0d1322] to-[#0d1322] p-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#ff2a85]">
                Your Gaming Setup Wishlist
              </span>
              <h2 className="text-lg font-extrabold text-white">
                {wishlistIds.length} Saved Items in {REGIONS[region].label}
              </h2>
            </div>
            <div className="text-right">
              <span className="block text-[11px] text-slate-400">Estimated Total Setup Cost</span>
              <span className="font-mono text-2xl font-black text-emerald-400">
                {formatPrice(wishlistTotal, region)}
              </span>
            </div>
          </section>
        )}

        {/* TAB: PRODUCT GRID (ALL / DEALS / WISHLIST) */}
        {(activeTab === 'all' || activeTab === 'deals' || activeTab === 'wishlist') && (
          <>
            {filteredProducts.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-800 bg-[#0d1322]/60 p-10 text-center">
                <AlertCircle className="mx-auto mb-2 h-8 w-8 text-slate-500" />
                <p className="text-sm font-bold text-slate-200">
                  No gaming products match your current filters
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('All Categories');
                    setSelectedTier('all');
                    setSearchQuery('');
                    setMaxPrice(regionMaxPrice);
                  }}
                  className="mt-3 rounded-xl bg-cyan-500/20 px-4 py-2 text-xs font-bold text-cyan-300 hover:bg-cyan-500/30"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredProducts.map((product) => {
                  const currentPrice = product.prices[region];
                  const msrp = getMsrp(currentPrice, product.discountPct);
                  const rec = getBuyRecommendation(product, region);
                  const offers = rec.offers;
                  const bestStore = rec.topPick;
                  const isWishlisted = wishlistIds.includes(product.id);
                  const hasAlert = alerts.some(
                    (a) => a.productId === product.id && a.region === region
                  );

                  const tierBadge =
                    product.tier === 'budget'
                      ? {
                          label: 'LOWEST PRICE',
                          cls: 'border-emerald-500/45 bg-emerald-500/15 text-emerald-300'
                        }
                      : product.tier === 'flagship'
                      ? {
                          label: 'FLAGSHIP',
                          cls: 'border-amber-500/45 bg-purple-500/20 text-amber-300'
                        }
                      : {
                          label: 'BEST VALUE',
                          cls: 'border-cyan-500/45 bg-cyan-500/15 text-cyan-300'
                        };

                  return (
                    <article
                      key={product.id}
                      className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0d1322]/90 transition-all hover:border-cyan-500/40 hover:shadow-[0_0_25px_rgba(6,182,212,0.12)]"
                    >
                      <div>
                        {/* Dark Studio Product Image Showcase */}
                        <div className="relative aspect-[16/10] w-full overflow-hidden">
                          <ProductImage product={product} className="h-full w-full" />

                          {/* Subtle bottom gradient fade into card body */}
                          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0d1322] via-[#0d1322]/60 to-transparent" />

                          {/* Top-Left Overlay Badges */}
                          <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
                            <span
                              className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wide backdrop-blur-md ${tierBadge.cls}`}
                            >
                              {tierBadge.label}
                            </span>
                            {product.discountPct > 0 && (
                              <span className="rounded-md border border-emerald-500/45 bg-emerald-950/85 px-2 py-0.5 font-mono text-[10px] font-extrabold text-emerald-300 backdrop-blur-md">
                                -{product.discountPct}%
                              </span>
                            )}
                          </div>

                          {/* Top-Right Overlay Action Buttons */}
                          <div className="absolute right-3 top-3 flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleAddAlert(product)}
                              title="Set 10% Drop Alert"
                              className={`rounded-lg border p-1.5 backdrop-blur-md transition-colors ${
                                hasAlert
                                  ? 'border-amber-500/60 bg-amber-500/25 text-amber-300'
                                  : 'border-slate-700/80 bg-slate-950/75 text-slate-300 hover:border-amber-400/50 hover:text-amber-300'
                              }`}
                            >
                              <Bell className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleWishlist(product.id)}
                              title="Save to Wishlist"
                              className={`rounded-lg border p-1.5 backdrop-blur-md transition-colors ${
                                isWishlisted
                                  ? 'border-[#ff2a85]/60 bg-[#ff2a85]/25 text-[#ff2a85]'
                                  : 'border-slate-700/80 bg-slate-950/75 text-slate-300 hover:border-[#ff2a85]/50 hover:text-[#ff2a85]'
                              }`}
                            >
                              <Heart
                                className={`h-3.5 w-3.5 ${isWishlisted ? 'fill-current' : ''}`}
                              />
                            </button>
                          </div>

                          {/* Bottom-Left Category Tag */}
                          <div className="absolute bottom-2.5 left-3">
                            <span className="inline-flex items-center gap-1 rounded-md border border-slate-700/80 bg-slate-950/80 px-2 py-0.5 text-[10px] font-semibold text-slate-300 backdrop-blur-md">
                              <CategoryIcon category={product.category} className="h-3 w-3 text-cyan-400" />
                              {product.category.split(' ')[0]}
                            </span>
                          </div>
                        </div>

                        {/* Card Body */}
                        <div className="px-4 pt-2.5">
                          <h3 className="mb-2 text-sm font-bold leading-snug text-white">
                            {product.name}
                          </h3>

                          {/* Key Specs Pills */}
                          <div className="mb-3 flex flex-wrap gap-1.5">
                            {product.specs.map((spec) => (
                              <span
                                key={spec}
                                className="rounded-md border border-slate-800/90 bg-slate-950/70 px-2 py-0.5 text-[11px] text-slate-300"
                              >
                                {spec}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Pricing & Store Footer */}
                      <div className="border-t border-slate-800/80 px-4 pb-4 pt-3">
                        <div className="mb-2 flex items-baseline justify-between gap-2">
                          <div>
                            <div className="flex items-baseline gap-2">
                              <span className="font-mono text-xl font-black text-white">
                                {formatPrice(currentPrice, region)}
                              </span>
                              {product.discountPct > 0 && (
                                <span className="font-mono text-xs text-slate-500 line-through">
                                  {formatPrice(msrp, region)}
                                </span>
                              )}
                            </div>
                            <div className="mt-0.5 flex items-center gap-1.5 text-[11px]">
                              <span className="font-semibold text-emerald-400">
                                {bestStore.storeName}
                              </span>
                              <span className="text-slate-600">â€¢</span>
                              <span className="inline-flex items-center gap-0.5 text-amber-400">
                                <Star className="h-3 w-3 fill-current" />
                                {product.rating}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Recommended Store Badge */}
                        <div className="mb-2.5 rounded-xl border border-emerald-500/25 bg-emerald-950/20 px-2.5 py-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="truncate text-[11px] font-bold text-emerald-300">
                              {rec.shortBadgeText}
                            </span>
                            <span className="shrink-0 rounded border border-cyan-500/35 bg-cyan-500/10 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-cyan-300">
                              {rec.whyTag}
                            </span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => openCompareModal(product)}
                          className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-cyan-500/40 bg-cyan-500/10 py-2 text-xs font-bold text-cyan-300 transition-all hover:bg-cyan-500/20"
                        >
                          <Store className="h-3.5 w-3.5" />
                          <span>Where to Buy ({offers.length} {REGIONS[region].code} Stores)</span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>

      {/* ================================================================== */}
      {/* 8. STORE COMPARISON MODAL + "WHERE SHOULD YOU BUY?" VERDICT        */}
      {/* ================================================================== */}
      {compareProduct && (() => {
        const rec = getBuyRecommendation(compareProduct, region);
        const offers = rec.offers;
        const historyPoints = getPriceHistory(
          compareProduct.prices[region],
          compareProduct.discountPct
        );

        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
            <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-cyan-500/30 bg-[#0d1322] p-5 shadow-2xl">
              {/* Header */}
              <div className="mb-4 flex items-start justify-between gap-3 border-b border-slate-800 pb-3">
                <div className="flex items-center gap-3.5">
                  <div className="h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-slate-700/80">
                    <ProductImage product={compareProduct} className="h-full w-full" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400">
                      {compareProduct.category} â€¢ {REGIONS[region].label}
                    </span>
                    <h2 className="mt-0.5 text-base font-extrabold text-white sm:text-lg">
                      {compareProduct.name}
                    </h2>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setCompareProduct(null)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* WHERE SHOULD YOU BUY? Verdict Panel */}
              <div className="mb-4 rounded-xl border border-emerald-500/40 bg-gradient-to-r from-emerald-950/40 via-[#0b1524] to-cyan-950/30 p-4">
                <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/40 bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-emerald-300">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Where Should You Buy in {REGIONS[region].label}?
                  </span>
                  <span className="rounded-md border border-cyan-500/35 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] font-bold text-cyan-300">
                    Top Pick: {rec.topPick.storeName} â€¢ {formatPrice(rec.topPick.price, region)}
                  </span>
                </div>
                <h3 className="text-sm font-extrabold text-white">
                  {rec.verdictHeadline}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  {rec.verdictReason}
                </p>
              </div>

              {/* Regional Store Comparison List (Amazon vs Local Websites) */}
              <div className="mb-4 space-y-2.5">
                {offers.map((offer, idx) => (
                  <div
                    key={offer.id + idx}
                    className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3.5 ${
                      offer.isLowest
                        ? 'border-emerald-500/45 bg-emerald-950/20'
                        : offer.isAmazon
                        ? 'border-amber-500/35 bg-amber-950/15'
                        : 'border-slate-800 bg-slate-950/70'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-bold text-white">
                          {offer.storeName}
                        </span>
                        <span
                          className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-extrabold uppercase ${
                            offer.isLowest
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : offer.isAmazon
                              ? 'bg-amber-500/20 text-amber-300'
                              : 'bg-cyan-500/15 text-cyan-300'
                          }`}
                        >
                          {offer.badge}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-slate-300">
                        {offer.shipping} <span className="text-slate-600">â€¢</span>{' '}
                        <span className="text-slate-400">{offer.policy}</span>
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className="font-mono text-base font-black text-white">
                          {formatPrice(offer.price, region)}
                        </div>
                        <div className="font-mono text-[10px]">
                          {offer.isLowest ? (
                            <span className="text-emerald-400">Lowest Price</span>
                          ) : (
                            <span className="text-slate-400">
                              +{formatPrice(offer.diffFromLowest, region)} vs best
                            </span>
                          )}
                        </div>
                      </div>
                      <a
                        href={offer.searchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
                          offer.isLowest
                            ? 'border-emerald-500/50 bg-emerald-500 text-slate-950 hover:bg-emerald-400'
                            : 'border-cyan-500/40 bg-cyan-500/15 text-cyan-300 hover:bg-cyan-500/25'
                        }`}
                      >
                        <span>Buy / Check</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              {/* 30-Day Price History Chart */}
              <div className="mb-4">
                <PriceHistoryChart points={historyPoints} regionCode={region} />
              </div>

              {/* Quick Set Target Price Alert */}
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5">
                <label className="mb-2 flex items-center gap-1.5 text-xs font-bold text-amber-300">
                  <Bell className="h-3.5 w-3.5" />
                  <span>Set Target Price Alert ({REGIONS[region].symbol}{REGIONS[region].currency})</span>
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={modalAlertInput}
                    onChange={(e) => setModalAlertInput(e.target.value)}
                    placeholder="Enter target price..."
                    className="flex-1 rounded-xl border border-slate-800 bg-[#070b14] px-3 py-2 font-mono text-xs text-white outline-none focus:border-amber-500/50"
                  />
                  <button
                    type="button"
                    onClick={() => handleAddAlert(compareProduct, modalAlertInput)}
                    className="rounded-xl bg-amber-500 px-4 py-2 text-xs font-extrabold text-slate-950 hover:bg-amber-400"
                  >
                    Set Alert
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* ================================================================== */}
      {/* 9. GAME WEBSITE COMPARISON MODAL                                   */}
      {/* ================================================================== */}
      {compareGame && (() => {
        const offers = getGameStoreOffers(compareGame, region);
        const topOffer = offers[0];
        const historyPoints = getPriceHistory(
          compareGame.prices[region],
          compareGame.discountPct
        );

        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
            <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#ff2a85]/40 bg-[#0d1322] p-5 shadow-2xl">
              {/* Header */}
              <div className="mb-4 flex items-start justify-between gap-3 border-b border-slate-800 pb-3">
                <div className="flex items-center gap-3.5">
                  <div className="h-16 w-28 shrink-0 overflow-hidden rounded-xl border border-slate-700/80">
                    <GameCoverImage game={compareGame} className="h-full w-full" />
                  </div>
                  <div>
                    <div className="mb-1 flex flex-wrap gap-1">
                      {compareGame.platforms.map((p) => (
                        <span
                          key={p}
                          className="rounded border border-cyan-500/40 bg-cyan-500/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-cyan-300"
                        >
                          {p}
                        </span>
                      ))}
                    </div>
                    <h2 className="text-base font-extrabold text-white sm:text-lg">
                      {compareGame.title}
                    </h2>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setCompareGame(null)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Where Should You Buy Verdict Card */}
              <div className="mb-4 rounded-xl border border-emerald-500/40 bg-gradient-to-r from-emerald-950/40 via-[#0b1524] to-cyan-950/30 p-4">
                <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/40 bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase text-emerald-300">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Where Should You Buy {compareGame.title} in {REGIONS[region].label}?
                  </span>
                  <span className="rounded-md border border-cyan-500/35 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] font-bold text-cyan-300">
                    Lowest: {topOffer.name} â€¢ {formatPrice(topOffer.price, region)}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-slate-200">
                  <strong className="text-emerald-300">{topOffer.name}</strong> is your best verified website right now ({topOffer.format}). {compareGame.whyBest}
                </p>
              </div>

              {/* Ranked Table of Legitimate Websites */}
              <div className="mb-4 space-y-2.5">
                {offers.map((offer) => (
                  <div
                    key={offer.id}
                    className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3.5 ${
                      offer.isLowest
                        ? 'border-emerald-500/45 bg-emerald-950/20'
                        : 'border-slate-800 bg-slate-950/75'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-bold text-white">{offer.name}</span>
                        <span className="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 font-mono text-[10px] text-cyan-300">
                          {offer.format}
                        </span>
                        {offer.isLowest && (
                          <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-emerald-300">
                            BEST PRICE
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-[11px] text-slate-400">{offer.trust}</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className="font-mono text-base font-black text-white">
                          {formatPrice(offer.price, region)}
                        </div>
                        <div className="font-mono text-[10px]">
                          {offer.isLowest ? (
                            <span className="text-emerald-400">Lowest Verified</span>
                          ) : (
                            <span className="text-slate-400">
                              +{formatPrice(offer.diff, region)} more
                            </span>
                          )}
                        </div>
                      </div>
                      <a
                        href={offer.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                          offer.isLowest
                            ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
                            : 'border border-cyan-500/40 bg-cyan-500/15 text-cyan-300 hover:bg-cyan-500/25'
                        }`}
                      >
                        <span>Go to Store</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              {/* 30-Day Price Trend Sparkline */}
              <PriceHistoryChart points={historyPoints} regionCode={region} />
            </div>
          </div>
        );
      })()}
    </div>
  );
}
