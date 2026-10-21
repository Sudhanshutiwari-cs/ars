'use client'

import { useState } from 'react'
import { Calendar, CheckCircle2, MapPin, Phone, User, X } from 'lucide-react'
import type { Dealership } from '@/lib/dealers-data'

export function DealershipBookingModal({
  dealer,
  isOpen,
  onClose,
}: {
  dealer: Dealership | null
  isOpen: boolean
  onClose: () => void
}) {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    brand: dealer?.brands[0] || '',
    serviceType: 'Test Drive / Vehicle Viewing',
  })

  if (!isOpen || !dealer) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 600)
  }

  const handleReset = () => {
    setSubmitted(false)
    onClose()
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-navy/80 backdrop-blur-sm transition-opacity"
        onClick={handleReset}
        aria-hidden="true"
      />

      {/* Modal Dialog Card */}
      <div className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-white/20 bg-white p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={handleReset}
          aria-label="Close dialog"
          className="absolute right-4 top-4 rounded-full p-2 text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-700"
        >
          <X className="h-5 w-5" />
        </button>

        {submitted ? (
          <div className="py-8 text-center font-alt">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="mt-4 text-2xl font-bold text-navy">Visit Request Confirmed!</h3>
            <p className="mt-2 text-sm text-neutral-600">
              Thank you, <span className="font-semibold text-navy">{form.name || 'valued customer'}</span>.
              The sales team at <span className="font-semibold text-navy">{dealer.name}</span> has
              received your request and will call you on{' '}
              <span className="font-semibold text-navy">{form.phone}</span> shortly to finalize your
              appointment.
            </p>
            <div className="mt-6 rounded-xl bg-neutral-50 p-4 text-left text-xs text-neutral-600">
              <p className="font-semibold text-navy">Appointment Details:</p>
              <p className="mt-1">📍 {dealer.address}, {dealer.city}</p>
              <p className="mt-0.5">📞 Dealership Desk: {dealer.phone}</p>
              {form.date && <p className="mt-0.5">🗓️ Preferred Date: {form.date}</p>}
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="mt-6 inline-flex rounded-full bg-navy px-8 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#0b244d]"
            >
              Done
            </button>
          </div>
        ) : (
          <div>
            <div className="border-b border-neutral-100 pb-4">
              <span className="inline-block rounded-full bg-brand-green/20 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-800">
                {dealer.ventureName}
              </span>
              <h2
                id="booking-modal-title"
                className="mt-2 text-xl font-bold text-navy sm:text-2xl"
              >
                Book a Visit / Test Drive
              </h2>
              <div className="mt-1.5 flex items-start gap-1.5 text-xs text-neutral-600">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-pin" />
                <span>
                  {dealer.name} • {dealer.city}, {dealer.state}
                </span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4 font-alt">
              <div>
                <label className="block text-xs font-semibold text-navy">Your Full Name *</label>
                <div className="relative mt-1">
                  <User className="absolute left-3.5 top-3 h-4 w-4 text-neutral-400" />
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-neutral-200 py-2.5 pl-10 pr-4 text-sm text-navy outline-none transition-colors focus:border-navy focus:ring-1 focus:ring-navy"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-navy">Phone Number *</label>
                  <div className="relative mt-1">
                    <Phone className="absolute left-3.5 top-3 h-4 w-4 text-neutral-400" />
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="10-digit mobile"
                      className="w-full rounded-xl border border-neutral-200 py-2.5 pl-10 pr-4 text-sm text-navy outline-none transition-colors focus:border-navy focus:ring-1 focus:ring-navy"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-navy">Preferred Date</label>
                  <div className="relative mt-1">
                    <Calendar className="absolute left-3.5 top-3 h-4 w-4 text-neutral-400" />
                    <input
                      type="date"
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="w-full rounded-xl border border-neutral-200 py-2.5 pl-10 pr-4 text-sm text-navy outline-none transition-colors focus:border-navy focus:ring-1 focus:ring-navy"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-navy">
                  Purpose / Service Required
                </label>
                <select
                  value={form.serviceType}
                  onChange={(e) => setForm({ ...form, serviceType: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-sm text-navy outline-none transition-colors focus:border-navy focus:ring-1 focus:ring-navy"
                >
                  <option value="Test Drive / Vehicle Viewing">Test Drive / New Vehicle Consultation</option>
                  <option value="Vehicle Service & Maintenance">Vehicle Service Booking</option>
                  <option value="Exchange & Spot Finance">Used Car Exchange & Finance Evaluation</option>
                  <option value="Genuine Spare Parts & Accessories">Spare Parts & Accessories Inquiry</option>
                  <option value="Commercial Fleet Inquiry">Commercial / Corporate Fleet Inquiry</option>
                </select>
              </div>

              {dealer.brands.length > 0 && (
                <div>
                  <label className="block text-xs font-semibold text-navy">Brand of Interest</label>
                  <select
                    value={form.brand}
                    onChange={(e) => setForm({ ...form, brand: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-sm text-navy outline-none transition-colors focus:border-navy focus:ring-1 focus:ring-navy"
                  >
                    {dealer.brands.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <p className="text-[11px] text-neutral-500">
                🔒 Your contact details are kept strictly private and used solely by ARS Imperial Landmark
                dealership advisors to arrange your appointment.
              </p>

              <button
                type="submit"
                disabled={loading}
                className="mt-2 w-full rounded-xl bg-navy py-3 text-xs font-semibold uppercase tracking-wider text-white shadow-md transition-all hover:bg-[#0b244d] hover:shadow-lg disabled:opacity-75"
              >
                {loading ? 'Submitting Request...' : 'Confirm Appointment Request'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}
