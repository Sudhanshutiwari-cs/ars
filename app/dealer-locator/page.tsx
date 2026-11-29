import type { Metadata } from 'next'
import { SiteHeader } from '@/components/ars/site-header'
import { DealersExplorer } from '@/components/ars/dealers/dealers-explorer'
import { DealersNetworkMap } from '@/components/ars/dealers/dealers-network-map'
import { DealersFaq } from '@/components/ars/dealers/dealers-faq'
import { ContactBanner } from '@/components/ars/contact-banner'
import { SiteFooter } from '@/components/ars/site-footer'
import { dealerships } from '@/lib/dealers-data'

export const metadata: Metadata = {
  title: 'Dealer Locator | ARS Authorized Dealerships in Noida & Ghaziabad',
  description:
    'Locate official ARS MotoCorp & ARS Imperial Landmark dealerships. Visit KOMAKI Noida (Pillar 99, Bhangel) & ALTIGREEN Ghaziabad (Duhai, Muradnagar) for sales, authorized service, genuine spares & fast charging.',
  keywords: [
    'ARS Imperial Landmark dealer locator',
    'ARS MotoCorp dealership',
    'Komaki EV showroom Noida',
    'Komaki Noida Pillar 99 Bhangel',
    'Altigreen Ghaziabad Muradnagar',
    'Altigreen Duhai Ghaziabad',
    'electric two wheeler dealer Noida',
    'electric commercial vehicle dealer Ghaziabad',
    'ARS dealerships near me',
  ],
  alternates: {
    canonical: 'https://arsimperiallandmark.com/dealer-locator/',
  },
  openGraph: {
    title: 'Dealer Locator | ARS Authorized Dealerships in Noida & Ghaziabad',
    description:
      'Locate official ARS MotoCorp & ARS Imperial Landmark dealerships. Interactive map, direct Google Maps directions, timings, and visit bookings for KOMAKI Noida and ALTIGREEN Ghaziabad.',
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
    title: 'Dealer Locator | ARS Authorized Dealerships in Noida & Ghaziabad',
    description:
      'Find authorized ARS MotoCorp Komaki EV and Altigreen commercial vehicle dealerships in Noida and Ghaziabad. Get directions and book visits.',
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
      'Authorized ARS MotoCorp & ARS Imperial Landmark automotive dealerships in Noida and Ghaziabad representing Komaki EV and Altigreen electric vehicles.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Pillar Number 99, Dadri Main Rd, Bhangel, Salarpur',
      addressLocality: 'Noida',
      addressRegion: 'Uttar Pradesh',
      postalCode: '201304',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 28.5386,
      longitude: 77.3872,
    },
    department: dealerships.map((d) => ({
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
