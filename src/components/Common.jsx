import { useEffect, useState } from 'react'
import { Menu, X, Phone, ChevronRight } from 'lucide-react'
import { WhatsAppIcon } from './BrandIcons.jsx'
import { navLinks, contact } from '../data.js'

export function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal'))

    // Assign gentle stagger delays to sibling .reveal cards inside the same container
    const parentCounts = new WeakMap()
    els.forEach((el) => {
      const parent = el.parentElement
      if (!parent) return
      const idx = parentCounts.get(parent) || 0
      parentCounts.set(parent, idx + 1)
      if (!el.style.transitionDelay && idx > 0) {
        el.style.transitionDelay = `${Math.min(idx * 110, 550)}ms`
      }
    })

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.06, rootMargin: '0px 0px -40px 0px' },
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

export function SectionHeading({ title, line2, accent, light = false }) {
  // Fallback: if no explicit accent is passed, italicize the final word automatically
  let displayTitle = title
  let displayLine2 = line2
  let displayAccent = accent

  if (!displayAccent && !displayLine2 && typeof title === 'string') {
    const parts = title.trim().split(' ')
    if (parts.length > 1) {
      displayAccent = `${parts.pop()}.`
      displayTitle = parts.join(' ')
    }
  }

  return (
    <div className="reveal mx-auto max-w-2xl text-center">
      <h2
        className={`font-serif text-3xl font-bold leading-tight sm:text-4xl lg:text-[2.75rem] ${
          light ? 'text-white' : 'text-[#18446E]'
        }`}
      >
        {displayTitle}
        {(displayLine2 || displayAccent) && (
          <span
            className={`mt-0.5 block font-semibold ${light ? 'text-white' : 'text-navy-950'}`}
          >
            {displayLine2 ? `${displayLine2} ` : ''}
            {displayAccent && (
              <span
                className={`font-medium italic ${light ? 'text-[#E5C158]' : 'text-navy-900'}`}
                style={{ fontFamily: 'var(--font-editorial)' }}
              >
                {displayAccent}
              </span>
            )}
          </span>
        )}
      </h2>
    </div>
  )
}

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed left-0 right-0 top-4 z-50 px-4 sm:px-6 lg:px-8">
      {/* Floating Frosted Pill Header (matching editorial reference UI) */}
      <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full border border-white/60 bg-white/92 px-5 py-2.5 shadow-[0_12px_36px_rgba(4,26,54,0.18)] backdrop-blur-md sm:px-7">
        <a href="#top" className="flex shrink-0 items-center gap-3">
          <img src="/msid-logo.png" alt="MSID logo" className="h-10 w-auto sm:h-12" />
          <span className="border-l border-slate-300/90 pl-3 text-[11px] font-bold uppercase leading-[1.2] tracking-[0.16em] text-navy-900 sm:text-xs">
            MS INSTITUTE
            <br />
            <span className="text-teal-600">OF DIAGNOSTICS</span>
          </span>
        </a>

        {/* Centered clean navigation menu items */}
        <ul className="hidden items-center justify-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-4 py-2 text-base font-semibold text-navy-900/90 transition hover:bg-navy-900/5 hover:text-navy-950 xl:text-[17px]"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href="#contact"
            className="group hidden items-center gap-3 rounded-full bg-gradient-to-r from-[#26A6B5] via-[#0C7E87] to-[#0B3A5B] py-1.5 pl-5 pr-1.5 text-sm font-semibold text-white shadow-md transition duration-300 hover:shadow-lg hover:brightness-110 sm:inline-flex"
          >
            <span>Enroll Now</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-navy-950 transition-transform duration-300 group-hover:translate-x-0.5">
              <ChevronRight className="h-4 w-4 stroke-[2.5]" />
            </span>
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="rounded-full p-2 text-navy-900 hover:bg-slate-100 lg:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile backdrop overlay (click outside to close smoothly) */}
        <div
          aria-hidden="true"
          onClick={() => setOpen(false)}
          className={`fixed inset-0 -z-10 bg-navy-950/30 backdrop-blur-[1px] transition-opacity lg:hidden ${
            open
              ? 'pointer-events-auto opacity-100 duration-300 ease-out'
              : 'pointer-events-none opacity-0 duration-500 ease-in-out'
          }`}
        />

        {/* Mobile floating overlay drawer — never pushes banner down; opens smoothly, closes slowly */}
        <div
          aria-hidden={!open}
          className={`absolute left-0 right-0 top-[calc(100%+10px)] z-50 grid overflow-hidden rounded-3xl border border-slate-200/80 bg-white/98 shadow-2xl backdrop-blur-md transition-all lg:hidden ${
            open
              ? 'pointer-events-auto grid-rows-[1fr] translate-y-0 opacity-100 duration-300 ease-out'
              : 'pointer-events-none grid-rows-[0fr] -translate-y-2 opacity-0 duration-500 ease-in-out'
          }`}
        >
          <div className="overflow-hidden">
            <div className="px-5 pb-5 pt-3">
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
