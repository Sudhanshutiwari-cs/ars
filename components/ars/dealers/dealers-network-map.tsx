import { ArrowRight, Building2, CheckCircle2, ExternalLink, MapPin, Sparkles } from 'lucide-react'
import { Eyebrow } from '@/components/ars/eyebrow'

const hubs = [
  {
    name: 'KOMAKI Noida (ARS MotoCorp)',
    badge: 'Authorized EV 2W Showroom',
    city: 'Noida (Bhangel Corridor)',
    address: 'Pillar number 99, Dadri Main Rd, Bhangel, Salarpur, Noida – 201304',
    brands: ['Komaki EV'],
    services: ['New Vehicle Sales', 'Express EV Service', 'Genuine Parts & Batteries', 'Fast Charging'],
    description: 'Flagship electric two-wheeler experience centre and authorized service workshop serving Noida, Greater Noida, and East Delhi.',
    phone: '+91 6202122112',
    mapsUrl: 'https://maps.app.goo.gl/Y12iqpbpFYj7fRT8A?g_st=aw',
  },
  {
    name: 'ALTIGREEN Ghaziabad (ARS MOTOCORP)',
    badge: 'Authorized Commercial 3S Hub',
    city: 'Ghaziabad (Muradnagar Corridor)',
    address: 'H.No. 316, Near Pehlwan Dhaba, Duhai, Muradnagar, Ghaziabad – 201002',
    brands: ['Altigreen'],
    services: ['Altigreen neEV Cargo Fleet', 'Authorized 3S Service Bay', 'Genuine Spares', 'Spot Green Finance'],
    description: 'Full 3S electric commercial mobility hub along the Delhi-Meerut Expressway corridor catering to last-mile logistics fleets and passenger carriers.',
    phone: '+91 9625742112',
    mapsUrl: 'https://share.google/gIkKfaG9Tef2UQCg1',
  },
  {
    name: 'Upcoming NCR Expansion Hubs',
    badge: 'Expansion Corridor',
    city: 'Delhi NCR & Western UP',
    address: 'Strategic highway corridors and urban retail hubs across North India',
    brands: ['Komaki EV', 'Altigreen', 'Multi-Brand EV'],
    services: ['Fast Charging Corridors', 'B2B Fleet Hubs', 'EV Service Points'],
    description: 'Expanding our green mobility footprint with upcoming multi-brand electric vehicle customer touchpoints and charging infrastructure.',
    phone: '+91 6202122112',
    mapsUrl: 'https://maps.app.goo.gl/Y12iqpbpFYj7fRT8A?g_st=aw',
    isUpcoming: true,
  },
]

export function DealersNetworkMap() {
  return (
    <section className="bg-white py-14 font-alt md:py-20">
      <div className="mx-auto max-w-[1280px] px-6 md:px-12">
        <div className="text-center">
          <Eyebrow className="justify-center">Authorized Facilities</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold text-navy md:text-4xl">
            ARS Dealership Locations
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-neutral-600">
            Visit our authorized EV and commercial dealerships equipped with modern showrooms,
            trained service technicians, genuine spare parts, and fast charging support.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {hubs.map((hub) => (
            <div
              key={hub.name}
              className={`flex flex-col justify-between rounded-2xl border p-6 transition-all duration-300 hover:shadow-lg ${
                hub.isUpcoming
                  ? 'border-amber-200 bg-gradient-to-br from-amber-50/50 to-white'
                  : 'border-neutral-200/90 bg-neutral-50/40 hover:border-neutral-300 hover:bg-white'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MapPin className={`h-4 w-4 ${hub.isUpcoming ? 'text-amber-500' : 'text-pin'}`} />
                    <span className="text-xs font-semibold text-neutral-500">{hub.city}</span>
                  </div>

                  {hub.isUpcoming ? (
                    <span className="flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-800">
                      <Sparkles className="h-3 w-3" />
                      Upcoming
                    </span>
                  ) : (
                    <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800">
                      {hub.badge}
                    </span>
                  )}
                </div>

                <h3 className="mt-3 text-lg font-bold text-navy">
                  {hub.name}
                </h3>

                <p className="mt-1.5 text-xs text-neutral-500">
                  {hub.address}
                </p>

                <p className="mt-3 text-xs leading-relaxed text-neutral-600">
                  {hub.description}
                </p>

                <div className="mt-4 border-t border-neutral-200/60 pt-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                    Brands & Key Offerings:
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {hub.brands.map((brand) => (
                      <span
                        key={brand}
                        className="rounded-md border border-neutral-200 bg-white px-2 py-0.5 text-[10px] font-bold text-navy shadow-2xs"
                      >
                        {brand}
                      </span>
                    ))}
                  </div>

                  <ul className="mt-3 space-y-1">
                    {hub.services.slice(0, 3).map((s) => (
                      <li key={s} className="flex items-center gap-1.5 text-[11px] text-neutral-600">
                        <CheckCircle2 className="h-3 w-3 text-brand-green" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-neutral-200/60 pt-3 text-xs font-bold text-[#0b3a8c]">
                <a
                  href={hub.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  <span>Open Google Maps</span>
                  <ExternalLink className="h-3 w-3" />
                </a>

                <a href="#dealers-list" className="hover:underline">
                  View in Locator →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
