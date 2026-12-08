import { useEffect, useState } from 'react'
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  MapPin,
  CheckCircle2,
} from 'lucide-react'
import { trustStrip, contact } from '../data.js'

const AUTO_SLIDE_MS = 5000

const BANNERS = [
  {
    id: 'practical-training',
    tabLabel: '01 · 45 Days — ₹9,999/-',
    pill: 'Learn • Practice • Perform',
    eyebrow: 'For Lab Students & Freshers',
    titleLine1: 'PRACTICAL TRAINING',
    titleLine2: 'REAL EXPERIENCE',
    desc: 'Complete hands-on diagnostic lab workflow covering CBC Cell Counter, Biochemistry Analyzer, Sample Processing, Urine Analysis, Quality Control & Report Interpretation.',
    ctaLabel: 'Explore Modules',
    ctaHref: '#services',
    circleTop: '45 Days',
    circleMain: '₹9,999',
    circleBottom: 'Fee Only',
    image: '/images/banners/banner-1.jpg',
    imageAlt: 'Indian medical lab students performing practical diagnostic training',
    imageClass: 'object-cover object-right',
    caption: contact.shortLocation,
    gradient: 'from-[#072347] via-[#0A355E] to-[#0B7A83]',
  },
  {
    id: 'founder-mentorship',
    tabLabel: '02 · Founder & Mentorship',
    pill: 'Personal Daily Mentorship',
    eyebrow: 'MLT · DMLT · BSc MLT · B.Voc MLT',
    titleLine1: 'LEARN DIRECTLY FROM',
    titleLine2: 'OUR FOUNDER',
    desc: 'Every batch is personally mentored by our Founder & Lead Teacher with daily real patient sample handling, instrument practice, and interview preparation for freshers & job seekers.',
    ctaLabel: 'Meet Our Founder',
    ctaHref: '#about',
    circleTop: '100%',
    circleMain: 'PRACTICAL',
    circleBottom: 'Daily Lab',
    image: '/images/founder.jpg',
    imageAlt: 'Founder and Lead Teacher at MS Institute of Diagnostics',
    imageClass: 'object-cover object-top',
    caption: 'Founder & Lead Teacher · MSID',
    gradient: 'from-[#072347] via-[#0A3A63] to-[#0B7A83]',
  },
  {
    id: 'real-instruments',
    tabLabel: '03 · Real Lab Instruments',
    pill: 'Real-Time Instrument Exposure',
    eyebrow: 'Hands-On Equipment Mastery',
    titleLine1: 'MASTER CBC &',
    titleLine2: 'BIOCHEMISTRY',
    desc: 'Operate CBC Cell Counters, Biochemistry Analyzers, Liver/Kidney/Lipid Profiles, Complete Urine Analysis, ESR & Electrolytes — plus receive a Training Completion Certificate.',
    ctaLabel: 'Compare MSID vs Others',
    ctaHref: '#compare',
    circleTop: '6 Core',
    circleMain: 'MODULES',
    circleBottom: 'With QC',
    image: '/images/banners/banner-2.jpg',
    imageAlt: 'Automated CBC cell counter and biochemistry analyzers',
    imageClass: 'object-cover object-right',
    caption: 'Nizampet, Hyderabad · Real Analyzers',
    gradient: 'from-[#072347] via-[#09476E] to-[#0B7A83]',
  },
]

