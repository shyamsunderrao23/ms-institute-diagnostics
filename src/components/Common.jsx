import { useEffect, useState } from 'react'
import { Menu, X, Phone } from 'lucide-react'
import { WhatsAppIcon } from './BrandIcons.jsx'
import { navLinks, contact } from '../data.js'

export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.08 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

export function PulseLine({ className = '' }) {
  return (
    <svg viewBox="0 0 300 30" className={className} fill="none" aria-hidden="true">
      <path
        className="pulse-line"
        d="M0 15 H120 L130 4 L140 26 L150 2 L160 28 L170 15 H300"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function SectionHeading({ title, light = false }) {
  return (
    <div className="reveal mx-auto max-w-2xl text-center">
      <h2
        className={`font-serif text-2xl font-extrabold leading-tight sm:text-3xl md:text-4xl ${
          light ? 'text-white' : 'text-navy-900'
        }`}
      >
        {title}
      </h2>
    </div>
  )
}

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 shadow-sm backdrop-blur-md">
      {/* Single sleek header bar: Logo | Centered Menu Items | Call & Enroll CTAs */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a href="#top" className="flex shrink-0 items-center gap-3">
          <img src="/msid-logo.png" alt="MSID logo" className="h-9 w-auto sm:h-11" />
          <span className="hidden border-l border-slate-200 pl-3 text-[11px] font-bold uppercase leading-tight tracking-[0.15em] text-navy-900 xl:block">
            MS Institute
            <br />
            <span className="text-teal-600">of Diagnostics</span>
          </span>
        </a>

        {/* Centered navigation menu items */}
        <ul className="hidden items-center justify-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-3 py-1.5 text-sm font-semibold text-navy-900 transition hover:bg-teal-50 hover:text-teal-700"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={`tel:${contact.phone.replace(/\s/g, '')}`}
            className="hidden items-center gap-1.5 rounded-full bg-teal-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-teal-700 sm:inline-flex"
          >
            <Phone className="h-3.5 w-3.5" /> {contact.displayPhone}
          </a>
          <a
            href="#contact"
            className="hidden items-center gap-1.5 rounded-full bg-gold-500 px-4 py-2 text-xs font-bold text-navy-950 shadow-sm transition hover:bg-gold-400 sm:inline-flex"
          >
            Enroll Now
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="rounded-lg p-2 text-navy-900 hover:bg-teal-50 lg:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile backdrop overlay (click outside to close smoothly) */}
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`absolute left-0 right-0 top-full z-40 h-screen bg-navy-950/25 backdrop-blur-[1px] transition-opacity lg:hidden ${
          open
            ? 'pointer-events-auto opacity-100 duration-300 ease-out'
            : 'pointer-events-none opacity-0 duration-500 ease-in-out'
        }`}
      />

      {/* Mobile floating overlay drawer — never pushes banner down; opens smoothly, closes slowly */}
      <div
        aria-hidden={!open}
        className={`absolute left-0 right-0 top-full z-50 grid overflow-hidden border-t border-slate-100 bg-white/98 shadow-xl backdrop-blur-md transition-all lg:hidden ${
          open
            ? 'pointer-events-auto grid-rows-[1fr] translate-y-0 opacity-100 duration-300 ease-out'
            : 'pointer-events-none grid-rows-[0fr] -translate-y-2 opacity-0 duration-500 ease-in-out'
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-5 pb-5 pt-2">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-navy-900 transition hover:bg-teal-50"
              >
                {l.label}
              </a>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <a
                href={`tel:${contact.phone.replace(/\s/g, '')}`}
                tabIndex={open ? 0 : -1}
                className="flex items-center justify-center gap-1.5 rounded-full bg-teal-600 py-2.5 text-xs font-semibold text-white"
              >
                <Phone className="h-3.5 w-3.5" /> Call Now
              </a>
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                tabIndex={open ? 0 : -1}
                className="flex items-center justify-center gap-1.5 rounded-full bg-navy-900 py-2.5 text-xs font-semibold text-white"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export function FloatingWhatsApp() {
  return (
    <a
      href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
        'Hello MSID! I would like to know more about the 45 Days Practical MLT Training Program.',
      )}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with MSID on WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full bg-[#25D366] p-3.5 text-white shadow-[0_10px_28px_rgba(37,211,102,0.45)] ring-4 ring-white/90 transition duration-300 hover:scale-105 hover:bg-[#1FB858] sm:px-5 sm:py-3.5"
    >
      <WhatsAppIcon className="h-6 w-6 shrink-0 text-white" />
      <span className="hidden text-sm font-bold tracking-tight sm:inline">WhatsApp Us</span>
    </a>
  )
}
