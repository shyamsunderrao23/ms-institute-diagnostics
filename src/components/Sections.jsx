import { useEffect, useRef, useState } from 'react'
import {
  CircleCheck,
  XCircle,
  Clock,
  CalendarDays,
  ArrowRight,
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
  MessageCircle,
  Star,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Quote,
} from 'lucide-react'
import {
  comparisonRows,
  services,
  trainingPillars,
  eligibility,
  documents,
  courses,
  gallery,
  galleryPosters,
  reels,
  videos,
  founder,
  testimonials,
  faqs,
  contact,
} from '../data.js'
import { SectionHeading } from './Common.jsx'
import { CheckBadgeIcon, CrossBadgeIcon } from './BrandIcons.jsx'

/* ---------------- 1. MSID vs Others Comparison Table (Reference UI) ---------------- */
export function ComparisonTable() {
  return (
    <section id="compare" className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="MSID vs Others"
          title="Here's What Sets Us Apart"
          subtitle="Compare our 45-day practical diagnostic training against conventional theory-heavy institutes."
        />

        <div className="reveal mt-10 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg shadow-navy-900/5">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="w-[26%] bg-slate-50 px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                    What Matters
                  </th>
                  <th className="w-[40%] bg-teal-600 px-6 py-4 text-sm font-bold text-white">
                    MS Institute of Diagnostics (MSID)
                  </th>
                  <th className="w-[34%] bg-slate-100 px-6 py-4 text-sm font-bold text-slate-600">
                    Other Institutes
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {comparisonRows.map(({ icon: Icon, feature, msid, others }, idx) => (
                  <tr key={feature} className={idx % 2 === 1 ? 'bg-slate-50/50' : 'bg-white'}>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3.5">
                        <Icon className="h-10 w-10 shrink-0 shadow-xs rounded-[10px]" />
                        <span className="font-semibold text-navy-900">{feature}</span>
                      </div>
                    </td>
                    <td className="bg-teal-50/35 px-6 py-4">
                      <div className="flex items-start gap-2.5">
                        <CheckBadgeIcon className="mt-0.5 h-5 w-5 shrink-0" />
                        <span className="font-medium text-navy-900">{msid}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-start gap-2.5">
                        <CrossBadgeIcon className="mt-0.5 h-5 w-5 shrink-0" />
                        <span className="text-slate-500">{others}</span>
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
    <section id="courses" className="bg-[#F4FAFA] py-16 lg:py-20">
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
              Enroll via WhatsApp <ArrowRight className="h-4 w-4" />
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
                  <MessageCircle className="h-3.5 w-3.5 text-teal-400" /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- 3. Why Choose MSID? Bento + Exact Services List & 6-Photo Strip ---------------- */
export function Services() {
  return (
    <section id="services" className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What We Offer"
          title="Why Choose MS Institute of Diagnostics?"
          subtitle="Hands-on training, real experience, and a brighter career in diagnostics — backed by real lab instruments."
        />

        {/* Bento Grid (matching reference tall left teal card + 2 stacked right cards) */}
        <div id="about" className="reveal mt-12 grid gap-6 lg:grid-cols-12">
          {/* Tall Left Brand Card */}
          <div className="flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-teal-600 via-teal-700 to-navy-900 p-7 text-white shadow-xl lg:col-span-5">
            <div>
              <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-teal-100">
                Learn • Practice • Perform
              </span>
              <h3 className="mt-4 font-serif text-3xl font-extrabold leading-tight">
                Unmatched Practical Lab Exposure
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-teal-50/90">
                Unlike classroom courses, MSID trains you inside a real clinical diagnostic workflow with real
                patient samples, daily instrument practice, report interpretation, and quality control.
              </p>
            </div>
            <div className="mt-6 overflow-hidden rounded-2xl ring-1 ring-white/20">
              <img
                src="/images/lab-workbench.jpg"
                alt="MSID diagnostic lab instruments"
                className="h-56 w-full object-cover"
              />
            </div>
          </div>

          {/* Right Column: Founder Card + Lab Workflow Card */}
          <div className="grid gap-6 lg:col-span-7">
            {/* Founder & Lead Teacher Card */}
            <div className="grid items-center gap-6 overflow-hidden rounded-3xl border border-slate-200 bg-[#F4FAFA] p-6 sm:grid-cols-12 sm:p-7">
              <div className="sm:col-span-8">
                <span className="inline-block rounded-full bg-navy-900 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                  {founder.role}
                </span>
                <h3 className="mt-3 font-serif text-2xl font-extrabold text-navy-900">
                  Direct Mentorship From Our Founder &amp; Teacher
                </h3>
                <div className="mt-3 flex items-start gap-2 text-sm text-slate-600">
                  <Quote className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                  <p className="leading-relaxed">{founder.quote}</p>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {founder.highlights.map((h) => (
                    <span
                      key={h}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-navy-900 ring-1 ring-slate-200"
                    >
                      <CircleCheck className="h-3.5 w-3.5 text-teal-600" /> {h}
                    </span>
                  ))}
                </div>
              </div>
              <div className="sm:col-span-4">
                <div className="mx-auto max-w-[190px] overflow-hidden rounded-2xl bg-white p-1 shadow-md ring-1 ring-teal-200">
                  <img
                    src={founder.image}
                    alt="Founder and Lead Teacher at MSID"
                    className="aspect-[4/4.5] w-full rounded-xl object-cover object-top"
                  />
                </div>
              </div>
            </div>

            {/* 2x3 Exact Iconic Program Highlights Card */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-600">
                  6 Core Training Highlights
                </p>
                <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-navy-900 ring-1 ring-teal-200">
                  Fee Only ₹9,999/- · 45 Days
                </span>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {trainingPillars.map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex items-center gap-3.5 rounded-xl p-2 hover:bg-slate-50">
                    <Icon className="h-11 w-11 shrink-0 rounded-xl shadow-xs" />
                    <div>
                      <h4 className="font-serif text-sm font-bold leading-snug text-navy-900">{title}</h4>
                      <p className="text-xs text-slate-500">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Exact 6-Card Visual Lab Modules Strip */}
        <div className="reveal mt-10 rounded-3xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-600">
                Hands-On Lab Modules Covered
              </p>
              <h3 className="mt-1 font-serif text-xl font-extrabold text-navy-900 sm:text-2xl">
                Every Major Diagnostic Test &amp; Analyzer You Will Master
              </h3>
            </div>
            <div className="inline-flex flex-wrap items-center gap-2 rounded-xl bg-navy-900 px-3.5 py-2 text-xs font-bold text-white">
              <span>MLT</span>
              <span className="text-teal-400">|</span>
              <span>DMLT</span>
              <span className="text-teal-400">|</span>
              <span>BSc MLT</span>
              <span className="text-teal-400">|</span>
              <span>B.Voc MLT</span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {services.map((s) => (
              <div
                key={s.title}
                className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-2.5 text-center transition duration-300 hover:-translate-y-1 hover:border-teal-400 hover:shadow-lg"
              >
                <div className="aspect-[16/10] overflow-hidden rounded-xl bg-slate-100">
                  <img
                    src={s.image}
                    alt={`${s.title} ${s.subtitle}`}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <h4 className="mt-3 font-serif text-sm font-bold leading-tight text-navy-900">
                  {s.title}
                </h4>
                <p className="mt-0.5 text-xs font-medium leading-snug text-slate-500">
                  {s.subtitle}
                </p>
              </div>
            ))}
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
    <section id="videos" className="bg-[#F4FAFA] py-16 lg:py-20">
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
                    className={`flex w-full items-center gap-3 rounded-2xl p-2 text-left transition ${
                      i === active ? 'bg-teal-50 ring-1 ring-teal-500/40' : 'hover:bg-slate-50'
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
              <MessageCircle className="h-4 w-4 text-teal-400" /> Book a Live Lab Visit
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
          el.play().catch(() => {})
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
      el.play().catch(() => {})
    }
  }, [isUnmuted])

  return (
    <div className="group relative aspect-[9/16] w-72 shrink-0 snap-start overflow-hidden rounded-[2rem] bg-navy-950 shadow-xl ring-2 ring-slate-100 transition duration-300 hover:ring-teal-400 sm:w-80 lg:w-[320px]">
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
          className={`flex h-10 w-10 items-center justify-center rounded-full shadow-md backdrop-blur transition ${
            isUnmuted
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
  const [showAllReels, setShowAllReels] = useState(false)
  const reelsRowRef = useRef(null)

  const scrollReels = (dir) => {
    const el = reelsRowRef.current
    if (!el) return
    el.scrollBy({ left: dir * 680, behavior: 'smooth' })
  }

  const toggleMute = (id) => {
    setUnmutedId((curr) => (curr === id ? null : id))
  }

  return (
    <section id="gallery" className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Images & Reels"
          title="Life Inside MS Institute of Diagnostics"
          subtitle="Explore our practical lab sessions, equipment gallery, and real lab reels."
        />

        {/* Bento Collage Gallery Grid (Poster + 6 real center & lab photos) */}
        <div className="mt-12 grid auto-rows-[200px] grid-cols-2 gap-4 md:grid-cols-4">
          {gallery.map((g) => (
            <button
              key={g.src}
              type="button"
              onClick={() => setPreview(g)}
              className={`reveal group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 shadow-sm transition hover:shadow-xl ${g.span || ''}`}
            >
              <img
                src={g.src}
                alt={g.alt}
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/10 to-transparent opacity-0 transition group-hover:opacity-100" />
              <span className="absolute bottom-3.5 left-3.5 right-3.5 translate-y-2 text-left text-xs font-semibold text-white opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100 sm:text-sm">
                {g.alt}
              </span>
            </button>
          ))}
        </div>

        {/* 4 Full Uncropped Posters — 2 per row */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {galleryPosters.map((p) => (
            <button
              key={p.src}
              type="button"
              onClick={() => setPreview(p)}
              className="reveal group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition hover:shadow-xl"
            >
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                className="h-auto w-full object-contain"
              />
            </button>
          ))}
        </div>

        {/* All Real MSID Reels (inline autoplay, sound only on mute button click) */}
        <div id="reels" className="mt-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-600">
                Real Lab Reels ({reels.length} Videos)
              </p>
              <h3 className="mt-1 font-serif text-2xl font-extrabold text-navy-900">
                Watch Our Latest Reels
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-teal-200 bg-teal-50 px-4 py-2 text-xs font-bold text-teal-700 transition hover:bg-teal-600 hover:text-white"
              >
                Follow on Instagram
              </a>
              {!showAllReels && (
                <>
                  <button
                    type="button"
                    onClick={() => scrollReels(-1)}
                    aria-label="Scroll reels left"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-navy-900 shadow-xs transition hover:border-teal-500 hover:bg-teal-50"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollReels(1)}
                    aria-label="Scroll reels right"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-navy-900 shadow-xs transition hover:border-teal-500 hover:bg-teal-50"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={() => setShowAllReels((s) => !s)}
                className="rounded-full bg-navy-900 px-4 py-2 text-xs font-bold text-white transition hover:bg-teal-600"
              >
                {showAllReels ? 'Switch to Slider' : `View All ${reels.length} Reels`}
              </button>
            </div>
          </div>

          {showAllReels ? (
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {reels.map((r) => (
                <div key={r.id} className="flex justify-center [&>div]:w-full">
                  <ReelCard
                    reel={r}
                    isUnmuted={unmutedId === r.id}
                    onToggleMute={() => toggleMute(r.id)}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div
              ref={reelsRowRef}
              className="no-scrollbar -mx-4 mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 sm:mx-0 sm:px-0"
            >
              {reels.map((r) => (
                <ReelCard
                  key={r.id}
                  reel={r}
                  isUnmuted={unmutedId === r.id}
                  onToggleMute={() => toggleMute(r.id)}
                />
              ))}
            </div>
          )}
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

/* ---------------- 6. Student Reviews (Reference UI) ---------------- */
export function Testimonials() {
  return (
    <section className="bg-[#F4FAFA] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Student Feedback"
          title="What Our Students Say"
          subtitle="Real stories from MLT, DMLT, and BSc MLT students trained at MSID."
        />

        <div className="reveal mt-10 grid gap-5 md:grid-cols-4">
          {/* Rating Summary Card */}
          <div className="flex flex-col justify-center rounded-2xl border border-teal-200/80 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-1 text-gold-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="mt-3 font-serif text-4xl font-extrabold text-navy-900 tabular-nums">4.9 / 5</p>
            <p className="mt-1 text-xs font-semibold text-teal-700">Student Practical Rating</p>
            <p className="mt-3 text-xs leading-relaxed text-slate-500">
              Rated highly for daily hands-on lab access, real samples, and personal guidance in {contact.shortLocation}.
            </p>
          </div>

          {testimonials.map((t) => (
            <div
              key={t.name}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm"
            >
              <div>
                <div className="flex items-center gap-0.5 text-gold-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">&ldquo;{t.text}&rdquo;</p>
              </div>
              <div className="mt-5 border-t border-slate-100 pt-3">
                <p className="font-serif text-sm font-bold text-navy-900">{t.name}</p>
                <p className="text-xs text-teal-700">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- 7. Frequently Asked Questions Accordion (Reference UI) ---------------- */
export function FAQ() {
  const [openIdx, setOpenIdx] = useState(0)

  return (
    <section id="faq" className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about our 45-day practical training program."
        />

        <div className="reveal mt-10 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
          {faqs.map((item, i) => {
            const isOpen = openIdx === i
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition hover:bg-slate-50"
                >
                  <span className="font-serif text-sm font-bold text-navy-900 sm:text-base">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-teal-600 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm leading-relaxed text-slate-600">
                    {item.a}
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

/* ---------------- 8. Exact Google Maps Location (Above Footer) ---------------- */
export function LocationMap() {
  return (
    <section id="location" className="bg-[#F4FAFA] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Visit Us"
          title="Find MS Institute of Diagnostics"
          subtitle="Visit our diagnostic lab in Nizampet, Hyderabad to see our instruments and meet our faculty."
        />

        <div className="reveal mt-10 grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-navy-900/5 lg:grid-cols-12">
          {/* Left: Location Details */}
          <div className="flex flex-col justify-between bg-navy-900 p-7 text-white sm:p-9 lg:col-span-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-teal-400">
                <MapPin className="h-3.5 w-3.5" /> Exact Lab Location
              </span>
              <h3 className="mt-4 font-serif text-2xl font-extrabold leading-snug">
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
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-teal-600 py-3 text-sm font-bold text-white transition hover:bg-teal-500"
              >
                <MapPin className="h-4 w-4" /> Get Directions on Google Maps
              </a>
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white/10 py-3 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/20"
              >
                <MessageCircle className="h-4 w-4 text-teal-400" /> WhatsApp {contact.displayPhone}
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

/* ---------------- 9. Clean CTA Banner & Light Footer (Reference UI) ---------------- */
export function Footer() {
  return (
    <footer id="contact" className="border-t border-slate-200 bg-[#F8FBFB]">
      {/* Compact Contact Strip */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-r from-navy-900 via-navy-900 to-teal-700 p-8 text-white shadow-xl md:flex-row md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-400">
              Admissions Open · {contact.shortLocation}
            </p>
            <h3 className="mt-2 font-serif text-2xl font-extrabold sm:text-3xl">
              Join the Next 45-Day Practical Batch — Only ₹9,999/-
            </h3>
            <p className="mt-1.5 text-sm text-slate-300">
              MLT | DMLT | BSc MLT | B.Voc MLT · Real Patient Samples &amp; Instrument Training
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`tel:${contact.phone.replace(/\s/g, '')}`}
              className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-sm font-extrabold text-navy-950 transition hover:bg-gold-400"
            >
              <Phone className="h-4 w-4" /> {contact.displayPhone}
            </a>
            <a
              href={`https://wa.me/${contact.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-navy-900 transition hover:bg-teal-50"
            >
              <MessageCircle className="h-4 w-4 text-teal-600" /> WhatsApp Now
            </a>
          </div>
        </div>

        {/* Multi-column Clean Footer */}
        <div className="mt-12 grid gap-8 border-b border-slate-200 pb-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <img src="/msid-logo.png" alt="MSID" className="h-11 w-auto" />
            <p className="mt-3 text-xs font-bold uppercase tracking-[0.15em] text-teal-700">
              Learn • Practice • Perform
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-500">
              Hands-on diagnostic laboratory training institute helping MLT, DMLT, BSc MLT &amp; B.Voc MLT students
              build real clinical experience.
            </p>
          </div>

          <div>
            <p className="font-serif text-sm font-bold text-navy-900">Quick Links</p>
            <ul className="mt-3 space-y-2 text-xs text-slate-600">
              <li><a href="#compare" className="hover:text-teal-600">MSID vs Others</a></li>
              <li><a href="#courses" className="hover:text-teal-600">45 Days Fee (₹9,999)</a></li>
              <li><a href="#services" className="hover:text-teal-600">Lab Modules &amp; Services</a></li>
              <li><a href="#videos" className="hover:text-teal-600">Lab Videos</a></li>
              <li><a href="#faq" className="hover:text-teal-600">FAQ</a></li>
            </ul>
          </div>

          <div>
            <p className="font-serif text-sm font-bold text-navy-900">Lab Modules</p>
            <ul className="mt-3 space-y-2 text-xs text-slate-600">
              {services.map((s) => (
                <li key={s.title}>
                  {s.title} {s.subtitle}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-serif text-sm font-bold text-navy-900">Contact &amp; Location</p>
            <ul className="mt-3 space-y-2.5 text-xs text-slate-600">
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600" />
                <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="font-semibold text-navy-900 hover:text-teal-600">
                  {contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600" />
                <span>{contact.address}</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600" />
                <span>{contact.hours}</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600" />
                <span>{contact.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} MS Institute of Diagnostics (MSID). All rights reserved.</p>
          <p>
            Follow us on Instagram:{' '}
            <a
              href={contact.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-navy-900 underline-offset-2 hover:text-teal-600 hover:underline"
            >
              @msinstituteofdiagnostics
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
