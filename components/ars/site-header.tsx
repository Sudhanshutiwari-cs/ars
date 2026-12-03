'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowRight, Bike, Car, ChevronDown, Menu, Phone, Truck, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const navLinks = [
  { label: 'Home', href: '/', route: '/' },
  { label: 'About Us', href: '/about', route: '/about' },
  { label: 'Ventures', href: '/#business', route: '/commercial-mobility', dropdown: true },
  { label: 'Dealer Locator', href: '/dealer-locator', route: '/dealer-locator' },
  { label: 'Gallery', href: '/gallery', route: '/gallery' },
  { label: 'Careers', href: '/careers', route: '/careers' },
  { label: 'Blogs', href: '/blog', route: '/blog' },
  { label: 'Contact Us', href: '/contact', route: '/contact' },
]

const ventureItems = [
  {
    name: 'ARS MotoCorp',
    subtitle: 'Two-Wheeler & EV Mobility',
    href: '/ars-motocorp',
    icon: Bike,
  },
  {
    name: 'Commercial',
    subtitle: 'ARS Commercial Mobility',
    href: '/commercial-mobility',
    icon: Truck,
  },
  {
    name: 'Global Automobiles',
    subtitle: 'ARS Global Automotive',
    href: '/global-automotive',
    icon: Car,
  },
]