export default function VideoHero() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (paused) return
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % BANNERS.length)
    }, AUTO_SLIDE_MS)
    return () => clearInterval(timer)
  }, [paused, active])

  const prev = () => setActive((i) => (i - 1 + BANNERS.length) % BANNERS.length)
  const next = () => setActive((i) => (i + 1) % BANNERS.length)

  return (
    <section id="top" className="bg-white">
      {/* Full-Width Edge-to-Edge Auto-Sliding Banner Carousel */}
      <div
        className="relative w-full overflow-hidden border-b border-slate-200 bg-navy-950"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Smooth Horizontal Sliding Track */}
        <div
          className="flex transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
          style={{ transform: `translateX(-${active * 100}%)` }}
        >
          {BANNERS.map((b) => (
            <div
              key={b.id}
              className={`relative w-full shrink-0 overflow-hidden bg-gradient-to-br ${b.gradient} text-white`}
            >
              {/* Subtle geometric grid accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-10"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
                  backgroundSize: '42px 42px',
                }}
              />

              {/* Curved white cutout spanning right edge */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 hidden h-[132%] w-[45%] rounded-l-[55%] bg-white lg:block"
              />

              <div className="relative mx-auto grid min-h-[430px] max-w-[1440px] items-center gap-8 px-6 py-10 sm:px-14 lg:grid-cols-12 lg:px-20 lg:py-12">
                {/* Left Typography */}
                <div className="lg:col-span-6">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.18em] text-teal-100 ring-1 ring-white/25">
                    {b.pill}
                  </span>

                  <div className="mt-5">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-200 sm:text-sm">
                      {b.eyebrow}
                    </p>
                    <h1 className="mt-2 font-serif text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
                      {b.titleLine1}
                      <span className="mt-1 block text-gold-400">{b.titleLine2}</span>
                    </h1>
                  </div>

                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-teal-50/90 sm:text-base">
                    {b.desc}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <a
                      href={b.ctaHref}
                      className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-extrabold text-navy-900 shadow-lg transition hover:bg-gold-500 hover:text-navy-950"
                    >
                      {b.ctaLabel} <ArrowRight className="h-4 w-4" />
                    </a>
                    <a
                      href={`https://wa.me/${contact.whatsapp}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-bold text-white hover:text-gold-400"
                    >
                      <MessageCircle className="h-4 w-4 text-gold-400" /> {contact.displayPhone}
                    </a>
                  </div>
                </div>

                {/* Middle Circular Highlight Badge */}
                <div className="flex justify-center lg:col-span-2">
                  <div className="flex h-36 w-36 flex-col items-center justify-center rounded-full bg-white px-2 text-center text-navy-900 shadow-2xl ring-4 ring-gold-400/80">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-teal-600">
                      {b.circleTop}
                    </span>
                    <span
                      className={`font-serif font-extrabold tabular-nums text-navy-900 ${
                        b.circleMain.length > 7 ? 'text-xl' : 'text-3xl'
                      }`}
                    >
                      {b.circleMain}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
                      {b.circleBottom}
                    </span>
                  </div>
                </div>

                {/* Right Crisp Photo Frame on White Curve */}
                <div className="lg:col-span-4">
                  <div className="mx-auto max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl ring-4 ring-white/90">
                    <img
                      src={b.image}
                      alt={b.imageAlt}
                      className={`aspect-[16/11] w-full ${b.imageClass}`}
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-center gap-1.5 text-xs font-bold text-white lg:text-navy-900">
                    <MapPin className="h-3.5 w-3.5 text-gold-400 lg:text-teal-600" />
                    <span>{b.caption}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Left / Right Edge Carousel Arrows (spaced cleanly outside text) */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous banner"
          className="absolute left-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-navy-900 shadow-lg ring-1 ring-slate-200 transition hover:scale-105 hover:bg-navy-900 hover:text-white md:flex"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next banner"
          className="absolute right-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-navy-900 shadow-lg ring-1 ring-slate-200 transition hover:scale-105 hover:bg-navy-900 hover:text-white md:flex"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Bottom Clean Slide Tabs + Live Progress Bar */}
        <div className="border-t border-slate-100 bg-white px-4 py-3 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {BANNERS.map((b, i) => {
                const isActive = i === active
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setActive(i)}
                    className={`relative overflow-hidden rounded-full px-4 py-1.5 text-xs font-bold transition ${
                      isActive
                        ? 'bg-navy-900 text-white shadow-sm'
                        : 'bg-slate-50 text-slate-600 ring-1 ring-slate-200 hover:text-navy-900'
                    }`}
                  >
                    <span className="relative z-10">{b.tabLabel}</span>
                    {isActive && !paused && (
                      <span
                        key={`prog-${active}`}
                        className="animate-banner-progress absolute inset-x-0 bottom-0 h-0.5 bg-teal-400"
                      />
                    )}
                  </button>
                )
              })}
            </div>
            <div className="flex items-center gap-1.5 md:hidden">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous banner"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-50 text-navy-900 ring-1 ring-slate-200"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next banner"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-50 text-navy-900 ring-1 ring-slate-200"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Sleek Horizontal Quick Seat Reservation Strip */}
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-md shadow-navy-900/5 sm:px-6">
          {submitted ? (
            <div className="flex flex-wrap items-center justify-between gap-3 py-1">
              <div className="flex items-center gap-2.5 text-sm font-bold text-navy-900">
                <CheckCircle2 className="h-5 w-5 text-teal-600" />
                <span>Enquiry received! Our admissions team will contact you shortly.</span>
              </div>
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-teal-600 px-4 py-2 text-xs font-bold text-white"
              >
                <MessageCircle className="h-3.5 w-3.5" /> WhatsApp {contact.displayPhone}
              </a>
            </div>
          ) : (
            <form
              className="grid items-center gap-3 md:grid-cols-12"
              onSubmit={(e) => {
                e.preventDefault()
                setSubmitted(true)
              }}
            >
              <div className="md:col-span-3">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-teal-600">
                  45 Days · ₹9,999/-
                </p>
                <p className="font-serif text-sm font-extrabold text-navy-900">
                  Reserve Your Lab Seat
                </p>
              </div>
              <input
                required
                type="text"
                placeholder="Full Name"
                className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-navy-900 outline-none focus:border-teal-500 focus:bg-white md:col-span-3"
              />
              <input
                required
                type="tel"
                placeholder="Phone / WhatsApp"
                className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-navy-900 outline-none focus:border-teal-500 focus:bg-white md:col-span-2"
              />
              <select
                required
                defaultValue=""
                className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-700 outline-none focus:border-teal-500 focus:bg-white md:col-span-2"
              >
                <option value="" disabled>
                  Qualification
                </option>
                <option>MLT</option>
                <option>DMLT</option>
                <option>BSc MLT</option>
                <option>B.Voc MLT</option>
                <option>Fresher / Job Seeker</option>
              </select>
              <button
                type="submit"
                className="rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-navy-900 md:col-span-2"
              >
                Enquire Now
              </button>
            </form>
          )}
        </div>
      </div>

      {/* 5-Item Horizontal Trust Icon Strip */}
      <div className="mt-6 border-y border-slate-100 bg-white py-7">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center font-serif text-lg font-extrabold text-navy-900 sm:text-xl">
            MS Institute of Diagnostics — Practical Training You Can Trust
          </p>
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {trustStrip.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center justify-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 px-4 py-3 text-center transition hover:border-teal-200 hover:bg-teal-50/40"
              >
                <Icon className="h-9 w-9 shrink-0 rounded-[10px]" />
                <span className="text-left text-xs font-bold leading-snug text-navy-900">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
