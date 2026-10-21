'use client'

import { useId, useMemo, useState } from 'react'
import {
  Bike,
  Building2,
  Car,
  Compass,
  Filter,
  Layers,
  MapPin,
  Navigation,
  RotateCcw,
  Search,
  Sparkles,
  Truck,
  X,
  Zap,
} from 'lucide-react'
import {
  BRAND_OPTIONS,
  calculateDistanceKm,
  dealerships,
  REGIONS,
  VENTURE_OPTIONS,
  type Dealership,
  type VentureType,
} from '@/lib/dealers-data'
import { DealerCard } from './dealer-card'
import { DealerSpotlightMap } from './dealer-spotlight-map'
import { DealershipBookingModal } from './dealership-booking-modal'
import { DealersHero } from './dealers-hero'
import { cn } from '@/lib/utils'

export function DealersExplorer() {
  const searchInputId = useId()
  const [searchQuery, setSearchQuery] = useState('')
  const [activeVenture, setActiveVenture] = useState<VentureType>('all')
  const [activeRegion, setActiveRegion] = useState<string>('All Regions')
  const [activeBrand, setActiveBrand] = useState<string>('All Brands')
  const [onlyUpcoming, setOnlyUpcoming] = useState(false)

  // Geolocation state
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null)
  const [locating, setLocating] = useState(false)
  const [locationStatus, setLocationStatus] = useState<string | null>(null)

  // Selected dealer for spotlight / map
  const [selectedDealerId, setSelectedDealerId] = useState<string>(dealerships[0].id)
  const [bookingDealer, setBookingDealer] = useState<Dealership | null>(null)

  // Mobile View Toggle: 'list' or 'map'
  const [mobileTab, setMobileTab] = useState<'list' | 'map'>('list')

  // Request browser geolocation
  const handleLocateNearest = () => {
    if (!navigator.geolocation) {
      setLocationStatus('Geolocation is not supported by your browser.')
      return
    }

    setLocating(true)
    setLocationStatus('Locating your position...')

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserCoords({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        })
        setLocating(false)
        setLocationStatus('Dealerships sorted by closest driving distance to your live location!')
      },
      (error) => {
        setLocating(false)
        if (error.code === error.PERMISSION_DENIED) {
          setLocationStatus('Location access was denied. You can select your region manually below.')
        } else {
          setLocationStatus('Unable to determine location. Please select your region manually.')
        }
      },
      { timeout: 10000, enableHighAccuracy: true },
    )
  }

  // Filter and sort dealerships
  const filteredDealers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    return dealerships
      .filter((dealer) => {
        // Venture filter
        if (activeVenture !== 'all' && dealer.venture !== activeVenture) {
          return false
        }

        // Region filter
        if (activeRegion !== 'All Regions' && dealer.region !== activeRegion) {
          return false
        }

        // Brand filter
        if (activeBrand !== 'All Brands' && !dealer.brands.includes(activeBrand)) {
          return false
        }

        // Upcoming filter
        if (onlyUpcoming && !dealer.isUpcoming) {
          return false
        }

        // Search text matching
        if (query) {
          const matchName = dealer.name.toLowerCase().includes(query)
          const matchCity = dealer.city.toLowerCase().includes(query)
          const matchState = dealer.state.toLowerCase().includes(query)
          const matchAddress = dealer.address.toLowerCase().includes(query)
          const matchPincode = dealer.pincode.toLowerCase().includes(query)
          const matchBrands = dealer.brands.some((b) => b.toLowerCase().includes(query))
          const matchServices = dealer.services.some((s) => s.toLowerCase().includes(query))
          return (
            matchName ||
            matchCity ||
            matchState ||
            matchAddress ||
            matchPincode ||
            matchBrands ||
            matchServices
          )
        }

        return true
      })
      .map((dealer) => {
        const distance = userCoords
          ? calculateDistanceKm(
              userCoords.lat,
              userCoords.lng,
              dealer.coordinates.lat,
              dealer.coordinates.lng,
            )
          : undefined
        return { dealer, distance }
      })
      .sort((a, b) => {
        // If user coordinates available, sort by distance
        if (a.distance !== undefined && b.distance !== undefined) {
          return a.distance - b.distance
        }
        // Otherwise featured first, then alphabetically
        if (a.dealer.featured && !b.dealer.featured) return -1
        if (!a.dealer.featured && b.dealer.featured) return 1
        return a.dealer.name.localeCompare(b.dealer.name)
      })
  }, [searchQuery, activeVenture, activeRegion, activeBrand, onlyUpcoming, userCoords])

  // Get currently selected dealer object
  const currentSelectedDealer = useMemo(() => {
    const found = filteredDealers.find((item) => item.dealer.id === selectedDealerId)
    if (found) return found
    if (filteredDealers.length > 0) return filteredDealers[0]
    return null
  }, [filteredDealers, selectedDealerId])

  const handleClearFilters = () => {
    setSearchQuery('')
    setActiveVenture('all')
    setActiveRegion('All Regions')
    setActiveBrand('All Brands')
    setOnlyUpcoming(false)
  }

  const handleSelectDealer = (dealer: Dealership) => {
    setSelectedDealerId(dealer.id)
    // If on mobile and user clicked a dealer, switch to map view and smooth scroll
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setMobileTab('map')
      const el = document.getElementById('dealer-spotlight-section')
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  const isFiltering =
    !!searchQuery ||
    activeVenture !== 'all' ||
    activeRegion !== 'All Regions' ||
    activeBrand !== 'All Brands' ||
    onlyUpcoming

  return (
    <>
      {/* Hero Section with synced search and GPS trigger */}
      <DealersHero
        onLocateNearest={handleLocateNearest}
        locating={locating}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Main Explorer Section with Modern Studio Porcelain Canvas */}
      <section
        id="dealers-list"
        className="relative bg-gradient-to-b from-[#f4f7fb] via-[#f7f9fd] to-[#eef2f9] py-10 font-alt text-slate-800 md:py-14"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-12">
          {/* Geolocation feedback pill */}
          {locationStatus && (
            <div className="mb-6 flex items-center justify-between rounded-2xl border border-emerald-300 bg-emerald-50/90 px-4 py-3 text-xs font-semibold text-emerald-950 shadow-sm backdrop-blur-md">
              <div className="flex items-center gap-2.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white">
                  <Navigation className="h-3.5 w-3.5 fill-white" />
                </span>
                <span>{locationStatus}</span>
              </div>
              <button
                type="button"
                onClick={() => setLocationStatus(null)}
                aria-label="Dismiss alert"
                className="rounded-full p-1 text-emerald-700 transition-colors hover:bg-emerald-200/60 hover:text-emerald-950"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* Interactive Search & Filter Controls Header - Modern Floating Cockpit */}
          <div className="rounded-3xl border border-slate-200/90 bg-white/95 p-5 shadow-[0_12px_40px_-15px_rgba(11,26,54,0.08)] backdrop-blur-xl sm:p-7">
            {/* Search Input Bar */}
            <div className="relative">
              <label htmlFor={searchInputId} className="sr-only">
                Search dealerships by city, brand, or address
              </label>
              <Search className="pointer-events-none absolute left-4.5 top-3.5 h-5 w-5 text-blue-600/70" />
              <input
                id={searchInputId}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by city (e.g. Noida, Ghaziabad, Patna, Ranchi, Siliguri), brand (Toyota, TVS, Mahindra), or keyword..."
                className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 py-3.5 pl-12 pr-11 text-sm text-[#081428] font-medium outline-none transition-all placeholder:text-slate-400 focus:border-[#1a4ba8] focus:bg-white focus:ring-4 focus:ring-[#1a4ba8]/10 sm:text-base"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3.5 top-3.5 rounded-full p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Venture Tabs - Modern Segmented Pills */}
            <div className="mt-6 border-t border-slate-100 pt-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <Layers className="h-3.5 w-3.5 text-[#1a4ba8]" />
                  <span>Automotive Division:</span>
                </div>
                <span className="text-[11px] font-semibold text-slate-400">
                  Filter by vehicle type
                </span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {VENTURE_OPTIONS.map((v) => {
                  const isActive = activeVenture === v.id
                  const Icon =
                    v.id === 'global-automotive'
                      ? Car
                      : v.id === 'motocorp'
                      ? Bike
                      : v.id === 'commercial-mobility'
                      ? Truck
                      : Building2

                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setActiveVenture(v.id)}
                      className={cn(
                        'group flex cursor-pointer flex-col items-start rounded-2xl border p-3.5 text-left transition-all duration-200',
                        isActive
                          ? 'border-blue-600 bg-gradient-to-br from-[#091a38] via-[#0d2654] to-[#123675] text-white shadow-md shadow-[#091a38]/20 ring-2 ring-blue-500/30'
                          : 'border-slate-200/80 bg-slate-50/70 text-slate-700 hover:border-slate-300 hover:bg-slate-100/80',
                      )}
                    >
                      <div className="flex w-full items-center justify-between">
                        <span
                          className={cn(
                            'flex h-7 w-7 items-center justify-center rounded-xl transition-colors',
                            isActive
                              ? 'bg-blue-500/20 text-[#6db5ff]'
                              : 'bg-white text-slate-500 shadow-2xs group-hover:text-[#1a4ba8]',
                          )}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        {isActive ? (
                          <span className="flex h-2 w-2 rounded-full bg-emerald-400 ring-4 ring-emerald-400/20" />
                        ) : (
                          <span className="text-[10px] font-semibold text-slate-400">
                            Select
                          </span>
                        )}
                      </div>
                      <span className="mt-2.5 text-xs font-bold leading-tight sm:text-[13px]">
                        {v.label}
                      </span>
                      <span
                        className={cn(
                          'mt-1 text-[10px] font-medium',
                          isActive ? 'text-blue-200' : 'text-slate-500',
                        )}
                      >
                        {v.countText}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Region / State Corridors */}
            <div className="mt-5 border-t border-slate-100 pt-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <MapPin className="h-3.5 w-3.5 text-[#e3121b]" />
                  <span>State & Regional Hubs:</span>
                </div>

                <button
                  type="button"
                  onClick={() => setOnlyUpcoming(!onlyUpcoming)}
                  className={cn(
                    'inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold transition-all',
                    onlyUpcoming
                      ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-xs ring-2 ring-amber-400/30'
                      : 'border border-amber-300/80 bg-amber-50 text-amber-900 hover:bg-amber-100',
                  )}
                >
                  <Sparkles className="h-3 w-3" />
                  <span>Upcoming Expansions</span>
                </button>
              </div>

              <div className="mt-2.5 flex flex-wrap gap-1.5 sm:gap-2">
                {REGIONS.map((region) => {
                  const isSelected = activeRegion === region
                  return (
                    <button
                      key={region}
                      type="button"
                      onClick={() => setActiveRegion(region)}
                      className={cn(
                        'cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition-all',
                        isSelected
                          ? 'bg-[#0b1a36] text-white shadow-sm ring-2 ring-blue-500/20'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80 hover:text-slate-900',
                      )}
                    >
                      {region}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Brand Filter Row */}
            <div className="mt-4 border-t border-slate-100 pt-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                <Compass className="h-3.5 w-3.5 text-[#1a4ba8]" />
                <span>Filter by Brand:</span>
              </div>

              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {BRAND_OPTIONS.map((brand) => {
                  const isSelected = activeBrand === brand
                  return (
                    <button
                      key={brand}
                      type="button"
                      onClick={() => setActiveBrand(brand)}
                      className={cn(
                        'cursor-pointer rounded-xl px-3 py-1 text-xs font-semibold transition-all',
                        isSelected
                          ? 'bg-[#1a4ba8] text-white shadow-xs ring-2 ring-blue-500/20'
                          : 'border border-slate-200/80 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50',
                      )}
                    >
                      {brand}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Active Filters Summary Bar */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3.5 text-xs text-slate-600">
              <div className="flex flex-wrap items-center gap-2">
                <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
                <span className="font-bold text-[#081428]">
                  Showing {filteredDealers.length} of {dealerships.length} Dealerships
                </span>

                {isFiltering && (
                  <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-medium text-blue-700">
                    Active Filters Applied
                  </span>
                )}

                {userCoords && (
                  <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-800">
                    📍 Sorted by nearest driving distance
                  </span>
                )}
              </div>

              {isFiltering && (
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="flex cursor-pointer items-center gap-1.5 font-bold text-rose-600 transition-colors hover:text-rose-700 hover:underline"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Reset All Filters</span>
                </button>
              )}
            </div>
          </div>

          {/* Mobile View Toggle Switcher (List vs Map) */}
          <div className="mt-6 flex rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xs lg:hidden">
            <button
              type="button"
              onClick={() => setMobileTab('list')}
              className={cn(
                'flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold transition-all',
                mobileTab === 'list'
                  ? 'bg-[#0b1a36] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900',
              )}
            >
              <Building2 className="h-4 w-4" />
              <span>Dealership List ({filteredDealers.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileTab('map')}
              className={cn(
                'flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold transition-all',
                mobileTab === 'map'
                  ? 'bg-[#0b1a36] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900',
              )}
            >
              <MapPin className="h-4 w-4 text-[#e3121b]" />
              <span>Interactive Map & Details</span>
            </button>
          </div>

          {/* Main 2-Column Split Layout */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Column: Dealership Cards List */}
            <div
              className={cn(
                'lg:col-span-7 xl:col-span-7',
                mobileTab === 'map' ? 'hidden lg:block' : 'block',
              )}
            >
              {filteredDealers.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center shadow-xs">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                    <Search className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#081428]">No dealerships match your query</h3>
                  <p className="mx-auto mt-2 max-w-sm text-xs leading-relaxed text-slate-500">
                    We could not find any dealerships matching the selected brand, venture, or search term. Try resetting your filters to explore our full network.
                  </p>
                  <button
                    type="button"
                    onClick={handleClearFilters}
                    className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0b1a36] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition-all hover:bg-[#122854]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Reset Search Filters</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredDealers.map(({ dealer, distance }) => (
                    <DealerCard
                      key={dealer.id}
                      dealer={dealer}
                      distanceKm={distance}
                      isSelected={currentSelectedDealer?.dealer.id === dealer.id}
                      onSelect={handleSelectDealer}
                      onBook={(d) => setBookingDealer(d)}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Right Column: Sticky Interactive Map & Spotlight */}
            <div
              id="dealer-spotlight-section"
              className={cn(
                'lg:col-span-5 xl:col-span-5',
                mobileTab === 'list' ? 'hidden lg:block' : 'block',
              )}
            >
              <div className="sticky top-6">
                <DealerSpotlightMap
                  dealer={currentSelectedDealer?.dealer || null}
                  distanceKm={currentSelectedDealer?.distance}
                  onBook={(d) => setBookingDealer(d)}
                />

                {/* Regional Support Help Card - Deep Midnight Cobalt */}
                <div className="mt-5 overflow-hidden rounded-3xl border border-blue-500/20 bg-gradient-to-br from-[#07152b] via-[#0b1f3f] to-[#0e2a56] p-6 text-white shadow-lg">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-500/20 text-[#6db5ff] ring-1 ring-blue-400/30">
                      <Zap className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white">Need Personal Showroom Assistance?</h4>
                      <p className="text-[11px] text-slate-300">
                        Our central dealership desk coordinates test drives and home consultations.
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-white/10 pt-4 text-xs">
                    <a
                      href="tel:6202122112"
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 px-4 py-2.5 font-bold text-white shadow-md shadow-emerald-950/40 transition-all hover:from-emerald-400 hover:to-teal-500"
                    >
                      <span>📞 Call Helpline: 6202122112</span>
                    </a>
                    <a
                      href="mailto:info@arsimperial.com"
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
                    >
                      <span>✉️ info@arsimperial.com</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Appointment Modal */}
      <DealershipBookingModal
        dealer={bookingDealer}
        isOpen={!!bookingDealer}
        onClose={() => setBookingDealer(null)}
      />
    </>
  )
}
