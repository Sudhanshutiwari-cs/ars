'use client'

import { useId, useMemo, useState } from 'react'
import {
  Bike,
  Building2,
  Car,
  Compass,
  Filter,
  MapPin,
  Navigation,
  RotateCcw,
  Search,
  Sparkles,
  Truck,
  X,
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
  const [activeRegion, setActiveRegion] = useState<string>('All Locations')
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
        setLocationStatus('Sorted by closest distance to you!')
      },
      (error) => {
        setLocating(false)
        if (error.code === error.PERMISSION_DENIED) {
          setLocationStatus('Location access was denied. You can select your region manually.')
        } else {
          setLocationStatus('Unable to determine location. Please select region manually.')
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
        if (
          activeRegion !== 'All Locations' &&
          dealer.region !== activeRegion &&
          dealer.city !== activeRegion
        ) {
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
    setActiveRegion('All Locations')
    setActiveBrand('All Brands')
    setOnlyUpcoming(false)
  }

  const handleSelectDealer = (dealer: Dealership) => {
    setSelectedDealerId(dealer.id)
    // If on mobile and user clicked a dealer, offer to switch to map view
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setMobileTab('map')
      // Smooth scroll to spotlight
      const el = document.getElementById('dealer-spotlight-section')
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <>
      {/* Hero Section */}
      <DealersHero onLocateNearest={handleLocateNearest} locating={locating} />

      {/* Main Explorer Section */}
      <section
        id="dealers-list"
        className="relative bg-[#f8f9fc] py-10 font-alt text-navy md:py-14"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-12">
          {/* Geolocation feedback message */}
          {locationStatus && (
            <div className="mb-6 flex items-center justify-between rounded-xl border border-brand-green/40 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-900 shadow-xs">
              <div className="flex items-center gap-2">
                <Navigation className="h-4 w-4 shrink-0 text-emerald-600" />
                <span>{locationStatus}</span>
              </div>
              <button
                type="button"
                onClick={() => setLocationStatus(null)}
                className="text-emerald-700 hover:text-emerald-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* Interactive Search & Filter Controls Header */}
          <div className="rounded-2xl border border-neutral-200/90 bg-white p-5 shadow-sm sm:p-6">
            {/* Search Input Bar */}
            <div className="relative">
              <label htmlFor={searchInputId} className="sr-only">
                Search dealerships by city, brand, or location
              </label>
              <Search className="pointer-events-none absolute left-4 top-3.5 h-5 w-5 text-neutral-400" />
              <input
                id={searchInputId}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by city (Noida, Ghaziabad), brand (Komaki, Altigreen), or address..."
                className="w-full rounded-xl border border-neutral-200 bg-neutral-50/50 py-3 pl-12 pr-10 text-sm text-navy outline-none transition-colors focus:border-navy focus:bg-white focus:ring-2 focus:ring-navy/10 sm:text-base"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3.5 top-3.5 rounded-full p-1 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Venture Tabs */}
            <div className="mt-5 border-t border-neutral-100 pt-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-500">
                <Filter className="h-3.5 w-3.5" />
                <span>Filter by Automotive Venture:</span>
              </div>

              <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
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
                        'flex cursor-pointer flex-col items-start rounded-xl border p-3 text-left transition-all',
                        isActive
                          ? 'border-navy bg-navy text-white shadow-md ring-2 ring-navy/20'
                          : 'border-neutral-200 bg-neutral-50/60 text-neutral-700 hover:border-neutral-300 hover:bg-neutral-100/80',
                      )}
                    >
                      <div className="flex w-full items-center justify-between">
                        <Icon
                          className={cn('h-4 w-4', isActive ? 'text-brand-green' : 'text-neutral-500')}
                        />
                        {isActive && (
                          <span className="h-2 w-2 rounded-full bg-brand-green" />
                        )}
                      </div>
                      <span className="mt-2 text-xs font-bold leading-tight">{v.label}</span>
                      <span
                        className={cn(
                          'mt-0.5 text-[10px]',
                          isActive ? 'text-white/70' : 'text-neutral-500',
                        )}
                      >
                        {v.countText}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Region / State Pills */}
            <div className="mt-5 border-t border-neutral-100 pt-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-500">
                  <MapPin className="h-3.5 w-3.5 text-pin" />
                  <span>State / Regional Corridors:</span>
                </div>

                <button
                  type="button"
                  onClick={() => setOnlyUpcoming(!onlyUpcoming)}
                  className={cn(
                    'inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors',
                    onlyUpcoming
                      ? 'bg-amber-500 text-white shadow-xs'
                      : 'border border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100',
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
                        'cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all',
                        isSelected
                          ? 'bg-navy text-white shadow-sm ring-2 ring-navy/20'
                          : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200',
                      )}
                    >
                      {region}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Brand Filter Row */}
            <div className="mt-4 border-t border-neutral-100 pt-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-500">
                <Compass className="h-3.5 w-3.5 text-[#0b3a8c]" />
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
                        'cursor-pointer rounded-lg px-2.5 py-1 text-xs font-medium transition-colors',
                        isSelected
                          ? 'bg-[#0b3a8c] text-white shadow-xs'
                          : 'bg-neutral-50 border border-neutral-200 text-neutral-700 hover:bg-neutral-100',
                      )}
                    >
                      {brand}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Active Filters Summary Bar */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 pt-3 text-xs text-neutral-600">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-navy">
                  Found {filteredDealers.length} dealership
                  {filteredDealers.length === 1 ? '' : 's'}
                </span>

                {(searchQuery ||
                  activeVenture !== 'all' ||
                  activeRegion !== 'All Locations' ||
                  activeBrand !== 'All Brands' ||
                  onlyUpcoming) && (
                  <span className="text-neutral-500">with active filters</span>
                )}
              </div>

              {(searchQuery ||
                activeVenture !== 'all' ||
                activeRegion !== 'All Locations' ||
                activeBrand !== 'All Brands' ||
                onlyUpcoming) && (
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="flex items-center gap-1 font-semibold text-red-600 hover:underline"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Reset All Filters</span>
                </button>
              )}
            </div>
          </div>

          {/* Mobile View Toggle Switcher (List vs Map) */}
          <div className="mt-6 flex rounded-xl border border-neutral-200 bg-white p-1 shadow-xs lg:hidden">
            <button
              type="button"
              onClick={() => setMobileTab('list')}
              className={cn(
                'flex flex-1 items-center justify-center gap-2 rounded-lg py-2 text-xs font-bold transition-all',
                mobileTab === 'list'
                  ? 'bg-navy text-white shadow-sm'
                  : 'text-neutral-600 hover:text-navy',
              )}
            >
              <Building2 className="h-4 w-4" />
              <span>Dealership List ({filteredDealers.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileTab('map')}
              className={cn(
                'flex flex-1 items-center justify-center gap-2 rounded-lg py-2 text-xs font-bold transition-all',
                mobileTab === 'map'
                  ? 'bg-navy text-white shadow-sm'
                  : 'text-neutral-600 hover:text-navy',
              )}
            >
              <MapPin className="h-4 w-4 text-pin" />
              <span>Interactive Map & Details</span>
            </button>
          </div>

          {/* Main 2-Column Split Layout */}
          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Column: Dealership Cards List */}
            <div
              className={cn(
                'lg:col-span-7 xl:col-span-7',
                mobileTab === 'map' ? 'hidden lg:block' : 'block',
              )}
            >
              {filteredDealers.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-neutral-300 bg-white p-12 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-neutral-100 text-neutral-400">
                    <Search className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-navy">No dealerships found</h3>
                  <p className="mt-1.5 text-xs text-neutral-500">
                    We could not find any dealerships matching your current search criteria.
                  </p>
                  <button
                    type="button"
                    onClick={handleClearFilters}
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0b244d]"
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

                {/* Regional Support Help Card */}
                <div className="mt-5 rounded-2xl border border-white/40 bg-gradient-to-br from-[#0b2a5b] to-[#081733] p-5 text-white shadow-md">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-brand-green">
                      <Building2 className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold">Need Help Finding a Facility?</h4>
                      <p className="text-[11px] text-white/70">
                        Our central customer assistance desk can guide you.
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-white/10 pt-3 text-xs">
                    <a
                      href="tel:6202122112"
                      className="inline-flex items-center gap-2 rounded-full bg-brand-green px-4 py-2 font-bold text-navy hover:bg-[#25b550]"
                    >
                      <span>📞 Call 6202122112</span>
                    </a>
                    <a
                      href="mailto:info@arsimperial.com"
                      className="inline-flex items-center gap-2 rounded-full border border-white/30 px-4 py-2 font-medium text-white hover:bg-white/10"
                    >
                      <span>✉️ Email Central Desk</span>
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
