import type { Metadata } from 'next'
import { SiteHeader } from '@/components/ars/site-header'
import { DealersExplorer } from '@/components/ars/dealers/dealers-explorer'
import { DealersNetworkMap } from '@/components/ars/dealers/dealers-network-map'
import { DealersFaq } from '@/components/ars/dealers/dealers-faq'
import { ContactBanner } from '@/components/ars/contact-banner'
import { SiteFooter } from '@/components/ars/site-footer'
import { dealerships } from '@/lib/dealers-data'

export const metadata: Metadata = {
  title: 'Dealer Locator | ARS Imperial Landmark Dealerships & Showrooms in India',
  description:
    'Find your nearest ARS Imperial Landmark authorized dealership and service centre across Noida, Ghaziabad, Patna, Ranchi, Siliguri, Bhubaneswar and more. Browse 24+ locations, 68+ outlets, get directions, and book test drives.',
  keywords: [
    'ARS Imperial Landmark dealer locator',
    'ARS dealerships near me',
    'ARS automotive showrooms',
    'Toyota dealership Noida',
    'Komaki EV showroom Noida',
    'Mahindra dealership Ranchi',
    'Kia showroom Ghaziabad',
    'TVS dealership Patna',
    'Hero MotoCorp dealership Siliguri',
    'Tata Motors dealership Patna',
    'car dealerships in Bihar',
    'bike dealerships in Jharkhand',
    'commercial vehicle dealers North India',
  ],
  alternates: {
    canonical: 'https://arsimperiallandmark.com/dealer-locator/',
  },
  openGraph: {
    title: 'Dealer Locator | ARS Imperial Landmark Dealerships in India',
    description:
      'Locate 24+ authorized dealerships and 68+ customer touchpoints across North and East India. Interactive map, working hours, phone numbers, and instant appointment booking.',
    url: 'https://arsimperiallandmark.com/dealer-locator/',
    siteName: 'ARS Imperial Landmark',
    images: [
      {
        url: 'https://res.cloudinary.com/df01whs60/image/upload/v1791715640/Toyota_5_ufsd9g.jpg',
        width: 1200,
        height: 630,
        alt: 'ARS Imperial Landmark Dealership Locator',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dealer Locator | ARS Imperial Landmark Dealerships in India',
    description:
      'Find authorized ARS car, bike, and commercial vehicle dealerships across India. Get directions and book visits.',
    images: ['https://res.cloudinary.com/df01whs60/image/upload/v1791715640/Toyota_5_ufsd9g.jpg'],
  },
}

export default function DealerLocatorPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AutoDealer',
    name: 'ARS Imperial Landmark Dealership Network',
    url: 'https://arsimperiallandmark.com/dealer-locator/',
    telephone: '+916202122112',
    email: 'info@arsimperial.com',
    description:
      'Automotive dealership group with 24+ authorized dealerships representing Toyota, Mahindra, Tata Motors, TVS, Hero, Bajaj, Kia, Jeep, Honda, and Komaki across North & East India.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Pillar Number 99, Dadri Main Rd, Bhangel, Salarpur',
      addressLocality: 'Noida',
      addressRegion: 'Uttar Pradesh',
      postalCode: '201301',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 28.5355,
      longitude: 77.391,
    },
    department: dealerships.slice(0, 10).map((d) => ({
      '@type': 'AutoDealer',
      name: d.name,
      telephone: d.phone,
      address: {
        '@type': 'PostalAddress',
        streetAddress: d.address,
        addressLocality: d.city,
        addressRegion: d.state,
        postalCode: d.pincode,
        addressCountry: 'IN',
      },
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />
      <main>
        <DealersExplorer />
        <DealersNetworkMap />
        <DealersFaq />
        <ContactBanner />
      </main>
      <SiteFooter />
    </>
  )
}
