'use client'

import { useState } from 'react'
import Image from 'next/image'
import {
  Bike,
  Building2,
  Calendar,
  Car,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Share2,
  ShieldCheck,
  Truck,
} from 'lucide-react'
import type { Dealership } from '@/lib/dealers-data'

interface DealerSpotlightMapProps {
  dealer: Dealership | null
  distanceKm?: number
  onBook: (dealer: Dealership) => void
}

export function DealerSpotlightMap({
  dealer,
  distanceKm,
  onBook,
}: DealerSpotlightMapProps) {
  const [copied, setCopied] = useState(false)

  if (!dealer) {
    return (
      <div className="flex h-96 flex-col items-center justify-center rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 p-8 text-center font-alt text-neutral-500">
        <MapPin className="h-10 w-10 text-neutral-400" />
        <h3 className="mt-3 text-lg font-semibold text-navy">Select a Dealership</h3>
        <p className="mt-1 text-xs text-neutral-500">
          Click any dealership card from the list to view its interactive map, exact location, photos,
          and facility details.
        </p>
      </div>
    )
  }

  const VentureIcon =
    dealer.category === 'cars' ? Car : dealer.category === 'two-wheeler' ? Bike : Truck

  const googleMapsDirectionsUrl =
    dealer.googleMapsUrl ||
    `https://www.google.com/maps/dir/?api=1&destination=${dealer.coordinates.lat},${dealer.coordinates.lng}&query=${encodeURIComponent(
      dealer.name + ' ' + dealer.address,
    )}`

  const handleShare = async () => {
    const shareData = {
      title: `${dealer.name} - ARS Imperial Landmark`,
      text: `Visit ${dealer.name} at ${dealer.address}, ${dealer.city}. Phone: ${dealer.phone}`,
      url: window.location.href,
    }

    if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
      try {
        await navigator.share(shareData)
        return
      } catch {
        // Fallback to clipboard
      }
    }

    // Fallback: Copy address to clipboard
    try {
      await navigator.clipboard.writeText(
        `${dealer.name}\n${dealer.address}, ${dealer.city}, ${dealer.state} – ${dealer.pincode}\nPhone: ${dealer.phone}\nGoogle Maps: ${googleMapsDirectionsUrl}`,
      )
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      // ignore
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-neutral-200/90 bg-white font-alt shadow-lg">
      {/* Live Interactive Google Map Frame */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-100 sm:aspect-[2/1]">
        <iframe
          title={`Map location for ${dealer.name}`}
          src={`https://maps.google.com/maps?q=${dealer.coordinates.lat},${dealer.coordinates.lng}&hl=en&z=15&output=embed`}
          className="h-full w-full border-0"
          loading="lazy"
          allowFullScreen
        />

        {/* Floating Quick Action Overlay on Map */}
        <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between">
          <span className="pointer-events-auto rounded-full bg-navy/90 px-3 py-1 text-[11px] font-semibold text-white shadow-md backdrop-blur-sm">
            📍 {dealer.city}, {dealer.state}
          </span>

          <a
            href={googleMapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-navy shadow-lg transition-transform hover:scale-105"
          >
            <Navigation className="h-3.5 w-3.5 text-brand-green fill-brand-green" />
            <span>Open in Maps</span>
            <ExternalLink className="h-3 w-3 text-neutral-400" />
          </a>
        </div>
      </div>

      {/* Dealership Details */}
      <div className="p-5 sm:p-6">
        {/* Badges & Heading */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex items-center gap-1.5 rounded-full bg-navy px-3 py-1 text-[11px] font-semibold text-white">
              <VentureIcon className="h-3.5 w-3.5 text-brand-green" />
              <span>{dealer.ventureName}</span>
            </span>

            <span className="rounded-full bg-neutral-100 px-3 py-1 text-[11px] font-semibold text-neutral-700">
              {dealer.facilityType}
            </span>
          </div>

          {distanceKm !== undefined && (
            <span className="flex items-center gap-1 rounded-full bg-brand-green/20 px-3 py-1 text-xs font-bold text-emerald-800">
              <Navigation className="h-3 w-3 fill-emerald-800" />
              <span>{distanceKm} km away</span>
            </span>
          )}
        </div>

        <h3 className="mt-3 text-xl font-bold text-navy sm:text-2xl">
          {dealer.name}
        </h3>
        <p className="mt-1 text-xs text-neutral-600 sm:text-sm">
          {dealer.tagline}
        </p>

        {/* Brands Represented */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-semibold text-neutral-500">Brands:</span>
          {dealer.brands.map((b) => (
            <span
              key={b}
              className="rounded-lg bg-neutral-100 px-2.5 py-1 text-xs font-bold text-navy"
            >
              {b}
            </span>
          ))}
        </div>

        {/* Key Info Grid */}
        <div className="mt-5 space-y-3 rounded-xl bg-neutral-50 p-4 text-xs text-neutral-700 sm:text-[13px]">
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-pin" />
            <div>
              <p className="font-semibold text-navy">Showroom & Workshop Address:</p>
              <p className="mt-0.5 leading-relaxed">{dealer.address}</p>
              <p className="text-neutral-500">
                {dealer.city}, {dealer.state} – {dealer.pincode}
              </p>
              {dealer.landmark && (
                <p className="mt-0.5 text-neutral-500">Landmark: {dealer.landmark}</p>
              )}
            </div>
          </div>

          <div className="flex items-start gap-3 border-t border-neutral-200/60 pt-3">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-neutral-500" />
            <div>
              <p className="font-semibold text-navy">Working Hours:</p>
              <p className="mt-0.5">{dealer.timings}</p>
              {dealer.sundayTimings && (
                <p className="text-neutral-500">{dealer.sundayTimings}</p>
              )}
            </div>
          </div>

          <div className="flex items-start gap-3 border-t border-neutral-200/60 pt-3">
            <Phone className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            <div>
              <p className="font-semibold text-navy">Contact Numbers:</p>
              <div className="mt-0.5 flex flex-wrap gap-x-4 gap-y-1">
                <a
                  href={`tel:${dealer.phone.replace(/[^0-9]/g, '')}`}
                  className="font-medium text-[#0b3a8c] hover:underline"
                >
                  {dealer.phone} (Primary)
                </a>
                {dealer.altPhone && (
                  <a
                    href={`tel:${dealer.altPhone.replace(/[^0-9]/g, '')}`}
                    className="font-medium text-[#0b3a8c] hover:underline"
                  >
                    {dealer.altPhone}
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3 border-t border-neutral-200/60 pt-3">
            <Mail className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500" />
            <div>
              <p className="font-semibold text-navy">Email Desk:</p>
              <a
                href={`mailto:${dealer.email}`}
                className="mt-0.5 block font-medium text-[#0b3a8c] hover:underline"
              >
                {dealer.email}
              </a>
            </div>
          </div>
        </div>

        {/* Facilities & Services Offered */}
        <div className="mt-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Facilities & Services Available:
          </p>
          <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {dealer.services.map((service) => (
              <li
                key={service}
                className="flex items-center gap-2 text-xs font-medium text-neutral-700"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-brand-green" />
                <span>{service}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-neutral-100 pt-5">
          <a
            href={googleMapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-navy px-4 py-3 text-xs font-semibold uppercase tracking-wider text-white shadow-md transition-all hover:bg-[#0b244d] hover:shadow-lg"
          >
            <Navigation className="h-4 w-4 text-brand-green fill-brand-green" />
            <span>Get Directions</span>
          </a>

          <button
            type="button"
            onClick={() => onBook(dealer)}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand-green px-4 py-3 text-xs font-semibold uppercase tracking-wider text-navy shadow-md transition-all hover:bg-[#25b550] hover:shadow-lg"
          >
            <Calendar className="h-4 w-4" />
            <span>Book Visit</span>
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="flex items-center justify-center rounded-xl border border-neutral-200 p-3 text-neutral-600 transition-colors hover:border-navy hover:bg-neutral-50 hover:text-navy"
            title="Share or copy address"
          >
            {copied ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            ) : (
              <Share2 className="h-4 w-4" />
            )}
            <span className="sr-only">Share address</span>
          </button>
        </div>

        {copied && (
          <p className="mt-2 text-center text-[11px] font-semibold text-emerald-600">
            ✓ Dealership address & details copied to clipboard!
          </p>
        )}
      </div>
    </div>
  )
}
