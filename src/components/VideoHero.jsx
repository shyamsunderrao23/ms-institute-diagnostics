import { useEffect, useState } from 'react'
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Phone,
  CheckCircle2,
} from 'lucide-react'
import { heroBanners, trustStrip, contact } from '../data.js'

const AUTO_SLIDE_MS = 4500

export default function VideoHero() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (paused) return
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % heroBanners.length)
    }, AUTO_SLIDE_MS)
    return () => clearInterval(timer)
  }, [paused, active])

  const prev = () => setActive((i) => (i - 1 + heroBanners.length) % heroBanners.length)
  const next = () => setActive((i) => (i + 1) % heroBanners.length)
  const slide = heroBanners[active]

  return (
    <section id="top" className="bg-white">
      {/* Full-Width Auto-Sliding Smooth Banner Carousel (zero white shade overlay) */}
      <div
        className="relative overflow-hidden bg-slate-100"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Smooth horizontal sliding banner track */}
        <div
          className="absolute inset-0 flex transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
          style={{ transform: `translateX(-${active * 100}%)` }}
        >
          {heroBanners.map((b, i) => (
            <div key={b.id} className="relative h-full w-full shrink-0 overflow-hidden">
              <img
                src={b.bannerImage}
                alt={b.bannerAlt}
                className={`h-full w-full object-cover object-center transition-transform duration-[4500ms] ease-out ${
                  i === active ? 'scale-105' : 'scale-100'
                }`}
              />
            </div>
          ))}
        </div>

        {/* Clean white fade on the left side only for crisp text readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-[65%] bg-gradient-to-r from-white/95 via-white/75 to-transparent lg:w-[52%]"
        />

        {/* Left / Right carousel arrows on edges */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous banner"
          className="absolute left-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-navy-900 shadow-lg ring-1 ring-slate-200 transition hover:scale-105 hover:bg-navy-900 hover:text-white xl:flex"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next banner"
          className="absolute right-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-navy-900 shadow-lg ring-1 ring-slate-200 transition hover:scale-105 hover:bg-navy-900 hover:text-white xl:flex"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="grid min-h-[440px] items-center gap-8 lg:grid-cols-12">
            {/* Left: Animated Banner Copy & CTAs */}
            <div key={slide.id} className="animate-slide-in lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-teal-700 shadow-sm ring-1 ring-teal-200/80">
                <span className="h-2 w-2 rounded-full bg-teal-600" />
                {slide.eyebrow}
              </span>

              <h1 className="mt-4 font-serif text-3xl font-extrabold leading-[1.13] text-navy-900 drop-shadow-[0_1px_12px_rgba(255,255,255,0.85)] sm:text-4xl lg:text-[2.85rem]">
                {slide.titleStart}{' '}
                <span className="text-teal-700">{slide.titleHighlight}</span>
              </h1>

              <p className="mt-4 max-w-lg text-sm font-semibold leading-relaxed text-navy-900/90 drop-shadow-[0_1px_10px_rgba(255,255,255,0.9)] sm:text-base">
                {slide.subtitle}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {slide.chips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-lg bg-navy-900 px-3 py-1 text-xs font-semibold text-white shadow-sm"
                  >
                    {chip}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={slide.ctaHref}
                  className="group inline-flex items-center gap-2 rounded-full bg-teal-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-600/30 transition hover:bg-navy-900"
                >
                  {slide.ctaText}
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </a>
                <a
                  href={`https://wa.me/${contact.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-3 text-sm font-bold text-navy-900 shadow-md ring-1 ring-slate-200 transition hover:border-teal-500 hover:text-teal-700"
                >
                  <MessageCircle className="h-4 w-4 text-teal-600" /> {contact.displayPhone}
                </a>
              </div>

              {/* Smooth Banner Switcher Pills with Live Auto-Progress Indicator */}
              <div className="mt-8 flex flex-wrap items-center gap-2">
                {heroBanners.map((b, i) => {
                  const isActive = i === active
                  return (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setActive(i)}
                      className={`relative overflow-hidden rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                        isActive
                          ? 'bg-navy-900 text-white shadow-md'
                          : 'bg-white/95 text-navy-900 shadow-sm ring-1 ring-slate-200 hover:bg-white'
                      }`}
                    >
                      <span className="relative z-10">
                        0{i + 1} · {b.tabLabel}
                      </span>
                      {isActive && !paused && (
                        <span
                          key={`prog-${active}`}
                          className="animate-banner-progress absolute inset-x-0 bottom-0 h-0.5 bg-teal-400"
                        />
                      )}
                    </button>
                  )
                })}
                <div className="ml-auto flex items-center gap-1.5 xl:hidden">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous banner"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-navy-900 shadow-sm ring-1 ring-slate-200"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next banner"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-navy-900 shadow-sm ring-1 ring-slate-200"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Middle Spacer so the generated lab photography breathes visibly */}
            <div className="hidden lg:col-span-2 lg:block" aria-hidden="true" />

            {/* Right: Floating Quick Enquiry Card */}
            <div className="lg:col-span-4">
              <div className="rounded-3xl bg-white p-6 shadow-2xl shadow-navy-900/20 ring-1 ring-slate-200/80">
                <div className="text-center">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal-600">
                    45 Days Practical Batch
                  </p>
                  <h2 className="mt-1 font-serif text-lg font-extrabold text-navy-900">
                    Reserve Your Lab Seat
                  </h2>
                </div>

                {submitted ? (
                  <div className="mt-5 rounded-2xl bg-teal-50 p-5 text-center ring-1 ring-teal-200">
                    <CheckCircle2 className="mx-auto h-9 w-9 text-teal-600" />
                    <p className="mt-2 font-serif text-base font-bold text-navy-900">
                      Enquiry Received!
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      Our team will call you shortly. You can also reach us directly on WhatsApp.
                    </p>
                    <a
                      href={`https://wa.me/${contact.whatsapp}`}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-teal-600 px-4 py-2 text-xs font-semibold text-white"
                    >
                      <MessageCircle className="h-3.5 w-3.5" /> WhatsApp {contact.displayPhone}
                    </a>
                  </div>
                ) : (
                  <form
                    className="mt-4 space-y-3"
                    onSubmit={(e) => {
                      e.preventDefault()
                      setSubmitted(true)
                    }}
                  >
                    <input
                      required
                      type="text"
                      placeholder="Your Full Name"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-navy-900 outline-none transition focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-100"
                    />
                    <input
                      required
                      type="tel"
                      placeholder="Phone / WhatsApp Number"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-navy-900 outline-none transition focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-100"
                    />
                    <select
                      required
                      defaultValue=""
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-700 outline-none transition focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-100"
                    >
                      <option value="" disabled>
                        Select Qualification
                      </option>
                      <option>MLT</option>
                      <option>DMLT</option>
                      <option>BSc MLT</option>
                      <option>B.Voc MLT</option>
                      <option>Fresher / Job Seeker</option>
                    </select>
                    <button
                      type="submit"
                      className="w-full rounded-xl bg-teal-600 py-3 text-sm font-bold text-white shadow-md shadow-teal-600/25 transition hover:bg-navy-900"
                    >
                      Get Batch Details — ₹9,999/-
                    </button>
                  </form>
                )}

                <div className="mt-3.5 flex items-center justify-center gap-2 text-xs text-slate-500">
                  <Phone className="h-3.5 w-3.5 text-teal-600" />
                  <span>Direct Call / WhatsApp:</span>
                  <a
                    href={`tel:${contact.phone.replace(/\s/g, '')}`}
                    className="font-bold text-navy-900 hover:text-teal-600"
                  >
                    {contact.displayPhone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5-Item Horizontal Trust Icon Strip */}
      <div className="border-b border-slate-100 bg-white py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center font-serif text-lg font-extrabold text-navy-900 sm:text-xl">
            MS Institute of Diagnostics — Practical Training You Can Trust
          </p>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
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
