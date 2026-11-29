'use client'

import { useState } from 'react'
import { ChevronDown, HelpCircle } from 'lucide-react'
import { Eyebrow } from '@/components/ars/eyebrow'
import { cn } from '@/lib/utils'

const dealerFaqs = [
  {
    q: 'How do I book a test drive or showroom visit at an ARS dealership?',
    a: 'You can easily book a test drive by selecting your preferred dealership above and clicking "Book Visit", or by calling the dealership number directly. Our showroom executive will confirm your preferred model, date, and time, and can also arrange home doorstep test drives for select models.',
  },
  {
    q: 'Are sales, authorized service, and genuine spare parts available at the same facility?',
    a: 'Yes! Most ARS Imperial Landmark dealerships are full 3S facilities (Sales, Service, and Spares). This means you can purchase your vehicle, get scheduled warranty service, purchase original OEM spare parts, and access accident repair / paint booths under one roof.',
  },
  {
    q: 'Can I exchange my current car or bike at an ARS dealership?',
    a: 'Absolutely. All ARS dealerships feature dedicated pre-owned valuation desks. We provide transparent digital evaluations of your existing two-wheeler or four-wheeler and offer instant exchange bonuses toward the purchase of any new vehicle across our brands.',
  },
  {
    q: 'Do ARS dealerships provide on-spot vehicle financing and insurance renewals?',
    a: 'Yes, we have on-site partnerships with all major national banks, NBFCs, and leading general insurers. Customers benefit from competitive interest rates, low down payments, flexible loan tenures, and instant paperless loan approvals right inside the dealership.',
  },
  {
    q: 'Can I charge my electric vehicle (EV) at ARS dealerships?',
    a: 'Yes, our Komaki EV hubs, Altigreen commercial hubs, and flagship passenger car locations feature fast-charging facilities for customers. Select locations also offer battery swap assistance and EV health diagnostic checks.',
  },
  {
    q: 'Who can I contact if I need help finding or reaching a specific dealership?',
    a: 'You can reach our centralized customer support helpline directly at +91 6202122112 (Mon – Sat, 9:30 AM – 7:30 PM) or email info@arsimperial.com. Our team will happily connect you directly with the general manager or customer relation desk of your nearest showroom.',
  },
]

export function DealersFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="bg-[#f5f7f9] py-14 font-alt md:py-20">
      <div className="mx-auto max-w-[880px] px-6 md:px-8">
        <div className="text-center">
          <Eyebrow className="justify-center">Customer Questions</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold text-navy md:text-4xl">
            Dealership & Visit FAQs
          </h2>
          <p className="mt-3 text-sm text-neutral-600">
            Have questions before planning your showroom visit? Here are common answers.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {dealerFaqs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div
                key={faq.q}
                className="overflow-hidden rounded-xl border border-neutral-200/80 bg-white transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between p-5 text-left transition-colors hover:bg-neutral-50/70"
                  aria-expanded={isOpen}
                >
                  <span className="flex items-center gap-3 pr-4 text-sm font-bold text-navy sm:text-base">
                    <HelpCircle className="h-4 w-4 shrink-0 text-brand-green" />
                    <span>{faq.q}</span>
                  </span>
                  <ChevronDown
                    className={cn(
                      'h-5 w-5 shrink-0 text-neutral-400 transition-transform duration-200',
                      isOpen && 'rotate-180 text-navy',
                    )}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-neutral-100 px-5 pb-5 pt-3">
                    <p className="text-xs leading-relaxed text-neutral-600 sm:text-sm">
                      {faq.a}
                    </p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
