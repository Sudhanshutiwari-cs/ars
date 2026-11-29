import Image from 'next/image'
import { Building2, Compass, MapPin, Navigation, ShieldCheck, Sparkles } from 'lucide-react'
import { Eyebrow } from '@/components/ars/eyebrow'

export function DealersHero({
  onLocateNearest,
  locating,
}: {
  onLocateNearest?: () => void
  locating?: boolean
}) {
  return (
    <section className="relative overflow-hidden bg-[#081733] font-alt text-white">
      {/* Background image & gradient overlay */}
      <div className="absolute inset-0">
        <Image
          src="https://res.cloudinary.com/df01whs60/image/upload/v1791715640/Toyota_5_ufsd9g.jpg"
          alt="ARS Imperial Landmark Dealership Network"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#081733] via-[#081733]/90 via-55% to-[#081733]/70"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(40,167,69,0.12),transparent_50%)]"
        />
      </div>

      <div className="relative mx-auto max-w-[1280px] px-6 py-14 md:px-12 md:py-20">
        <div className="max-w-3xl">
          <Eyebrow tone="light" className="text-brand-green">
            Official Dealer Network • ARS Imperial Landmark
          </Eyebrow>

          <h1 className="mt-4 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-[54px] lg:leading-[1.12]">
            Locate an ARS Dealership <br />
            <span className="font-light text-[#7ab4ff]">Near You</span>
          </h1>

          <p className="mt-5 max-w-2xl text-[14px] leading-relaxed text-white/85 sm:text-[15px]">
            Welcome to the official ARS Imperial Landmark & ARS MotoCorp dealer locator. Visit our
            authorized electric two-wheeler and commercial vehicle facilities in Noida and Ghaziabad
            for test rides, vehicle inquiries, certified maintenance, and genuine OEM parts.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            {onLocateNearest && (
              <button
                type="button"
                onClick={onLocateNearest}
                disabled={locating}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-brand-green px-6 py-3 text-xs font-bold uppercase tracking-wider text-navy shadow-md transition-all hover:bg-[#25b550] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-70"
              >
                <Navigation className={`h-4 w-4 fill-navy ${locating ? 'animate-spin' : ''}`} />
                <span>{locating ? 'Finding Nearest...' : 'Locate Nearest Dealership'}</span>
              </button>
            )}

            <a
              href="#dealers-list"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-xs font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
            >
              <Compass className="h-4 w-4 text-brand-green" />
              <span>Explore Dealership Locations</span>
            </a>
          </div>
        </div>

        {/* Quick Highlights Counter Grid */}
        <div className="mt-12 grid grid-cols-2 gap-4 border-t border-white/10 pt-8 sm:grid-cols-4 md:mt-16">
          <div>
            <div className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-brand-green" />
              <span className="text-2xl font-bold text-white sm:text-3xl">2</span>
            </div>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-white/70">
              Dealerships
            </p>
            <p className="text-[11px] text-white/50">Noida & Ghaziabad Flagships</p>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-brand-green" />
              <span className="text-2xl font-bold text-white sm:text-3xl">2</span>
            </div>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-white/70">
              Corridors
            </p>
            <p className="text-[11px] text-white/50">Bhangel & Muradnagar Hubs</p>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-brand-green" />
              <span className="text-2xl font-bold text-white sm:text-3xl">2</span>
            </div>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-white/70">
              Key Brands
            </p>
            <p className="text-[11px] text-white/50">Komaki EV & Altigreen</p>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-brand-green" />
              <span className="text-2xl font-bold text-white sm:text-3xl">100%</span>
            </div>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-white/70">
              Authorized
            </p>
            <p className="text-[11px] text-white/50">Full 3S Sales, Service & Spares</p>
          </div>
        </div>
      </div>
    </section>
  )
}
