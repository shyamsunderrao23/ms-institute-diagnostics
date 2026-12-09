import {
  ArrowRight,
  MapPin,
} from 'lucide-react'
import { WhatsAppIcon } from './BrandIcons.jsx'
import { trustStrip, contact } from '../data.js'

export default function VideoHero() {
  return (
    <section id="top" className="bg-white">
      {/* Single Full-Width Edge-to-Edge MSID Hero Banner */}
      <div className="relative w-full overflow-hidden border-b border-slate-200 bg-gradient-to-br from-[#072347] via-[#0A3A63] to-[#0B7A83] text-white">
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
          className="pointer-events-none absolute -right-16 -top-16 hidden h-[132%] w-[46%] rounded-l-[55%] bg-white lg:block"
        />

        <div className="relative mx-auto grid min-h-[470px] max-w-[1440px] items-center gap-8 px-6 py-10 sm:px-12 lg:grid-cols-12 lg:px-16 lg:py-12">
          {/* Left: What is MSID + CTA */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-200 sm:text-sm">
              What is MSID?
            </p>
            <h1 className="mt-2 font-serif text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl lg:text-[2.75rem]">
              MS INSTITUTE OF
              <span className="mt-1 block text-gold-400">DIAGNOSTICS</span>
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-teal-50/95 sm:text-base">
              MSID is a hands-on clinical laboratory training institute in{' '}
              <strong className="text-white">Nizampet, Hyderabad</strong> built for{' '}
              <strong className="text-white">MLT, DMLT, BSc MLT &amp; B.Voc MLT</strong> students.
              Over 45 practical days, train directly on real patient samples, CBC cell counters,
              biochemistry analyzers, urine analysis, and lab report interpretation.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {['Real Patient Samples', 'Daily Analyzer Practice', 'Completion Certificate'].map(
                (chip) => (
                  <span
                    key={chip}
                    className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/20"
                  >
                    {chip}
                  </span>
                ),
              )}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-extrabold text-navy-900 shadow-lg transition hover:bg-gold-500 hover:text-navy-950"
              >
                Explore 45-Day Program <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-bold text-white hover:text-gold-400"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" /> {contact.displayPhone}
              </a>
            </div>
          </div>

          {/* Center: Circular Gold-Ringed Offer Badge */}
          <div className="flex justify-center lg:col-span-2">
            <div className="flex h-36 w-36 flex-col items-center justify-center rounded-full bg-white px-2 text-center text-navy-900 shadow-2xl ring-4 ring-gold-400/85">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-teal-600">
                45 Days
              </span>
              <span className="font-serif text-3xl font-extrabold tabular-nums text-navy-900">
                ₹9,999
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
                Fee Only
              </span>
            </div>
          </div>

          {/* Right: Unified 3-Image Collage (Founder + Students + Analyzers) */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-12 gap-3">
              {/* Founder & Lead Teacher Portrait */}
              <div className="col-span-5 overflow-hidden rounded-2xl bg-white shadow-xl ring-2 ring-slate-100">
                <img
                  src="/images/founder.jpg"
                  alt="Founder and Lead Teacher at MS Institute of Diagnostics"
                  className="h-full min-h-[240px] w-full object-cover object-top"
                />
              </div>

              {/* Stacked Right: Real MSID Lab Students + Real Center */}
              <div className="col-span-7 flex flex-col gap-3">
                <div className="overflow-hidden rounded-2xl bg-white shadow-xl ring-2 ring-slate-100">
                  <img
                    src="/images/gallery/real-lab-1.jpg"
                    alt="MSID students performing hands-on practical lab training"
                    className="aspect-[16/9] w-full object-cover object-top"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl bg-white shadow-xl ring-2 ring-slate-100">
                  <img
                    src="/images/gallery/gallery-1.jpg"
                    alt="MS Institute of Diagnostics center in Nizampet, Hyderabad"
                    className="aspect-[16/9] w-full object-cover object-center"
                  />
                </div>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs font-bold text-white lg:text-navy-900">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-gold-400 lg:text-teal-600" />
                {contact.shortLocation}
              </span>
              <span className="hidden opacity-40 sm:inline">•</span>
              <span>Founder Mentorship · Real Lab Instruments</span>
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
