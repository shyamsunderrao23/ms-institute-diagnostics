import { useEffect, useState } from 'react'
import { Menu, X, Phone, MapPin, MessageCircle } from 'lucide-react'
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

export function SectionHeading({ eyebrow, title, subtitle, light = false }) {
  return (
    <div className="reveal mx-auto max-w-2xl text-center">
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] ${
            light ? 'bg-white/10 text-teal-400 ring-1 ring-white/15' : 'bg-teal-50 text-teal-700 ring-1 ring-teal-200/70'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`mt-3 font-serif text-2xl font-extrabold leading-tight sm:text-3xl md:text-4xl ${
          light ? 'text-white' : 'text-navy-900'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-3 text-sm leading-relaxed sm:text-base ${light ? 'text-slate-300' : 'text-slate-500'}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Top white utility bar (matching reference UI) */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-3">
          <img src="/msid-logo.png" alt="MSID logo" className="h-9 w-auto sm:h-11" />
          <span className="hidden border-l border-slate-200 pl-3 text-[11px] font-bold uppercase leading-tight tracking-[0.15em] text-navy-900 sm:block">
            MS Institute
            <br />
            <span className="text-teal-600">of Diagnostics</span>
          </span>
        </a>

        <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-xs font-medium text-slate-600 md:flex">
          <MapPin className="h-3.5 w-3.5 text-teal-600" />
          <span>{contact.shortLocation}</span>
          <span className="mx-1 text-slate-300">|</span>
          <span className="font-semibold text-navy-900">45 Days Practical · ₹9,999/-</span>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${contact.phone.replace(/\s/g, '')}`}
            className="hidden items-center gap-1.5 rounded-full bg-teal-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-teal-700 sm:inline-flex"
          >
            <Phone className="h-3.5 w-3.5" /> {contact.displayPhone}
          </a>
          <a
            href="#courses"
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

      {/* Bottom brand navigation bar */}
      <div className="hidden bg-navy-900 lg:block">
        <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-6 py-2 lg:px-8">
          <div aria-hidden="true" />
          <ul className="flex items-center justify-center gap-1">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide text-slate-200 transition hover:bg-white/10 hover:text-white"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex justify-end">
            <a
              href={`https://wa.me/${contact.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1 text-xs font-bold text-navy-900 transition hover:bg-teal-50"
            >
              <MessageCircle className="h-3.5 w-3.5 text-teal-600" /> WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="border-t border-slate-100 bg-white px-5 pb-5 pt-2 lg:hidden">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-navy-900 hover:bg-teal-50"
            >
              {l.label}
            </a>
          ))}
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            <a
              href={`tel:${contact.phone.replace(/\s/g, '')}`}
              className="flex items-center justify-center gap-1.5 rounded-full bg-teal-600 py-2.5 text-xs font-semibold text-white"
            >
              <Phone className="h-3.5 w-3.5" /> Call Now
            </a>
            <a
              href={`https://wa.me/${contact.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-1.5 rounded-full bg-navy-900 py-2.5 text-xs font-semibold text-white"
            >
              <MessageCircle className="h-3.5 w-3.5 text-teal-400" /> WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