export function Logo({ size = 'md' }: { size?: 'md' | 'lg' }) {
  return (
    <Link
      href="/"
      className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap sm:gap-3.5"
      aria-label="ARS Imperial Landmark home"
    >
      <Image
        src="https://res.cloudinary.com/df01whs60/image/upload/v1791686790/Intense_Monochrome_Wolf_Emblem_lxin4e.png"
        alt=""
        width={60}
        height={60}
        className={cn(
          'shrink-0 rounded-md object-cover mix-blend-screen transition-transform duration-300 group-hover:scale-105',
          size === 'lg'
            ? 'h-14 w-14 sm:h-16 sm:w-16'
            : 'h-10 w-10 sm:h-12 sm:w-12 xl:h-[52px] xl:w-[52px]',
        )}
        priority
      />
      {size === 'md' && (
        <span
          aria-hidden="true"
          className="hidden h-8 w-px shrink-0 bg-white/30 sm:block xl:h-9"
        />
      )}
      <span className="flex flex-col leading-none text-white">
        <span className="text-xl font-normal tracking-[0.12em] sm:text-2xl xl:text-[26px]">
          ARS
        </span>
        <span className="mt-1 text-[8px] font-normal tracking-[0.2em] text-white/90 sm:text-[9px] sm:tracking-[0.24em] xl:text-[9.5px]">
          IMPERIAL LANDMARK
        </span>
      </span>
    </Link>
  )
}

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [venturesOpen, setVenturesOpen] = useState(false)
  const [mobileVenturesOpen, setMobileVenturesOpen] = useState(true)
  const dropdownRef = useRef<HTMLLIElement>(null)
  const pathname = usePathname()
  const isVentureActive = [
    '/commercial-mobility',
    '/global-automotive',
    '/global-automobiles',
    '/ars-motocorp',
    '/motocorp',
  ].includes(pathname)

  const links = navLinks.map((link) => ({
    ...link,
    active: link.dropdown
      ? isVentureActive
      : link.route === '/'
        ? pathname === '/'
        : pathname.startsWith(link.route),
  }))

  useEffect(() => {
    setVenturesOpen(false)
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setVenturesOpen(false)
      }
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setVenturesOpen(false)
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy/95 shadow-sm backdrop-blur-md transition-all">
      <div className="mx-auto flex w-full max-w-[1380px] items-center justify-between gap-4 px-4 py-2.5 sm:px-6 sm:py-3 md:px-8 xl:gap-6 xl:px-10 2xl:px-12">
        <Logo />

        {/* Desktop Primary Navigation (1280px+ so 8 links never squeeze or wrap) */}
        <nav aria-label="Primary" className="hidden min-w-0 xl:block">
          <ul className="flex items-center gap-5 2xl:gap-7">
            {links.map((link) => {
              if (link.dropdown) {
                return (
                  <li
                    key={link.label}
                    ref={dropdownRef}
                    className="relative shrink-0"
                    onMouseEnter={() => setVenturesOpen(true)}
                    onMouseLeave={() => setVenturesOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setVenturesOpen((v) => !v)}
                      aria-expanded={venturesOpen}
                      aria-haspopup="true"
                      className={cn(
                        'group relative flex cursor-pointer items-center gap-1 whitespace-nowrap py-2 font-alt text-[13px] font-medium uppercase tracking-[0.08em] text-white/90 transition-colors hover:text-white 2xl:tracking-[0.1em]',
                        (link.active || venturesOpen) && 'text-white',
                      )}
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={cn(
                          'h-3.5 w-3.5 shrink-0 text-white/70 transition-transform duration-200 group-hover:text-white',
                          venturesOpen && 'rotate-180 text-brand-green',
                        )}
                        aria-hidden="true"
                      />
                      <span
                        aria-hidden="true"
                        className={cn(
                          'absolute bottom-0 left-0 right-0 h-0.5 bg-brand-green transition-transform',
                          link.active || venturesOpen
                            ? 'scale-x-100'
                            : 'scale-x-0 group-hover:scale-x-100',
                        )}
                      />
                    </button>

                    <div
                      className={cn(
                        'absolute left-0 top-full z-50 pt-2 transition-all duration-200',
                        venturesOpen
                          ? 'pointer-events-auto visible translate-y-0 opacity-100'
                          : 'pointer-events-none invisible -translate-y-1 opacity-0',
                      )}
                    >
                      <div className="w-72 overflow-hidden rounded-2xl border border-white/15 bg-[#081733] p-2 shadow-2xl backdrop-blur-xl">
                        <div className="space-y-1">
                          {ventureItems.map((item) => (
                            <Link
                              key={item.name}
                              href={item.href}
                              onClick={() => setVenturesOpen(false)}
                              className="group/item flex items-center gap-3.5 rounded-xl px-3.5 py-2.5 transition-colors hover:bg-white/10"
                            >
                              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-brand-green transition-colors group-hover/item:bg-brand-green group-hover/item:text-navy">
                                <item.icon className="h-5 w-5" aria-hidden="true" />
                              </div>
                              <div className="flex flex-col text-left">
                                <span className="text-[13px] font-medium tracking-wide text-white transition-colors group-hover/item:text-brand-green">
                                  {item.name}
                                </span>
                                <span className="text-[10px] tracking-normal text-white/60">
                                  {item.subtitle}
                                </span>
                              </div>
                            </Link>
                          ))}
                        </div>

                        <div className="mt-1 border-t border-white/10 pt-1">
                          <Link
                            href="/#business"
                            onClick={() => setVenturesOpen(false)}
                            className="flex items-center justify-between rounded-xl px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-white/70 transition-colors hover:bg-white/5 hover:text-white"
                          >
                            <span>All Ventures</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </li>
                )
              }

              return (
                <li key={link.label} className="shrink-0">
                  <Link
                    href={link.href}
                    aria-current={link.active ? 'page' : undefined}
                    className={cn(
                      'group relative flex items-center whitespace-nowrap py-2 font-alt text-[13px] font-medium uppercase tracking-[0.08em] text-white/90 transition-colors hover:text-white 2xl:tracking-[0.1em]',
                      link.active && 'text-white',
                    )}
                  >
                    <span>{link.label}</span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute bottom-0 left-0 right-0 h-0.5 bg-brand-green transition-transform',
                        link.active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                      )}
                    />
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Right Actions: Phone CTA + Mobile/Tablet Menu Toggle */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <a
            href="tel:6202122112"
            className="group hidden shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full border border-white/30 bg-white/5 py-1.5 pl-3.5 pr-1.5 text-white transition-all hover:border-brand-green hover:bg-white/10 md:flex xl:gap-3 xl:py-2 xl:pl-4 xl:pr-2"
          >
            <Phone
              className="h-4 w-4 shrink-0 text-brand-green transition-transform group-hover:scale-110"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span className="flex flex-col leading-tight">
              <span className="text-[7.5px] uppercase tracking-[0.14em] text-white/70 xl:text-[8px]">
                Call us
              </span>
              <span className="text-[13px] font-semibold tracking-wider text-white xl:text-sm">
                6202122112
              </span>
            </span>
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-colors group-hover:bg-brand-green group-hover:text-navy xl:h-8 xl:w-8">
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 xl:h-4 xl:w-4"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </span>
          </a>

          <a
            href="tel:6202122112"
            aria-label="Call 6202122112"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/5 text-brand-green transition-colors hover:bg-white/15 md:hidden"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl text-white transition-colors hover:bg-white/10 xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label="Toggle navigation menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Responsive Drawer Navigation (< 1280px) */}
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="max-h-[calc(100vh-4.5rem)] overflow-y-auto overscroll-contain border-t border-white/10 bg-[#071326] px-5 py-4 shadow-2xl xl:hidden"
        >
          <ul className="mx-auto flex max-w-[1380px] flex-col divide-y divide-white/5 sm:px-1">
            {links.map((link) => {
              if (link.dropdown) {
                return (
                  <li key={link.label} className="py-1">
                    <button
                      type="button"
                      onClick={() => setMobileVenturesOpen((v) => !v)}
                      className="flex w-full cursor-pointer items-center justify-between py-2.5 text-xs font-semibold uppercase tracking-wider text-white"
                      aria-expanded={mobileVenturesOpen}
                    >
                      <span className={cn(link.active && 'text-brand-green')}>{link.label}</span>
                      <ChevronDown
                        className={cn(
                          'h-4 w-4 text-white/60 transition-transform duration-200',
                          mobileVenturesOpen && 'rotate-180 text-brand-green',
                        )}
                        aria-hidden="true"
                      />
                    </button>
                    {mobileVenturesOpen && (
                      <div className="mb-2 space-y-1.5 rounded-xl bg-white/5 p-2 pl-3">
                        {ventureItems.map((item) => (
                          <Link
                            key={item.name}
                            href={item.href}
                            onClick={() => setOpen(false)}
                            className="flex items-center gap-3 rounded-lg px-2.5 py-2 text-xs text-white/85 transition-colors hover:bg-white/10 hover:text-white"
                          >
                            <item.icon className="h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />
                            <div className="flex flex-col text-left">
                              <span className="font-medium text-white">{item.name}</span>
                              <span className="text-[10px] text-white/60">{item.subtitle}</span>
                            </div>
                          </Link>
                        ))}
                        <Link
                          href="/#business"
                          onClick={() => setOpen(false)}
                          className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-brand-green hover:underline"
                        >
                          <span>All Ventures Overview</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    )}
                  </li>
                )
              }

              return (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={link.active ? 'page' : undefined}
                    className={cn(
                      'flex items-center justify-between py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors hover:text-white',
                      link.active ? 'font-bold text-brand-green' : 'text-white/90',
                    )}
                  >
                    <span>{link.label}</span>
                    {link.active && (
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>

          {/* Prominent Mobile Call Button */}
          <div className="mx-auto mt-4 max-w-[1380px] border-t border-white/10 pt-4 sm:px-1 md:hidden">
            <a
              href="tel:6202122112"
              className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-brand-green py-3 text-xs font-bold uppercase tracking-wider text-navy shadow-md transition-all hover:bg-[#25b550]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call Helpline: 6202122112</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
