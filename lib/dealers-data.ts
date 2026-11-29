export type VentureType = 'all' | 'global-automotive' | 'motocorp' | 'commercial-mobility'

export type FacilityType =
  | '3S Facility (Sales, Service & Spares)'
  | 'Flagship Showroom'
  | 'Authorized Service & Spares Hub'
  | 'EV Experience Centre'

export interface Dealership {
  id: string
  name: string
  tagline: string
  venture: 'global-automotive' | 'motocorp' | 'commercial-mobility'
  ventureName: string
  category: 'cars' | 'two-wheeler' | 'commercial'
  facilityType: FacilityType
  brands: string[]
  city: string
  state: string
  region: string
  pincode: string
  address: string
  landmark: string
  phone: string
  altPhone?: string
  email: string
  timings: string
  sundayTimings?: string
  services: string[]
  image: string
  coordinates: {
    lat: number
    lng: number
  }
  mapQuery: string
  googleMapsUrl?: string
  isUpcoming?: boolean
  featured?: boolean
}

export const REGIONS = ['All Locations', 'Noida', 'Ghaziabad'] as const

export const VENTURE_OPTIONS: { id: VentureType; label: string; countText: string }[] = [
  { id: 'all', label: 'All Dealerships', countText: '2 Locations' },
  { id: 'motocorp', label: 'ARS MotoCorp (Two-Wheelers & EVs)', countText: 'KOMAKI Noida' },
  { id: 'commercial-mobility', label: 'ARS Commercial Mobility', countText: 'ALTIGREEN Ghaziabad' },
]

export const BRAND_OPTIONS = ['All Brands', 'Komaki EV', 'Altigreen'] as const

export const dealerships: Dealership[] = [
  // 1. KOMAKI Noida (ARS MotoCorp) - High-Speed Electric Two-Wheelers
  {
    id: 'ars-komaki-noida-flagship',
    name: 'KOMAKI Noida (ARS MotoCorp)',
    tagline: 'Authorized High-Speed Electric Two-Wheeler Showroom & Service Arena',
    venture: 'motocorp',
    ventureName: 'ARS MotoCorp',
    category: 'two-wheeler',
    facilityType: 'EV Experience Centre',
    brands: ['Komaki EV'],
    city: 'Noida',
    state: 'Uttar Pradesh',
    region: 'Noida',
    pincode: '201304',
    address: 'Pillar number 99, Dadri Main Rd, Bhangel, Goyal Colony, Salarpur Khadar, Salarpur',
    landmark: 'Near Bhangel Metro & Dadri Main Road Corridor (Pillar No. 99)',
    phone: '+91 6202122112',
    altPhone: '+91 120 4567890',
    email: 'noida.komaki@arsimperial.com',
    timings: 'Mon – Sat: 9:30 AM – 7:30 PM',
    sundayTimings: 'Sun: 10:00 AM – 6:00 PM',
    services: [
      'New Vehicle Sales Floor',
      'Express EV Service Bay',
      'Genuine Komaki Spares & Batteries',
      'Fast Charging Station',
      'Test Rides & Product Demos',
      'On-Spot Spot Finance & Insurance',
    ],
    image: 'https://res.cloudinary.com/df01whs60/image/upload/v1791687101/Analysis_output_1_s0ropm.png',
    coordinates: { lat: 28.5386, lng: 77.3872 },
    mapQuery: 'Pillar+number+99+Dadri+Main+Rd+Bhangel+Salarpur+Noida+KOMAKI',
    googleMapsUrl: 'https://maps.app.goo.gl/Y12iqpbpFYj7fRT8A?g_st=aw',
    featured: true,
  },

  // 2. ALTIGREEN Ghaziabad (ARS MOTOCORP) - Electric Commercial 3S Hub
  {
    id: 'ars-altigreen-ghaziabad-muradnagar',
    name: 'ALTIGREEN Ghaziabad (ARS MOTOCORP)',
    tagline: 'Authorized AltiGreen Commercial Dealership • Unit of ARS Imperial Landmark Group',
    venture: 'commercial-mobility',
    ventureName: 'ARS Commercial Mobility',
    category: 'commercial',
    facilityType: '3S Facility (Sales, Service & Spares)',
    brands: ['Altigreen'],
    city: 'Ghaziabad',
    state: 'Uttar Pradesh',
    region: 'Ghaziabad',
    pincode: '201002',
    address: 'H.No. 316, Near Pehlwan Dhaba, Duhai, Muradnagar',
    landmark: 'Near Pehlwan Dhaba, Duhai / Muradnagar, Delhi-Meerut Expressway Corridor',
    phone: '+91 9625742112',
    altPhone: '+91 6202122112',
    email: 'altigreen.ghaziabad@arsimperial.com',
    timings: 'Mon – Sat: 9:30 AM – 7:30 PM',
    sundayTimings: 'Sun: 10:00 AM – 5:30 PM',
    services: [
      'Altigreen neEV Commercial Cargo Fleet',
      'Authorized 3S EV Service Bay',
      'Genuine Altigreen Spares & Battery Diagnostics',
      'Fast Charging Support',
      'Spot Finance & Subsidized Commercial Green Loans',
      'B2B Last-Mile Fleet Delivery',
    ],
    image: 'https://res.cloudinary.com/df01whs60/image/upload/v1792528091/WhatsApp_Image_2026-10-12_at_2.18.51_PM_nsejit.jpg',
    coordinates: { lat: 28.7468, lng: 77.4875 },
    mapQuery: 'H.No.+316+Duhai+Muradnagar+Ghaziabad+Altigreen',
    googleMapsUrl: 'https://share.google/gIkKfaG9Tef2UQCg1',
    featured: true,
  },
]

export function calculateDistanceKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
): number {
  const R = 6371 // Earth radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180
  const dLon = ((lon2 - lon1) * Math.PI) / 180
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return Math.round(R * c)
}
