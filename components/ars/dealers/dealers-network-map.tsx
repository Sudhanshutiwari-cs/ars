import { ArrowRight, Building2, CheckCircle2, MapPin, Sparkles } from 'lucide-react'
import { Eyebrow } from '@/components/ars/eyebrow'

const regions = [
  {
    name: 'Uttar Pradesh (Noida & Ghaziabad)',
    count: '8+ Dealerships',
    outlets: '22+ Outlets',
    cities: 'Noida, Greater Noida, Ghaziabad',
    brands: ['Toyota', 'Mahindra', 'Kia', 'Jeep', 'TVS', 'Hero MotoCorp', 'Bajaj Auto', 'Komaki EV', 'Altigreen EV', 'Tata Commercial'],
    description: 'Corporate headquarters and flagship auto corridors spanning Noida Sector 63, Sector 80, Dadri Main Rd Bhangel, and Ghaziabad GT Road.',
  },
  {
    name: 'Bihar (Patna, Gaya, Muzaffarpur)',
    count: '6+ Dealerships',
    outlets: '16+ Outlets',
    cities: 'Patna, Muzaffarpur, Gaya',
    brands: ['Toyota', 'Tata Motors', 'TVS', 'Hero MotoCorp', 'Mahindra', 'Tata Commercial'],
    description: 'Extensive footprint across Central and North Bihar including Bailey Road, Exhibition Road, Kankarbagh, and Didarganj Highway.',
  },
  {
    name: 'Jharkhand (Ranchi, Jamshedpur, Dhanbad, Bokaro)',
    count: '6+ Dealerships',
    outlets: '15+ Outlets',
    cities: 'Ranchi, Jamshedpur, Dhanbad, Bokaro',
    brands: ['Mahindra', 'Hyundai', 'TVS', 'Jeep', 'Ashok Leyland', 'Bajaj Auto'],
    description: 'Full sales and heavy industrial service presence catering to passenger SUVs, commuter bikes, and mining logistics trucks.',
  },
  {
    name: 'West Bengal (Siliguri Corridor)',
    count: '4+ Dealerships',
    outlets: '10+ Outlets',
    cities: 'Siliguri, North Bengal Corridor',
    brands: ['Toyota', 'Honda', 'Hero MotoCorp', 'Ashok Leyland'],
    description: 'Gateway to North Bengal, Sikkim, and North-East trade routes with Sevoke Road 4x4 hubs and NH-31 Matigara fleet depots.',
  },
  {
    name: 'Odisha (Bhubaneswar & Cuttack)',
    count: '3+ Dealerships',
    outlets: '8+ Outlets',
    cities: 'Bhubaneswar, Cuttack',
    brands: ['Kia', 'Honda', 'Tata Commercial'],
    description: 'High-tech retail presence in Patia Infocity, Rasulgarh auto strip, and Jagatpur industrial commercial hub.',
  },
  {
    name: 'Upcoming Expansions (Delhi, Haryana, Chandigarh)',
    count: '3 Megastores',
    outlets: 'Coming Soon',
    cities: 'South Delhi, Gurugram, Chandigarh',
    brands: ['Toyota', 'Kia', 'Jeep', 'TVS', 'Komaki EV'],
    description: 'State-of-the-art multi-brand EV megastores and luxury automotive experience pavilions entering key North India markets.',
    isUpcoming: true,
  },
]

export function DealersNetworkMap() {
  return (
    <section className="bg-white py-14 font-alt md:py-20">
      <div className="mx-auto max-w-[1280px] px-6 md:px-12">
        <div className="text-center">
          <Eyebrow className="justify-center">Network Scale & Regional Strength</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold text-navy md:text-4xl">
            ARS Dealership Presence Across India
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-neutral-600">
            From urban luxury showrooms in the National Capital Region to vital highway service hubs
            across Bihar, Jharkhand, and Bengal, ARS Imperial Landmark is committed to keeping India moving.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {regions.map((region) => (
            <div
              key={region.name}
              className={`flex flex-col justify-between rounded-2xl border p-6 transition-all duration-300 hover:shadow-lg ${
                region.isUpcoming
                  ? 'border-amber-200 bg-gradient-to-br from-amber-50/50 to-white'
                  : 'border-neutral-200/90 bg-neutral-50/40 hover:border-neutral-300 hover:bg-white'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MapPin className={`h-4 w-4 ${region.isUpcoming ? 'text-amber-500' : 'text-pin'}`} />
                    <span className="text-xs font-semibold text-neutral-500">{region.cities}</span>
                  </div>

                  {region.isUpcoming ? (
                    <span className="flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-800">
                      <Sparkles className="h-3 w-3" />
                      Upcoming
                    </span>
                  ) : (
                    <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800">
                      {region.count}
                    </span>
                  )}
                </div>

                <h3 className="mt-3 text-lg font-bold text-navy">
                  {region.name}
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-neutral-600">
                  {region.description}
                </p>

                <div className="mt-4 border-t border-neutral-200/60 pt-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                    Brands Available:
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {region.brands.map((brand) => (
                      <span
                        key={brand}
                        className="rounded-md bg-white px-2 py-0.5 text-[10px] font-bold text-navy shadow-2xs border border-neutral-200"
                      >
                        {brand}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-neutral-200/60 pt-3">
                <a
                  href="#dealers-list"
                  className="flex items-center justify-between text-xs font-bold text-[#0b3a8c] hover:underline"
                >
                  <span>Locate Dealerships in {region.name.split(' ')[0]}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
