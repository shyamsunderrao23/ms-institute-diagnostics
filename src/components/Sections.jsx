import { useEffect, useRef, useState } from 'react'
import {
  CircleCheck,
  XCircle,
  Clock,
  CalendarDays,
  ArrowRight,
  ArrowUpRight,
  Eye,
  Volume2,
  VolumeX,
  Phone,
  Mail,
  MapPin,
  X,
  Play,
  Pause,
  CirclePlay,
  Star,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Quote,
  Search,
  Plus,
  Minus,
} from 'lucide-react'
import {
  comparisonRows,
  services,
  practicalServices,
  trainingPillars,
  eligibility,
  documents,
  courses,
  gallery,
  certificateGallery,
  reels,
  reviewReels,
  videos,
  founder,
  testimonials,
  faqs,
  contact,
} from '../data.js'
import { SectionHeading } from './Common.jsx'
import { CheckBadgeIcon, CrossBadgeIcon, WhatsAppIcon } from './BrandIcons.jsx'

/* ---------------- 1. MSID vs Others Comparison Table (Reference UI) ---------------- */
export function ComparisonTable() {
  return (
    <section id="compare" className="bg-[#F4F8FB] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Here's What Sets"
          line2="Us"
          accent="Apart."
        />

        <div className="reveal mt-12 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-navy-900/5">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="w-[26%] bg-slate-50 px-7 py-5 text-sm font-bold uppercase tracking-wider text-slate-500">
                    What Matters
                  </th>
                  <th className="w-[40%] bg-teal-600 px-7 py-5 text-base font-extrabold text-white sm:text-lg">
                    MS Institute of Diagnostics (MSID)
                  </th>
                  <th className="w-[34%] bg-slate-100 px-7 py-5 text-base font-bold text-slate-600 sm:text-lg">
                    Other Institutes
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-base sm:text-[17px]">
                {comparisonRows.map(({ icon: Icon, feature, msid, others }, idx) => (
                  <tr key={feature} className={idx % 2 === 1 ? 'bg-slate-50/50' : 'bg-white'}>
                    <td className="px-7 py-5">
                      <div className="flex items-center gap-4">
                        <Icon className="h-12 w-12 shrink-0 rounded-xl shadow-xs" />
                        <span className="font-bold text-navy-900">{feature}</span>
                      </div>
                    </td>
                    <td className="bg-teal-50/35 px-7 py-5">
                      <div className="flex items-start gap-3">
                        <CheckBadgeIcon className="mt-0.5 h-6 w-6 shrink-0" />
                        <span className="font-semibold leading-snug text-navy-900">{msid}</span>
                      </div>
                    </td>
                    <td className="px-7 py-5">
                      <div className="flex items-start gap-3">
                        <CrossBadgeIcon className="mt-0.5 h-6 w-6 shrink-0" />
                        <span className="leading-snug text-slate-500">{others}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- 2. Why Pay More? Fee ₹9,999 & Eligibility Split (Reference UI) ---------------- */
export function FeeAndEligibility() {
  const course = courses[0]
  return (
    <section id="courses" className="bg-[#F4F8FB] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Transparent Fee & Eligibility"
          title="Why Pay More, When You Can Learn Real?"
          subtitle="One focused 45-day practical program at ₹9,999/- — designed specifically for MLT, DMLT, BSc MLT & B.Voc MLT students."
        />

        <div id="eligibility" className="reveal mt-12 grid gap-6 lg:grid-cols-12">
          {/* Left Promo Card: ₹9,999 / 45 Days */}
          <div className="flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-navy-900 via-navy-900 to-teal-700 p-7 text-white shadow-xl lg:col-span-4">
            <div>
              <span className="inline-block rounded-full bg-gold-500 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-navy-950">
                45 Days Practical
              </span>
              <h3 className="mt-4 font-serif text-2xl font-extrabold leading-snug">
                {course.name}
              </h3>
              <div className="mt-5 flex items-baseline gap-1.5">
                <span className="font-serif text-5xl font-extrabold tabular-nums text-white">
                  {course.fee}
                </span>
                <span className="text-sm text-teal-100">/- only</span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2.5">
                <div className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold">
                  <CalendarDays className="h-4 w-4 text-teal-400" /> {course.duration}
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold">
                  <Clock className="h-4 w-4 text-teal-400" /> {course.mode}
                </div>
              </div>

              <ul className="mt-6 space-y-2.5 text-xs text-slate-200">
                {course.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={`https://wa.me/${contact.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-500 py-3 text-sm font-extrabold text-navy-950 transition hover:bg-gold-400"
            >
              <WhatsAppIcon className="h-4 w-4 text-navy-950" /> Enroll via WhatsApp <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          {/* Right: 3-Column Eligibility Cards + Callback Strip */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-8">
            <div className="grid gap-4 sm:grid-cols-3">
              {eligibility.map((e) => (
                <div
                  key={e.title}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                >
                  <div className="bg-teal-600 px-4 py-3 text-center">
                    <p className="text-xs font-bold uppercase tracking-wider text-white">{e.req}</p>
                  </div>
                  <div className="p-5">
                    <h4 className="font-serif text-base font-bold text-navy-900">{e.title}</h4>
                    <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-slate-600">
                      {e.points.map((p) => (
                        <li key={p} className="flex items-start gap-2">
                          <CircleCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            {/* Documents Checklist Strip */}
            <div className="rounded-2xl border border-slate-200 bg-white px-6 py-4">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">
                What to Bring at Registration
              </p>
              <div className="mt-2.5 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-slate-600">
                {documents.map((d) => (
                  <span key={d} className="inline-flex items-center gap-1.5">
                    <CircleCheck className="h-3.5 w-3.5 text-teal-600" /> {d}
                  </span>
                ))}
              </div>
            </div>

            {/* Callback Banner (matching reference telephone/CTA banner) */}
            <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-gradient-to-r from-[#DFF2F3] via-[#ECF8F8] to-[#D8ECEE] px-6 py-5 ring-1 ring-teal-200/80 sm:flex-row sm:items-center">
              <div>
                <p className="font-serif text-lg font-extrabold text-navy-900">
                  Have questions about batches or timings?
                </p>
                <p className="mt-0.5 text-xs text-slate-600">
                  Talk directly with our team in {contact.shortLocation} · {contact.hours}
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2.5">
                <a
                  href={`tel:${contact.phone.replace(/\s/g, '')}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-gold-500 px-5 py-2.5 text-xs font-extrabold text-navy-950 shadow-sm transition hover:bg-gold-400"
                >
                  <Phone className="h-3.5 w-3.5" /> Call {contact.displayPhone}
                </a>
                <a
                  href={`https://wa.me/${contact.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-navy-900 px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-teal-600"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#25D366]" /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- 3. About Us (Editorial 2-Card Reference Layout) ---------------- */
export function Services() {
  return (
    <section id="about" className="bg-[#F4F8FB] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="About MS Institute"
          line2="of"
          accent="Diagnostics."
        />

        <div className="reveal mt-12 grid gap-6 lg:grid-cols-12">
          {/* Left Card (5 cols): Real MSID Founder Portrait + Editorial Mentorship Statement */}
          <div className="flex flex-col justify-between overflow-hidden rounded-[2rem] border border-slate-200/70 bg-[#EAEFF3] p-6 sm:p-8 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl bg-gradient-to-b from-[#D2E0EA] to-[#E6EEF4] shadow-sm">
              <img
                src="/images/founder-branded.png"
                alt="M. SANDEEP KUMAR — Founder and Lead Mentor at MS Institute of Diagnostics"
                loading="lazy"
                className="h-64 w-full object-cover object-top sm:h-72"
              />
            </div>

            <div className="mt-5">
              <div className="text-center">
                <p className="font-serif text-2xl font-extrabold tracking-tight text-[#072347] sm:text-3xl">
                  M. SANDEEP KUMAR
                </p>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-teal-700">
                  Founder &amp; Lead Mentor · MSID
                </p>
              </div>
              <h3 className="mt-5 font-serif text-xl font-bold leading-snug text-[#18446E] sm:text-2xl">
                Diagnostics That{' '}
                <span className="font-semibold text-navy-950">
                  Make a{' '}
                  <span
                    className="font-medium italic text-navy-900"
                    style={{ fontFamily: 'var(--font-editorial)' }}
                  >
                    Difference.
                  </span>
                </span>
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                In just 45 practical days for ₹9,999/-, students gain hands-on mastery across
                patient receiving, phlebotomy, centrifugation, CBC cell counters, biochemistry
                analyzers, calibration, and daily diagnostic report entries under direct founder
                mentorship.
              </p>
            </div>
          </div>

          {/* Right Card (7 cols): Frosted Metric Stack + Editorial Centered Copy + Dual Pill CTAs */}
          <div className="relative flex flex-col items-center justify-between overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#D2E0EA] via-[#E8EFF4] to-[#BDD1DF] px-6 py-10 text-center sm:px-10 sm:py-12 lg:col-span-7">
            {/* Stacked Frosted Translucent Stat Card */}
            <div className="relative w-full max-w-md pt-3">
              {/* Subtle back ghost card */}
              <div
                aria-hidden="true"
                className="absolute inset-x-3 top-0 h-28 rounded-3xl bg-white/35 backdrop-blur-sm"
              />
              {/* Front frosted card */}
              <div className="relative rounded-3xl bg-gradient-to-b from-white/95 via-white/75 to-white/15 px-7 pb-6 pt-5 text-left backdrop-blur-md">
                <p className="text-xs font-medium text-slate-600">Practical lab readiness.</p>
                <p className="mt-2 font-serif text-4xl font-extrabold tracking-tight text-navy-950 sm:text-[2.75rem]">
                  97%
                </p>
                <div className="mt-5 space-y-2.5">
                  <div className="h-2 w-full rounded-full bg-white/70" />
                  <div className="h-2 w-2/3 rounded-full bg-white/60" />
                </div>
              </div>
            </div>

            {/* Centered Editorial Two-Line Title */}
            <div className="mt-6 max-w-lg">
              <h3 className="font-serif text-2xl font-bold leading-snug text-[#18446E] sm:text-3xl">
                Unveiling Careers
                <span className="mt-0.5 block font-semibold text-navy-950">
                  Through{' '}
                  <span
                    className="font-medium italic text-navy-900"
                    style={{ fontFamily: 'var(--font-editorial)' }}
                  >
                    Practical Science.
                  </span>
                </span>
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                MS Institute of Diagnostics in Nizampet, Hyderabad bridges classroom theory and
                real clinical lab work — training MLT, DMLT, BSc MLT &amp; B.Voc MLT students
                directly on live analyzers and real patient samples.
              </p>
            </div>

            {/* Dual Pill CTAs matching reference */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#services"
                className="group inline-flex items-center gap-3.5 rounded-full bg-gradient-to-r from-[#5BB8CE] via-[#267C96] to-[#174868] py-1.5 pl-6 pr-1.5 text-sm font-semibold text-white shadow-md transition duration-300 hover:shadow-lg hover:brightness-105"
              >
                <span>Explore Services</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-navy-950 transition-transform duration-300 group-hover:translate-x-0.5">
                  <ChevronRight className="h-4 w-4 stroke-[2.5]" />
                </span>
              </a>
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-3 rounded-full py-1.5 pl-3 pr-1.5 text-sm font-semibold text-navy-900 transition hover:text-teal-700"
              >
                <span>WhatsApp Us</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-navy-950 shadow-sm transition-transform duration-300 group-hover:translate-x-0.5">
                  <ChevronRight className="h-4 w-4 stroke-[2.5]" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- 3B. Dedicated Practical Services (Minimalist 3x3 Reference Grid) ---------------- */
export function PracticalServices() {
  return (
    <section id="services" className="bg-[#F4F8FB] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Our Practical"
          line2="Training"
          accent="Services."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {practicalServices.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="reveal flex flex-col items-start rounded-3xl border border-slate-200/70 bg-white p-7 text-left shadow-[0_6px_24px_rgba(7,35,71,0.04)]"
            >
              <div className="flex items-center gap-3.5">
                <Icon className="h-9 w-9 shrink-0 text-navy-950 stroke-[1.6]" />
                <h3 className="font-serif text-xl font-semibold text-[#18446E] sm:text-[1.35rem]">
                  {title}
                </h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-500">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- 3C. Single-Card Editorial Pricing Section (₹9,999/-) ---------------- */
export function PricingSection() {
  const features = [
    'Real Patient Samples',
    'CBC & Hematology',
    'Biochemistry Analyzer',
    'Sample Processing',
    'Calibration & QC',
    'Completion Certificate',
  ]

  return (
    <section id="pricing" className="bg-[#F4F8FB] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top 2-Part Editorial Header Row */}
        <div className="reveal flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <h2 className="font-serif text-3xl font-bold leading-tight text-[#18446E] sm:text-4xl lg:text-[2.75rem]">
            Affordable Training
            <span className="mt-0.5 block font-semibold text-navy-950">
              for Every{' '}
              <span
                className="font-medium italic text-navy-900"
                style={{ fontFamily: 'var(--font-editorial)' }}
              >
                Student.
              </span>
            </span>
          </h2>

          <p className="max-w-md text-sm leading-relaxed text-slate-600 lg:text-right">
            One simple, all-inclusive 45-day practical diagnostic program in Nizampet, Hyderabad —
            designed for MLT, DMLT, BSc MLT &amp; B.Voc MLT students with zero hidden fees.
          </p>
        </div>

        {/* Full-Width Expanded Price Card (₹9,999/-) spanning left to right */}
        <div className="reveal mt-12 w-full">
          <div className="relative">
            {/* Subtle offset back layer matching reference */}
            <div
              aria-hidden="true"
              className="absolute -top-3 left-3 right-0 bottom-3 rounded-[2rem] bg-[#E8EEF3]/80"
            />

            {/* Main Full-Width Steel-Blue Frosted Gradient Card */}
            <div className="relative rounded-[2rem] border border-white/80 bg-gradient-to-br from-[#B8CDDD] via-[#DAE6EF] to-[#F1F5F8] p-8 shadow-[0_20px_50px_rgba(7,35,71,0.09)] sm:p-10 lg:p-12">
              <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
                {/* Left: Title, Description & Features */}
                <div className="lg:col-span-8">
                  <div className="flex flex-wrap items-center gap-3 border-b border-navy-900/10 pb-5">
                    <h3 className="font-serif text-2xl font-bold text-navy-950 sm:text-3xl">
                      45 Days Practical Package
                    </h3>
                    <span className="rounded-full bg-[#061523] px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white">
                      /POPULAR
                    </span>
                  </div>

                  <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                    Complete hands-on diagnostic laboratory training on live patient samples,
                    automated analyzers, daily quality control, LIS report entries, and a Training
                    Completion Certificate.
                  </p>

                  <div className="mt-6">
                    <p className="font-serif text-sm font-bold text-navy-950">Features:</p>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      {features.map((feat) => (
                        <span
                          key={feat}
                          className="rounded-full bg-gradient-to-r from-[#5A7E99] to-[#8FA9BC]/70 px-4 py-1.5 text-xs font-semibold text-white shadow-xs sm:text-sm"
                        >
                          {feat}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: Price & Enroll Action */}
                <div className="flex flex-col items-start justify-between gap-6 border-t border-navy-900/10 pt-6 lg:col-span-4 lg:items-end lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0 lg:text-right">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-700">
                      All-Inclusive Program Fee
                    </p>
                    <div className="mt-2 flex items-baseline gap-1.5 lg:justify-end">
                      <span className="font-serif text-5xl font-extrabold tracking-tight text-[#18446E] sm:text-6xl">
                        ₹9,999/-
                      </span>
                      <span className="text-sm font-semibold text-slate-500">/45 Days</span>
                    </div>
                    <p className="mt-2 text-xs text-slate-500">
                      MLT · DMLT · BSc MLT · B.Voc MLT
                    </p>
                  </div>

                  <a
                    href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
                      'Hello MSID! I would like to enroll in the 45 Days Practical Training Program (₹9,999/-).',
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-3.5 rounded-full bg-gradient-to-r from-[#5BB8CE] via-[#267C96] to-[#174868] py-1.5 pl-6 pr-1.5 text-sm font-semibold text-white shadow-md transition duration-300 hover:shadow-lg hover:brightness-105"
                  >
                    <span>Enroll Now</span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-navy-950 transition-transform duration-300 group-hover:translate-x-0.5">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- 4. Lab Videos Showcase ---------------- */
export function VideoShowcase() {
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(true)
  const videoRef = useRef(null)
  const current = videos[active]

  const toggle = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) {
      v.play()
      setPlaying(true)
    } else {
      v.pause()
      setPlaying(false)
    }
  }

  const select = (i) => {
    setActive(i)
    setPlaying(true)
  }

  return (
    <section id="videos" className="bg-[#F4F8FB] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Inside Our Lab"
          title="Watch Our Lab Training Videos"
          subtitle="See our practical lab environment, analyzer setups, and sample processing sessions."
        />

        <div className="reveal mt-10 grid items-stretch gap-6 lg:grid-cols-12">
          <div className="relative overflow-hidden rounded-3xl bg-navy-950 shadow-xl lg:col-span-8">
            <video
              key={current.src}
              ref={videoRef}
              src={current.src}
              poster={current.poster}
              autoPlay
              muted
              loop
              playsInline
              className="aspect-video h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-navy-950/90 via-navy-950/40 to-transparent p-5">
              <div>
                <p className="font-serif text-lg font-bold text-white">{current.title}</p>
                <p className="mt-0.5 text-xs text-slate-300 sm:text-sm">{current.caption}</p>
              </div>
              <button
                type="button"
                onClick={toggle}
                aria-label={playing ? 'Pause video' : 'Play video'}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/25 backdrop-blur transition hover:bg-teal-600"
              >
                {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-4">
            <div>
              <p className="px-2 pb-3 text-xs font-bold uppercase tracking-[0.18em] text-teal-600">
                Lab Video Playlist
              </p>
              <div className="space-y-2.5">
                {videos.map((v, i) => (
                  <button
                    key={v.src}
                    type="button"
                    onClick={() => select(i)}
                    className={`flex w-full items-center gap-3 rounded-2xl p-2 text-left transition ${i === active ? 'bg-teal-50 ring-1 ring-teal-500/40' : 'hover:bg-slate-50'
                      }`}
                  >
                    <div className="relative h-14 w-24 shrink-0 overflow-hidden rounded-xl">
                      <img src={v.poster} alt="" className="h-full w-full object-cover" />
                      <div className="absolute inset-0 flex items-center justify-center bg-navy-950/40">
                        <CirclePlay className={`h-6 w-6 ${i === active ? 'text-teal-400' : 'text-white'}`} />
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-navy-900">{v.title}</p>
                      <p className="mt-0.5 line-clamp-2 text-xs text-slate-500">{v.caption}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <a
              href={`https://wa.me/${contact.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy-900 py-3 text-xs font-bold text-white transition hover:bg-teal-600"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" /> Book a Live Lab Visit
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- 5. Gallery & Vertical Reels ---------------- */
function ReelCard({ reel, isUnmuted, onToggleMute }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.play().catch(() => { })
        } else {
          el.pause()
        }
      },
      { threshold: 0.35 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.muted = !isUnmuted
    if (isUnmuted) {
      el.play().catch(() => { })
    }
  }, [isUnmuted])

  return (
    <div className="group relative aspect-[9/16] w-full overflow-hidden rounded-[2rem] bg-navy-950 shadow-xl ring-2 ring-slate-100 transition duration-300 hover:ring-teal-400">
      <video
        ref={ref}
        src={reel.src}
        autoPlay
        muted={!isUnmuted}
        loop
        playsInline
        preload="metadata"
        className="h-full w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-navy-950/35" />

      {/* Top bar: Instagram link badge + Mute/Unmute button */}
      <div className="absolute left-3 right-3 top-3 flex items-center justify-between">
        <a
          href={contact.instagramUrl}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1.5 rounded-full bg-white/95 py-1 pl-1.5 pr-2.5 shadow-sm transition hover:bg-teal-50"
        >
          <img src="/msid-logo.png" alt="" className="h-4 w-auto" />
          <span className="text-[10px] font-bold text-navy-900">@msid</span>
        </a>
        <button
          type="button"
          onClick={onToggleMute}
          aria-label={isUnmuted ? 'Mute reel' : 'Unmute reel'}
          className={`flex h-10 w-10 items-center justify-center rounded-full shadow-md backdrop-blur transition ${isUnmuted
            ? 'bg-teal-600 text-white ring-2 ring-white/80'
            : 'bg-navy-950/65 text-white hover:bg-teal-600'
            }`}
        >
          {isUnmuted ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
        </button>
      </div>

      {/* Bottom title */}
      <div className="pointer-events-none absolute bottom-3.5 left-3.5 right-3.5">
        <p className="font-serif text-sm font-bold text-white">{reel.title}</p>
        <p className="mt-0.5 text-[11px] font-medium text-teal-300">
          {isUnmuted ? 'Sound On' : 'Tap speaker icon for sound'}
        </p>
      </div>
    </div>
  )
}

export function GalleryAndReels() {
  const [preview, setPreview] = useState(null)
  const [unmutedId, setUnmutedId] = useState(null)
  const [galleryIdx, setGalleryIdx] = useState(0)
  const [certIdx, setCertIdx] = useState(0)
  const [reelPage, setReelPage] = useState(0)
  const [reviewPage, setReviewPage] = useState(0)

  const getPerSlide = () => {
    if (typeof window === 'undefined') return 4
    if (window.innerWidth < 640) return 1
    if (window.innerWidth < 1024) return 2
    return 4
  }

  const [perSlide, setPerSlide] = useState(getPerSlide)

  useEffect(() => {
    const onResize = () => setPerSlide(getPerSlide())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const reelSlides = []
  for (let i = 0; i < reels.length; i += perSlide) {
    reelSlides.push(reels.slice(i, i + perSlide))
  }

  const reviewSlides = []
  for (let i = 0; i < reviewReels.length; i += perSlide) {
    reviewSlides.push(reviewReels.slice(i, i + perSlide))
  }

  const safeReelPage = Math.min(reelPage, Math.max(0, reelSlides.length - 1))
  const safeReviewPage = Math.min(reviewPage, Math.max(0, reviewSlides.length - 1))

  const prevGallery = () => setGalleryIdx((i) => (i - 1 + gallery.length) % gallery.length)
  const nextGallery = () => setGalleryIdx((i) => (i + 1) % gallery.length)
  const prevCert = () =>
    setCertIdx((i) => (i - 1 + certificateGallery.length) % certificateGallery.length)
  const nextCert = () => setCertIdx((i) => (i + 1) % certificateGallery.length)

  const prevReels = () => setReelPage((safeReelPage - 1 + reelSlides.length) % reelSlides.length)
  const nextReels = () => setReelPage((safeReelPage + 1) % reelSlides.length)
  const prevReviews = () =>
    setReviewPage((safeReviewPage - 1 + reviewSlides.length) % reviewSlides.length)
  const nextReviews = () => setReviewPage((safeReviewPage + 1) % reviewSlides.length)

  const toggleMute = (id) => {
    setUnmutedId((curr) => (curr === id ? null : id))
  }

  return (
    <section id="gallery" className="bg-[#F4F8FB] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial 2-Part Header (matching Hero, Pricing & Reviews aesthetic) */}
        <div className="reveal flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <h2 className="font-serif text-3xl font-bold leading-tight text-[#18446E] sm:text-4xl lg:text-[2.75rem]">
            Life Inside
            <span className="mt-0.5 block font-semibold text-navy-950">
              MS Institute of{' '}
              <span
                className="font-medium italic text-navy-900"
                style={{ fontFamily: 'var(--font-editorial)' }}
              >
                Diagnostics.
              </span>
            </span>
          </h2>

          <div className="flex flex-col items-start gap-4 lg:items-end">
            <p className="max-w-md text-sm leading-relaxed text-slate-600 lg:text-right">
              Real scenes from our Nizampet diagnostic training lab — automated analyzers,
              microscopy benches, and daily hands-on practice with real patient samples.
            </p>
            <a
              href="#reels"
              className="group inline-flex items-center gap-3.5 rounded-full bg-gradient-to-r from-[#5BB8CE] via-[#267C96] to-[#174868] py-1.5 pl-6 pr-1.5 text-sm font-semibold text-white shadow-md transition duration-300 hover:shadow-lg hover:brightness-105"
            >
              <span>Watch Lab Reels</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-navy-950 transition-transform duration-300 group-hover:translate-x-0.5">
                <ChevronRight className="h-4 w-4 stroke-[2.5]" />
              </span>
            </a>
          </div>
        </div>

        {/* Frosted Editorial Showcase Frame */}
        <div className="mt-10 rounded-[2rem] border border-white/80 bg-gradient-to-br from-[#DAE6EF]/70 via-white/90 to-[#E7EFF5]/80 p-3.5 shadow-[0_20px_50px_rgba(7,35,71,0.06)] sm:p-5 lg:mt-12 lg:p-6">
          {/* Responsive Mobile Slider (only on mobile/tablet < md) */}
          <div className="relative md:hidden">
            <div className="overflow-hidden rounded-3xl">
              <div
                className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                style={{ transform: `translateX(-${galleryIdx * 100}%)` }}
              >
                {gallery.map((g) => (
                  <button
                    key={g.src}
                    type="button"
                    onClick={() => setPreview(g)}
                    className="cursor-pointer relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-3xl bg-slate-100 shadow-sm"
                  >
                    <img
                      src={g.src}
                      alt={g.alt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#041427]/80 via-transparent to-transparent" />
                    <span className="absolute bottom-3.5 left-4 right-4 text-left text-xs font-semibold text-white">
                      {g.alt}
                    </span>
                  </button>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={prevGallery}
              aria-label="Previous gallery photo"
              className="cursor-pointer absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/92 text-navy-950 shadow-lg backdrop-blur-md transition hover:bg-[#072347] hover:text-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={nextGallery}
              aria-label="Next gallery photo"
              className="cursor-pointer absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/92 text-navy-950 shadow-lg backdrop-blur-md transition hover:bg-[#072347] hover:text-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Desktop Bento Collage Gallery Grid (all 18 real images) */}
          <div className="hidden auto-rows-[205px] gap-4 md:grid md:grid-cols-4">
            {gallery.map((g) => (
              <button
                key={g.src}
                type="button"
                onClick={() => setPreview(g)}
                className={`reveal cursor-pointer group relative overflow-hidden rounded-3xl bg-slate-100 shadow-sm ring-1 ring-white/80 transition duration-500 hover:shadow-2xl hover:shadow-navy-900/15 ${g.span || ''}`}
              >
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#041427]/85 via-[#072347]/20 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
                <span className="absolute right-3.5 top-3.5 flex h-9 w-9 -translate-y-1 items-center justify-center rounded-full bg-white/90 text-navy-950 opacity-0 shadow-md backdrop-blur-md transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
                <span className="absolute bottom-3.5 left-3.5 right-3.5 translate-y-2 text-left text-xs font-semibold text-white opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:text-sm">
                  {g.alt}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Student Certificate Gallery — Matching Editorial Showcase Frame */}
        <div id="certificates" className="mt-20">
          <div className="reveal flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <h2 className="font-serif text-3xl font-bold leading-tight text-[#18446E] sm:text-4xl lg:text-[2.75rem]">
              Student Certificate
              <span className="mt-0.5 block font-semibold text-navy-950">
                <span
                  className="font-medium italic text-navy-900"
                  style={{ fontFamily: 'var(--font-editorial)' }}
                >
                  Gallery.
                </span>
              </span>
            </h2>

            <p className="max-w-md text-sm leading-relaxed text-slate-600 lg:text-right">
              Graduates celebrating their 45-Day Practical Training Completion Certificates at MS
              Institute of Diagnostics, ready to step into clinical diagnostic labs.
            </p>
          </div>

          <div className="mt-10 rounded-[2rem] border border-white/80 bg-white/90 p-3.5 shadow-[0_20px_50px_rgba(7,35,71,0.06)] sm:p-5 lg:mt-12 lg:p-6">
            {/* Responsive Mobile Slider (only on mobile/tablet < md) */}
            <div className="relative md:hidden">
              <div className="overflow-hidden rounded-3xl">
                <div
                  className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                  style={{ transform: `translateX(-${certIdx * 100}%)` }}
                >
                  {certificateGallery.map((c) => (
                    <button
                      key={c.src}
                      type="button"
                      onClick={() => setPreview(c)}
                      className="cursor-pointer relative flex aspect-[3/4] w-full shrink-0 items-center justify-center overflow-hidden rounded-3xl bg-[#F4F8FB]"
                    >
                      <img
                        src={c.src}
                        alt={c.alt}
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#041427]/80 via-[#041427]/20 to-transparent px-4 pb-3.5 pt-8">
                        <span className="block text-left text-xs font-semibold text-white">
                          {c.alt}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={prevCert}
                aria-label="Previous certificate"
                className="cursor-pointer absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/92 text-navy-950 shadow-lg backdrop-blur-md transition hover:bg-[#072347] hover:text-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={nextCert}
                aria-label="Next certificate"
                className="cursor-pointer absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/92 text-navy-950 shadow-lg backdrop-blur-md transition hover:bg-[#072347] hover:text-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Desktop Bento Certificate Gallery (preserving exact 3-row layout) */}
            <div className="hidden md:block">
              {/* Row 1: Featured wide Certificate #1 + Certificate #2 */}
              <div className="grid auto-rows-[210px] grid-cols-2 gap-4 md:grid-cols-12">
                {certificateGallery.slice(0, 2).map((c) => (
                  <button
                    key={c.src}
                    type="button"
                    onClick={() => setPreview(c)}
                    className={`reveal cursor-pointer group relative overflow-hidden rounded-3xl bg-slate-100 shadow-sm ring-1 ring-slate-200/70 transition duration-500 hover:shadow-2xl hover:shadow-navy-900/15 ${c.span || ''}`}
                  >
                    <img
                      src={c.src}
                      alt={c.alt}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#041427]/85 via-[#072347]/20 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
                    <span className="absolute right-3.5 top-3.5 flex h-9 w-9 -translate-y-1 items-center justify-center rounded-full bg-white/90 text-navy-950 opacity-0 shadow-md backdrop-blur-md transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                    <span className="absolute bottom-3.5 left-3.5 right-3.5 translate-y-2 text-left text-xs font-semibold text-white opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:text-sm">
                      {c.alt}
                    </span>
                  </button>
                ))}
              </div>

              {/* Row 2: Certificates #3, #4, #5 displayed fully (uncropped 3:4 portrait) */}
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {certificateGallery.slice(2, 5).map((c) => (
                  <button
                    key={c.src}
                    type="button"
                    onClick={() => setPreview(c)}
                    className="reveal cursor-pointer group relative overflow-hidden rounded-3xl bg-slate-100 shadow-sm ring-1 ring-slate-200/70 transition duration-500 hover:shadow-2xl hover:shadow-navy-900/15"
                  >
                    <img
                      src={c.src}
                      alt={c.alt}
                      loading="lazy"
                      className="block h-auto w-full object-contain transition duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#041427]/85 via-[#072347]/20 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
                    <span className="absolute right-3.5 top-3.5 flex h-9 w-9 -translate-y-1 items-center justify-center rounded-full bg-white/90 text-navy-950 opacity-0 shadow-md backdrop-blur-md transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                    <span className="absolute bottom-3.5 left-3.5 right-3.5 translate-y-2 text-left text-xs font-semibold text-white opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:text-sm">
                      {c.alt}
                    </span>
                  </button>
                ))}
              </div>

              {/* Row 3: Certificates #6, #7, #8 with upper ceiling trimmed cleanly */}
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {certificateGallery.slice(5).map((c) => (
                  <button
                    key={c.src}
                    type="button"
                    onClick={() => setPreview(c)}
                    className="reveal cursor-pointer group relative aspect-[8/15] overflow-hidden rounded-3xl bg-slate-100 shadow-sm ring-1 ring-slate-200/70 transition duration-500 hover:shadow-2xl hover:shadow-navy-900/15"
                  >
                    <img
                      src={c.src}
                      alt={c.alt}
                      loading="lazy"
                      className="h-full w-full object-cover object-bottom transition duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#041427]/85 via-[#072347]/20 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
                    <span className="absolute right-3.5 top-3.5 flex h-9 w-9 -translate-y-1 items-center justify-center rounded-full bg-white/90 text-navy-950 opacity-0 shadow-md backdrop-blur-md transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                    <span className="absolute bottom-3.5 left-3.5 right-3.5 translate-y-2 text-left text-xs font-semibold text-white opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:text-sm">
                      {c.alt}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wide Editorial Showcase for Real Lab Reels */}
      <div id="reels" className="reveal mx-auto mt-16 max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-white/80 bg-gradient-to-br from-[#DAE6EF]/65 via-white/92 to-[#E7EFF5]/75 p-5 shadow-[0_20px_50px_rgba(7,35,71,0.06)] sm:p-7 lg:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h3 className="font-serif text-3xl font-bold leading-tight text-[#18446E] sm:text-4xl">
                Watch Our Latest{' '}
                <span
                  className="font-medium italic text-navy-900"
                  style={{ fontFamily: 'var(--font-editorial)' }}
                >
                  Reels.
                </span>
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#5BB8CE] via-[#267C96] to-[#174868] py-1.5 pl-5 pr-1.5 text-xs font-semibold text-white shadow-md transition duration-300 hover:shadow-lg hover:brightness-105 sm:text-sm"
              >
                <span>Follow on Instagram</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-navy-950 transition-transform duration-300 group-hover:translate-x-0.5">
                  <ChevronRight className="h-4 w-4 stroke-[2.5]" />
                </span>
              </a>
              <div className="hidden items-center gap-2 lg:flex">
                <span className="px-2 text-xs font-bold text-slate-500 tabular-nums">
                  {safeReelPage + 1} / {reelSlides.length}
                </span>
                <button
                  type="button"
                  onClick={prevReels}
                  aria-label="Previous reels"
                  className="cursor-pointer flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/80 bg-white text-navy-950 shadow-sm transition hover:border-[#072347] hover:bg-[#072347] hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={nextReels}
                  aria-label="Next reels"
                  className="cursor-pointer flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/80 bg-white text-navy-950 shadow-sm transition hover:border-[#072347] hover:bg-[#072347] hover:text-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="relative mt-7">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                style={{ transform: `translateX(-${safeReelPage * 100}%)` }}
              >
                {reelSlides.map((group, idx) => (
                  <div
                    key={idx}
                    className="grid w-full shrink-0 grid-cols-1 justify-items-center gap-5 sm:grid-cols-2 sm:justify-items-stretch lg:grid-cols-4"
                  >
                    {group.map((r) => (
                      <div key={r.id} className="w-full max-w-[360px] sm:max-w-none">
                        <ReelCard
                          reel={r}
                          isUnmuted={unmutedId === r.id}
                          onToggleMute={() => toggleMute(r.id)}
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={prevReels}
              aria-label="Previous reel"
              className="cursor-pointer absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/92 text-navy-950 shadow-lg backdrop-blur-md transition hover:bg-[#072347] hover:text-white lg:hidden"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={nextReels}
              aria-label="Next reel"
              className="cursor-pointer absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/92 text-navy-950 shadow-lg backdrop-blur-md transition hover:bg-[#072347] hover:text-white lg:hidden"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Wide Editorial Showcase for Student Review Videos */}
      <div id="review-reels" className="reveal mx-auto mt-16 max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-white/80 bg-white/92 p-5 shadow-[0_20px_50px_rgba(7,35,71,0.06)] sm:p-7 lg:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h3 className="font-serif text-3xl font-bold leading-tight text-[#18446E] sm:text-4xl">
                Our Student{' '}
                <span
                  className="font-medium italic text-navy-900"
                  style={{ fontFamily: 'var(--font-editorial)' }}
                >
                  Reviews.
                </span>
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#5BB8CE] via-[#267C96] to-[#174868] py-1.5 pl-5 pr-1.5 text-xs font-semibold text-white shadow-md transition duration-300 hover:shadow-lg hover:brightness-105 sm:text-sm"
              >
                <span>More Reviews on Instagram</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-navy-950 transition-transform duration-300 group-hover:translate-x-0.5">
                  <ChevronRight className="h-4 w-4 stroke-[2.5]" />
                </span>
              </a>
              {reviewSlides.length > 1 && (
                <div className="hidden items-center gap-2 lg:flex">
                  <span className="px-2 text-xs font-bold text-slate-500 tabular-nums">
                    {safeReviewPage + 1} / {reviewSlides.length}
                  </span>
                  <button
                    type="button"
                    onClick={prevReviews}
                    aria-label="Previous student reviews"
                    className="cursor-pointer flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/80 bg-white text-navy-950 shadow-sm transition hover:border-[#072347] hover:bg-[#072347] hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextReviews}
                    aria-label="Next student reviews"
                    className="cursor-pointer flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/80 bg-white text-navy-950 shadow-sm transition hover:border-[#072347] hover:bg-[#072347] hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="relative mt-7">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                style={{ transform: `translateX(-${safeReviewPage * 100}%)` }}
              >
                {reviewSlides.map((group, idx) => (
                  <div
                    key={idx}
                    className="grid w-full shrink-0 grid-cols-1 justify-items-center gap-5 sm:grid-cols-2 sm:justify-items-stretch lg:grid-cols-4"
                  >
                    {group.map((r) => (
                      <div key={r.id} className="w-full max-w-[360px] sm:max-w-none">
                        <ReelCard
                          reel={r}
                          isUnmuted={unmutedId === r.id}
                          onToggleMute={() => toggleMute(r.id)}
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
            {reviewSlides.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prevReviews}
                  aria-label="Previous student review"
                  className="cursor-pointer absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/92 text-navy-950 shadow-lg backdrop-blur-md transition hover:bg-[#072347] hover:text-white lg:hidden"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={nextReviews}
                  aria-label="Next student review"
                  className="cursor-pointer absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/92 text-navy-950 shadow-lg backdrop-blur-md transition hover:bg-[#072347] hover:text-white lg:hidden"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {preview && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-navy-950/90 p-5 backdrop-blur"
          onClick={() => setPreview(null)}
        >
          <button
            type="button"
            className="absolute right-5 top-5 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
            aria-label="Close preview"
          >
            <X className="h-6 w-6" />
          </button>
          <img src={preview.src} alt={preview.alt} className="max-h-[85vh] max-w-full rounded-2xl shadow-2xl" />
        </div>
      )}
    </section>
  )
}

/* ---------------- 6. Student Reviews (Editorial Hover-Tilt Reference UI) ---------------- */
export function Testimonials() {
  const getPerSlide = () => {
    if (typeof window === 'undefined') return 2
    if (window.innerWidth < 768) return 1
    return 2
  }

  const [perSlide, setPerSlide] = useState(getPerSlide)
  const [page, setPage] = useState(0)

  useEffect(() => {
    const onResize = () => setPerSlide(getPerSlide())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const slides = []
  for (let i = 0; i < testimonials.length; i += perSlide) {
    slides.push(testimonials.slice(i, i + perSlide))
  }

  const safePage = Math.min(page, Math.max(0, slides.length - 1))
  const prev = () => setPage((safePage - 1 + slides.length) % slides.length)
  const next = () => setPage((safePage + 1) % slides.length)

  return (
    <section className="bg-[#F4F8FB] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top 3-Part Editorial Header Row (matching reference) */}
        <div className="reveal flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <h2 className="font-serif text-3xl font-bold leading-tight text-[#18446E] sm:text-4xl lg:text-[2.6rem]">
            Real Practical Training,
            <span className="mt-0.5 block font-semibold text-navy-950">
              Clear{' '}
              <span
                className="font-medium italic text-navy-900"
                style={{ fontFamily: 'var(--font-editorial)' }}
              >
                Results.
              </span>
            </span>
          </h2>

          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            Real feedback from MLT, DMLT, BSc MLT &amp; B.Voc MLT students trained hands-on on
            live patient samples and automated analyzers at MS Institute of Diagnostics.
          </p>

          <a
            href="#review-reels"
            className="group inline-flex shrink-0 items-center gap-3.5 rounded-full bg-gradient-to-r from-[#5BB8CE] via-[#267C96] to-[#174868] py-1.5 pl-6 pr-1.5 text-sm font-semibold text-white shadow-md transition duration-300 hover:shadow-lg hover:brightness-105"
          >
            <span>Video Reviews</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-navy-950 transition-transform duration-300 group-hover:translate-x-0.5">
              <ChevronRight className="h-4 w-4 stroke-[2.5]" />
            </span>
          </a>
        </div>

        {/* Review Cards Slider (Desktop: 2 spacious cards per slide; Mobile: 1 per slide) */}
        <div className="reveal relative mt-10">
          <div className="overflow-hidden py-5">
            <div
              className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
              style={{ transform: `translateX(-${safePage * 100}%)` }}
            >
              {slides.map((group, idx) => (
                <div
                  key={idx}
                  className="grid w-full shrink-0 grid-cols-1 gap-8 px-1 md:grid-cols-2"
                >
                  {group.map((item) => (
                    <div key={item.name} className="group relative">
                      {/* Back real MSID photo revealed on hover when white card tilts */}
                      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2rem] opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                        <img
                          src={item.bgImage}
                          alt=""
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-[#072347]/25" />
                      </div>

                      {/* Front White Review Card — tilts smoothly on hover just like reference */}
                      <div className="relative flex h-full flex-col justify-between rounded-[2rem] border border-slate-100 bg-white px-11 py-8 shadow-[0_8px_30px_rgba(7,35,71,0.05)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-[2.5deg] group-hover:shadow-[0_20px_48px_rgba(7,35,71,0.14)] md:px-9 md:py-9">
                        <div>
                          {/* 5 Golden Stars */}
                          <div className="flex items-center gap-1 text-[#F5B800]">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="h-4 w-4 fill-current" />
                            ))}
                          </div>

                          {/* Avatar + Name/Role + Big Navy Closing Quote */}
                          <div className="mt-5 flex items-center justify-between gap-4">
                            <div className="flex items-center gap-3.5">
                              <img
                                src={item.avatar}
                                alt={item.name}
                                loading="lazy"
                                className="h-12 w-12 rounded-full object-cover object-top ring-2 ring-slate-100"
                              />
                              <div>
                                <p className="font-serif text-base font-bold text-navy-950">
                                  {item.name}
                                </p>
                                <p className="text-xs font-medium text-slate-400">{item.role}</p>
                              </div>
                            </div>

                            <svg
                              viewBox="0 0 36 28"
                              fill="currentColor"
                              className="h-7 w-7 shrink-0 text-[#18446E]"
                              aria-hidden="true"
                            >
                              <path d="M14.5 0H2C.9 0 0 .9 0 2v12.5c0 1.1.9 2 2 2h6.3c-.4 3.5-2.3 6.2-6 7.8-.8.3-1.1 1.2-.8 2l.7 1.2c.4.7 1.2 1 2 .7 7.1-2.5 11.3-8.1 11.3-16.5V2c0-1.1-.9-2-1-2zm20.5 0H22.5c-1.1 0-2 .9-2 2v12.5c0 1.1.9 2 2 2h6.3c-.4 3.5-2.3 6.2-6 7.8-.8.3-1.1 1.2-.8 2l.7 1.2c.4.7 1.2 1 2 .7C31.8 25.7 36 20.1 36 11.7V2c0-1.1-.9-2-1-2z" />
                            </svg>
                          </div>
                        </div>

                        {/* Review Text */}
                        <p className="mt-6 text-sm leading-relaxed text-slate-500 sm:text-[15px]">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Left & Right Edge Slider Arrows */}
          {slides.length > 1 && (
            <>
              <button
                type="button"
                onClick={prev}
                aria-label="Previous review"
                className="cursor-pointer absolute left-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-navy-900 shadow-md backdrop-blur-sm transition hover:border-teal-500 hover:bg-teal-600 hover:text-white md:-left-4"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next review"
                className="cursor-pointer absolute right-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-navy-900 shadow-md backdrop-blur-sm transition hover:border-teal-500 hover:bg-teal-600 hover:text-white md:-right-4"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  )
}

/* ---------------- 7. Frequently Asked Questions (2-Column Editorial Reference UI) ---------------- */
export function FAQ() {
  const half = Math.ceil(faqs.length / 2)
  const leftFaqs = faqs.slice(0, half)
  const rightFaqs = faqs.slice(half)

  const [openLeft, setOpenLeft] = useState(0)
  const [openRight, setOpenRight] = useState(0)

  const renderColumn = (items, openIdx, setOpenIdx) => (
    <div className="space-y-4">
      {items.map((item, i) => {
        const isOpen = openIdx === i
        return (
          <div key={item.q}>
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? -1 : i)}
              className={`cursor-pointer flex w-full items-center gap-3.5 rounded-2xl px-5 py-3.5 text-left transition-all duration-300 ${
                isOpen
                  ? 'bg-gradient-to-r from-[#EEF3F7] via-[#D8E4EE] to-[#B7CBD9] shadow-xs'
                  : 'bg-transparent hover:bg-slate-100/80'
              }`}
            >
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white transition ${
                  isOpen ? 'bg-[#18446E]' : 'bg-[#061523]'
                }`}
              >
                {isOpen ? <Minus className="h-3.5 w-3.5 stroke-[2.8]" /> : <Plus className="h-3.5 w-3.5 stroke-[2.8]" />}
              </span>
              <span className="font-serif text-sm font-semibold text-navy-950 sm:text-[15px]">
                {item.q}
              </span>
            </button>
            <div
              className={`grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-5 pb-3 pt-4 text-sm leading-relaxed text-slate-600">
                  {item.a}
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )

  return (
    <section id="faq" className="bg-[#F4F8FB] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className="reveal relative overflow-hidden rounded-[2rem] border border-slate-100 bg-gradient-to-b from-[#F6F9FC] via-[#FAFCFE] to-[#F1F5F9] px-6 py-14 sm:px-10 lg:px-16 lg:py-16"
          style={{
            backgroundImage:
              'radial-gradient(rgba(24,68,110,0.06) 1px, transparent 1px), linear-gradient(to bottom, #F6F9FC, #F1F5F9)',
            backgroundSize: '22px 22px, 100% 100%',
          }}
        >
          {/* Centered Two-Tone Editorial Heading */}
          <div className="mx-auto max-w-xl text-center">
            <h2 className="font-serif text-3xl font-bold leading-tight text-[#18446E] sm:text-4xl lg:text-[2.75rem]">
              Frequently Asked,
              <span className="mt-0.5 block font-semibold text-navy-950">
                Expertly{' '}
                <span
                  className="font-medium italic text-navy-900"
                  style={{ fontFamily: 'var(--font-editorial)' }}
                >
                  Answered.
                </span>
              </span>
            </h2>
          </div>

          {/* 2-Column Accordion Grid (3 left + 3 right) */}
          <div className="mt-12 grid gap-x-10 gap-y-4 lg:grid-cols-2">
            {renderColumn(leftFaqs, openLeft, setOpenLeft)}
            {renderColumn(rightFaqs, openRight, setOpenRight)}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- 8. Exact Google Maps Location (Above Footer) ---------------- */
export function LocationMap() {
  return (
    <section id="location" className="bg-[#F4F8FB] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Find MS Institute"
          line2="of"
          accent="Diagnostics."
        />

        <div className="reveal mt-10 grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-navy-900/5 lg:grid-cols-12">
          {/* Left: Location Details */}
          <div className="flex flex-col justify-between bg-navy-900 p-7 text-white sm:p-9 lg:col-span-4">
            <div>
              <h3 className="font-serif text-2xl font-extrabold leading-snug">
                MS Institute of Diagnostics
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {contact.address}
              </p>

              <ul className="mt-6 space-y-4 border-t border-white/10 pt-6 text-sm">
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
                  <div>
                    <p className="text-xs text-slate-400">Admissions &amp; Enquiries</p>
                    <a
                      href={`tel:${contact.phone.replace(/\s/g, '')}`}
                      className="font-bold text-white hover:text-teal-400"
                    >
                      {contact.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
                  <div>
                    <p className="text-xs text-slate-400">Lab Timings</p>
                    <p className="font-semibold text-white">{contact.hours}</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="mt-8 space-y-2.5">
              <a
                href={contact.mapLinkUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex w-full items-center justify-between rounded-full bg-gradient-to-r from-[#38B2C4] via-[#0C7E87] to-[#0B3A5B] py-1.5 pl-5 pr-1.5 text-sm font-semibold text-white shadow-md transition duration-300 hover:brightness-110"
              >
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4" /> Get Directions on Google Maps
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-navy-950 transition-transform duration-300 group-hover:translate-x-0.5">
                  <ChevronRight className="h-4 w-4 stroke-[2.5]" />
                </span>
              </a>
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white/10 py-3 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/20"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" /> WhatsApp {contact.displayPhone}
              </a>
            </div>
          </div>

          {/* Right: Exact Google Maps Embed */}
          <div className="min-h-[360px] bg-slate-100 lg:col-span-8 lg:min-h-[430px]">
            <iframe
              title="MS Institute of Diagnostics Location Map"
              src={contact.mapEmbedUrl}
              className="h-full min-h-[360px] w-full border-0 lg:min-h-[430px]"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- 9. Rounded Deep-Navy Dark Footer (Reference UI) ---------------- */
export function Footer() {
  return (
    <footer id="contact" className="bg-[#F4F8FB] px-4 pb-6 pt-10 sm:px-6 lg:px-8">
      <div className="reveal mx-auto max-w-7xl rounded-[2rem] bg-gradient-to-br from-[#072347] via-[#094763] to-[#0C7E87] px-7 pb-8 pt-12 text-slate-200 shadow-2xl shadow-navy-900/20 sm:px-12 lg:px-14 lg:pt-14">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Brand Column (4 cols) */}
          <div className="lg:col-span-4">
            <a href="#top" className="inline-flex items-center gap-3.5">
              <img
                src="/favicon.png?v=2"
                alt="MSID logo"
                className="h-14 w-14 rounded-full shadow-md"
              />
              <div>
                <p className="font-serif text-lg font-extrabold leading-tight tracking-wide text-white">
                  MS INSTITUTE
                </p>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#67C3D6]">
                  OF DIAGNOSTICS
                </p>
              </div>
            </a>

            <h3 className="mt-7 font-serif text-xl font-bold leading-snug text-white">
              Let&apos;s Make Things Happen —
              <br />
              Contact Us!
            </h3>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-teal-50/80 sm:text-sm">
              45 days of hands-on clinical laboratory training on real patient samples and
              automated analyzers for MLT, DMLT, BSc MLT &amp; B.Voc MLT students.
            </p>

            {/* 3 Rounded-Square Social / Quick Action Buttons */}
            <div className="mt-6 flex items-center gap-2.5">
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="MSID Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/15 text-white transition hover:bg-[#E5C158] hover:text-[#072347]"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                aria-label="MSID WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/15 text-white transition hover:bg-[#25D366] hover:text-white"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
              <a
                href={contact.mapLinkUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="MSID Location on Google Maps"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/15 text-white transition hover:bg-[#E5C158] hover:text-[#072347]"
              >
                <MapPin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right Side (8 cols): 3 Link Columns on Top + 3 Contact Info Blocks Below */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-8">
            {/* Top 3 Link Columns */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
              <div>
                <p className="font-serif text-base font-bold text-[#E5C158]">Navigation</p>
                <ul className="mt-4 space-y-2.5 text-sm text-white/90">
                  <li>
                    <a href="#top" className="transition hover:text-[#E5C158]">
                      Home
                    </a>
                  </li>
                  <li>
                    <a href="#about" className="transition hover:text-[#E5C158]">
                      About Us
                    </a>
                  </li>
                  <li>
                    <a href="#services" className="transition hover:text-[#E5C158]">
                      Services
                    </a>
                  </li>
                  <li>
                    <a href="#gallery" className="transition hover:text-[#E5C158]">
                      Gallery
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <p className="font-serif text-base font-bold text-[#E5C158]">Quick Link</p>
                <ul className="mt-4 space-y-2.5 text-sm text-white/90">
                  <li>
                    <a href="#certificates" className="transition hover:text-[#E5C158]">
                      Certificates
                    </a>
                  </li>
                  <li>
                    <a href="#reels" className="transition hover:text-[#E5C158]">
                      Lab Reels
                    </a>
                  </li>
                  <li>
                    <a href="#review-reels" className="transition hover:text-[#E5C158]">
                      Student Reviews
                    </a>
                  </li>
                  <li>
                    <a href="#faq" className="transition hover:text-[#E5C158]">
                      FAQs
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <p className="font-serif text-base font-bold text-[#E5C158]">Services</p>
                <ul className="mt-4 space-y-2.5 text-sm text-white/90">
                  <li>
                    <a href="#services" className="transition hover:text-[#E5C158]">
                      Sample Collection
                    </a>
                  </li>
                  <li>
                    <a href="#services" className="transition hover:text-[#E5C158]">
                      Machine Operation
                    </a>
                  </li>
                  <li>
                    <a href="#services" className="transition hover:text-[#E5C158]">
                      Calibration &amp; QC
                    </a>
                  </li>
                  <li>
                    <a href="#services" className="transition hover:text-[#E5C158]">
                      Report Entries
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Bottom 3 Contact Info Blocks (matching circular icon + bold value + subtext) */}
            <div className="grid gap-6 sm:grid-cols-3">
              <a
                href={`tel:${contact.phone.replace(/\s/g, '')}`}
                className="group flex items-start gap-3.5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-white transition group-hover:bg-[#E5C158] group-hover:text-[#072347]">
                  <Phone className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-serif text-sm font-bold text-white group-hover:text-[#E5C158]">
                    {contact.phone}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-teal-50/80">
                    Call or WhatsApp for next 45-day batch timings &amp; seat booking.
                  </p>
                </div>
              </a>

              <a href={`mailto:${contact.email}`} className="group flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-white transition group-hover:bg-[#E5C158] group-hover:text-[#072347]">
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate font-serif text-sm font-bold text-white group-hover:text-[#E5C158]">
                    {contact.email}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-teal-50/80">
                    Reach out for MLT, DMLT &amp; BSc MLT practical admissions.
                  </p>
                </div>
              </a>

              <a
                href={contact.mapLinkUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex items-start gap-3.5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-white transition group-hover:bg-[#E5C158] group-hover:text-[#072347]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-serif text-sm font-bold text-white group-hover:text-[#E5C158]">
                    {contact.shortLocation}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-teal-50/80">
                    {contact.hours} · Visit our live diagnostic training lab.
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Hairline Divider & Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-xs text-teal-50/80 sm:flex-row">
          <p>MS Institute of Diagnostics (MSID) · Learn • Practice • Perform</p>
          <p>Copyright © {new Date().getFullYear()} All rights reserved</p>
        </div>
      </div>
    </footer>
  )
}
