'use client'

import Image from 'next/image'
import {
  Bike,
  Calendar,
  Car,
  Clock,
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
  Sparkles,
  Truck,
} from 'lucide-react'
import type { Dealership } from '@/lib/dealers-data'
import { cn } from '@/lib/utils'

interface DealerCardProps {
  dealer: Dealership
  isSelected: boolean
  distanceKm?: number
  onSelect: (dealer: Dealership) => void
  onBook: (dealer: Dealership) => void
}

export function DealerCard({
  dealer,
  isSelected,
  distanceKm,
  onSelect,
  onBook,
}: DealerCardProps) {
  const VentureIcon =
    dealer.category === 'cars' ? Car : dealer.category === 'two-wheeler' ? Bike : Truck

  const googleMapsDirectionsUrl =
    dealer.googleMapsUrl ||
    `https://www.google.com/maps/dir/?api=1&destination=${dealer.coordinates.lat},${dealer.coordinates.lng}&query=${encodeURIComponent(
      dealer.name + ' ' + dealer.address,
    )}`

  return (
    <div
      onClick={() => onSelect(dealer)}
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-2xl border bg-white font-alt transition-all duration-300',
        isSelected
          ? 'border-brand-green ring-2 ring-brand-green/30 shadow-xl'
          : 'border-neutral-200/80 shadow-[0_2px_12px_rgba(11,26,54,0.04)] hover:-translate-y-0.5 hover:border-neutral-300 hover:shadow-lg',
      )}
    >
      {/* Top Image Preview Banner */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-100 sm:aspect-[21/9]">
        <Image
          src={dealer.image}
          alt={dealer.name}
          fill
          sizes="(min-width: 1024px) 450px, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent"
        />

        {/* Top Floating Badges */}
        <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
          <span className="flex items-center gap-1.5 rounded-full bg-navy/90 px-3 py-1 text-[10px] font-semibold tracking-wider text-white backdrop-blur-sm">
            <VentureIcon className="h-3 w-3 text-brand-green" />
            <span>{dealer.ventureName}</span>
          </span>

          {dealer.isUpcoming ? (
            <span className="rounded-full bg-amber-500 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-xs">
              Upcoming
            </span>
          ) : (
            <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-semibold text-navy shadow-xs backdrop-blur-xs">
              {dealer.city}
            </span>
          )}
        </div>

        {/* Distance Badge if Geolocation enabled */}
        {distanceKm !== undefined && (
          <div className="absolute right-3 top-3">
            <span className="flex items-center gap-1 rounded-full bg-brand-green px-2.5 py-1 text-[11px] font-bold text-navy shadow-md">
              <Navigation className="h-3 w-3 fill-navy" />
              <span>{distanceKm} km away</span>
            </span>
          </div>
        )}

        {/* Bottom Brands Pill on Image */}
        <div className="absolute bottom-2.5 left-3 right-3 flex flex-wrap items-center gap-1">
          {dealer.brands.map((brand) => (
            <span
              key={brand}
              className="rounded-md bg-white/90 px-2 py-0.5 text-[10px] font-bold text-navy shadow-xs backdrop-blur-xs"
            >
              {brand}
            </span>
          ))}
          <span className="ml-auto text-[10px] font-medium text-white/80">
            {dealer.facilityType.split(' ')[0]}
          </span>
        </div>
      </div>

      {/* Main Content Info */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div>
          <h3 className="text-base font-bold text-navy transition-colors group-hover:text-[#0b3a8c] sm:text-lg">
            {dealer.name}
          </h3>
          <p className="mt-1 line-clamp-1 text-[12px] text-neutral-500">
            {dealer.tagline}
          </p>
        </div>

        {/* Address and Landmark */}
        <div className="mt-3.5 space-y-1.5 border-t border-neutral-100 pt-3 text-xs text-neutral-600">
          <div className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-pin" />
            <p className="line-clamp-2 leading-relaxed">
              {dealer.address}, <span className="font-semibold text-neutral-800">{dealer.city}</span>, {dealer.state} – {dealer.pincode}
            </p>
          </div>

          {dealer.landmark && (
            <p className="pl-5 text-[11px] text-neutral-500">
              Landmark: {dealer.landmark}
            </p>
          )}

          <div className="flex items-center gap-2 pt-1 text-neutral-600">
            <Clock className="h-3.5 w-3.5 shrink-0 text-neutral-400" />
            <span className="text-[11.5px]">{dealer.timings}</span>
          </div>
        </div>

        {/* Services Chips */}
        <div className="mt-3 flex flex-wrap gap-1">
          {dealer.services.slice(0, 3).map((service) => (
            <span
              key={service}
              className="rounded-full bg-neutral-100 px-2 py-0.5 text-[10px] font-medium text-neutral-600"
            >
              {service}
            </span>
          ))}
          {dealer.services.length > 3 && (
            <span className="rounded-full bg-neutral-100 px-1.5 py-0.5 text-[10px] font-medium text-neutral-500">
              +{dealer.services.length - 3} more
            </span>
          )}
        </div>

        {/* Action Buttons Bar */}
        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-neutral-100 pt-4">
          <a
            href={googleMapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-neutral-100 px-3 py-2 text-xs font-semibold text-neutral-800 transition-colors hover:bg-neutral-200"
          >
            <Navigation className="h-3.5 w-3.5 text-navy" />
            <span>Directions</span>
            <ExternalLink className="h-3 w-3 text-neutral-400" />
          </a>

          <a
            href={`tel:${dealer.phone.replace(/[^0-9]/g, '')}`}
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-neutral-200 px-3 py-2 text-xs font-semibold text-navy transition-colors hover:border-navy hover:bg-navy/5"
            title={`Call ${dealer.phone}`}
          >
            <Phone className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Call</span>
          </a>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onBook(dealer)
            }}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-navy px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#0b244d]"
          >
            <Calendar className="h-3.5 w-3.5 text-brand-green" />
            <span>Book Visit</span>
          </button>
        </div>
      </div>
    </div>
  )
}
