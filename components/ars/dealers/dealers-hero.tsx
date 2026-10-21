'use client'

import Image from 'next/image'
import {
  Building2,
  Compass,
  MapPin,
  Navigation,
  ShieldCheck,
  Sparkles,
  Search,
} from 'lucide-react'

interface DealersHeroProps {
  onLocateNearest?: () => void
  locating?: boolean
  searchQuery?: string
  onSearchChange?: (val: string) => void
}

export function DealersHero({
  onLocateNearest,
  locating,
  searchQuery = '',
  onSearchChange,
}: DealersHeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#051329] via-[#081e42] to-[#0c2754] font-alt text-white">
      {/* Background imagery with subtle light streaks */}
      <div className="absolute inset-0">
        <Image
          src="https://res.cloudinary.com/df01whs60/image/upload/v1791715640/Toyota_5_ufsd9g.jpg"
          alt="ARS Imperial Landmark Dealership Network"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-20 mix-blend-luminosity"
        />
        {/* Radial ambient glows */}
        <div
          aria-hidden="true"
          className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-blue-500/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute right-0 top-1/4 h-[500px] w-[500px] rounded-full bg-emerald-500/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0c2754] via-transparent to-[#051329]/80"
        />
      </div>

      <div className="relative mx-auto max-w-[1280px] px-6 pb-16 pt-12 md:px-12 md:pb-20 md:pt-16">
        {/* Breadcrumb / Tagline */}
        <div className="inline-flex items-center gap-2.5 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#90c2ff] backdrop-blur-md">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          <span>ARS Imperial Landmark • Dealership Network</span>
        </div>

        {/* Hero Title */}
        <div className="mt-5 max-w-3xl">
          <h1 className="text-balance text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl lg:text-[54px] lg:leading-[1.12]">
            Find Your Nearest <br />
            <span className="bg-gradient-to-r from-[#6db5ff] via-[#94d4ff] to-[#a7f3d0] bg-clip-text text-transparent">
              Showroom & Service Centre
            </span>
          </h1>

          <p className="mt-4 max-w-2xl text-[14px] leading-relaxed text-slate-300 sm:text-[15px]">
            Explore 24+ authorized dealerships and 68+ customer touchpoints across Uttar Pradesh,
            Bihar, Jharkhand, West Bengal, and Odisha. Experience seamless test drives, certified
            service, genuine parts, and instant vehicle finance.
          </p>
        </div>

        {/* Hero Action Bar & Floating Search Input */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
          {onSearchChange && (
            <div className="relative max-w-md flex-1">
              <Search className="pointer-events-none absolute left-4 top-3.5 h-4 w-4 text-blue-300/70" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search city, brand, or pin code..."
                className="w-full rounded-full border border-white/20 bg-white/10 py-3 pl-11 pr-4 text-sm text-white placeholder-slate-300/70 shadow-inner backdrop-blur-md outline-none transition-all focus:border-blue-400 focus:bg-white/15 focus:ring-2 focus:ring-blue-400/20"
              />
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            {onLocateNearest && (
              <button
                type="button"
                onClick={onLocateNearest}
                disabled={locating}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-emerald-400/60 bg-gradient-to-r from-emerald-500 to-teal-600 px-5 py-3 text-[13px] font-bold text-white shadow-lg shadow-emerald-950/40 transition-all hover:from-emerald-400 hover:to-teal-500 active:scale-95 disabled:cursor-not-allowed disabled:opacity-75"
              >
                <Navigation className={`h-4 w-4 ${locating ? 'animate-spin' : ''}`} />
                <span>{locating ? 'Detecting Location...' : 'Locate Nearest to Me'}</span>
              </button>
            )}

            <a
              href="#dealers-list"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-[13px] font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            >
              <Compass className="h-4 w-4 text-[#70b5ff]" />
              <span>Browse All Dealerships</span>
            </a>
          </div>
        </div>

        {/* Sleek Glassmorphism Stat Cards */}
        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 md:mt-14">
          <div className="group rounded-2xl border border-white/15 bg-white/5 p-4 backdrop-blur-md transition-all hover:border-blue-400/40 hover:bg-white/10">
            <div className="flex items-center justify-between">
              <span className="text-2xl font-black text-white sm:text-3xl">24+</span>
              <Building2 className="h-5 w-5 text-[#70b5ff] transition-transform group-hover:scale-110" />
            </div>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-slate-300">
              Major Dealerships
            </p>
            <p className="mt-0.5 text-[10px] text-slate-400">Full 3S sales & service hubs</p>
          </div>

          <div className="group rounded-2xl border border-white/15 bg-white/5 p-4 backdrop-blur-md transition-all hover:border-emerald-400/40 hover:bg-white/10">
            <div className="flex items-center justify-between">
              <span className="text-2xl font-black text-white sm:text-3xl">68+</span>
              <MapPin className="h-5 w-5 text-emerald-400 transition-transform group-hover:scale-110" />
            </div>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-slate-300">
              Customer Touchpoints
            </p>
            <p className="mt-0.5 text-[10px] text-slate-400">Outlets & service points</p>
          </div>

          <div className="group rounded-2xl border border-white/15 bg-white/5 p-4 backdrop-blur-md transition-all hover:border-amber-400/40 hover:bg-white/10">
            <div className="flex items-center justify-between">
              <span className="text-2xl font-black text-white sm:text-3xl">14+</span>
              <Sparkles className="h-5 w-5 text-amber-300 transition-transform group-hover:scale-110" />
            </div>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-slate-300">
              Automotive Brands
            </p>
            <p className="mt-0.5 text-[10px] text-slate-400">Cars, bikes, EVs & trucks</p>
          </div>

          <div className="group rounded-2xl border border-white/15 bg-white/5 p-4 backdrop-blur-md transition-all hover:border-teal-400/40 hover:bg-white/10">
            <div className="flex items-center justify-between">
              <span className="text-2xl font-black text-white sm:text-3xl">100%</span>
              <ShieldCheck className="h-5 w-5 text-teal-300 transition-transform group-hover:scale-110" />
            </div>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-slate-300">
              OEM Authorized
            </p>
            <p className="mt-0.5 text-[10px] text-slate-400">Certified parts & warranty</p>
          </div>
        </div>
      </div>
    </section>
  )
}
