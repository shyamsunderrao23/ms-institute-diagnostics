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
  Star,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Quote,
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
    <section id="compare" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Here's What Sets Us Apart"
          subtitle="Compare our 45-day practical diagnostic training against conventional theory-heavy institutes."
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

/* ---------------- 3. Why Choose MSID? Bento + Exact Services List & 6-Photo Strip ---------------- */
export function Services() {
  return (
    <section id="about" className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What We Offer"
          title="Why Choose MS Institute of Diagnostics?"
          subtitle="Hands-on training, real experience, and a brighter career in diagnostics — backed by real lab instruments."
        />

        {/* About Us: Full Uncropped founder.png on Left + Clean Content on Right (no card boxes) */}
        <div className="reveal mt-12 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Full Uncropped Founder Image (no card wrapper) */}
          <div className="lg:col-span-5">
            <img
              src="/images/founder.png"
              alt="Founder and Lead Teacher at MS Institute of Diagnostics"
              className="h-auto w-full rounded-2xl object-contain"
            />
          </div>

          {/* Right: Clean About MSID & Founder Mentorship Content (no card boxes) */}
          <div className="flex flex-col gap-7 lg:col-span-7">
            <div>
              <h3 className="font-serif text-2xl font-extrabold leading-tight text-navy-900 sm:text-3xl">
                About MS Institute of Diagnostics
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                MS Institute of Diagnostics (MSID), located in <strong className="text-navy-900">Nizampet, Hyderabad</strong>,
                bridges the gap between classroom theory and real diagnostic laboratory work. Unlike theory-heavy courses,
                our 45-day practical program puts students directly in front of real patient samples, CBC cell counters,
                biochemistry analyzers, and daily quality control.
              </p>

              <div className="mt-5 flex items-start gap-2.5 border-l-4 border-teal-600 pl-4 text-sm text-slate-600">
                <Quote className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" />
                <p className="leading-relaxed">{founder.quote}</p>
              </div>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {founder.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2 text-xs font-semibold text-navy-900 sm:text-sm"
                  >
                    <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 2x3 Exact Iconic Program Highlights (clean, no card box) */}
            <div className="border-t border-slate-200 pt-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-600">
                  6 Core Training Highlights
                </p>
                <span className="text-xs font-extrabold text-navy-900">
                  Fee Only ₹9,999/- · 45 Days
                </span>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {trainingPillars.map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex items-center gap-3.5 py-1.5">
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
      </div>
    </section>
  )
}

/* ---------------- 3B. Dedicated Practical Services & Complete Lab Workflow ---------------- */
export function PracticalServices() {
  return (
    <section id="services" className="border-y border-slate-200/80 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Our Practical Training Services" />

        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-8 sm:gap-y-12 lg:mt-14 lg:grid-cols-4">
          {practicalServices.map(({ step, image, title, desc }) => (
            <div key={title} className="reveal flex flex-col items-center text-center">
              <div className="flex h-32 w-full items-center justify-center overflow-hidden sm:h-40 lg:h-44">
                <img
                  src={image}
                  alt={title}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="mt-3 flex items-center justify-center gap-1.5 sm:mt-5 sm:gap-2">
                <span className="font-serif text-sm font-extrabold tracking-wider text-teal-600">
                  {step}
                </span>
                <h3 className="font-serif text-base font-extrabold leading-snug text-navy-900 sm:text-xl lg:text-[1.35rem]">
                  {title}
                </h3>
              </div>
              <p className="mt-2 hidden text-sm leading-relaxed text-slate-600 lg:block">{desc}</p>
            </div>
          ))}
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
    <section id="gallery" className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Images & Reels"
          title="Life Inside MS Institute of Diagnostics"
          subtitle="Explore our practical lab sessions, equipment gallery, and real lab reels."
        />

        {/* Responsive Mobile Slider (only on mobile/tablet < md) */}
        <div className="relative mt-8 md:hidden">
          <div className="overflow-hidden rounded-2xl">
            <div
              className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
              style={{ transform: `translateX(-${galleryIdx * 100}%)` }}
            >
              {gallery.map((g) => (
                <button
                  key={g.src}
                  type="button"
                  onClick={() => setPreview(g)}
                  className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 shadow-sm"
                >
                  <img
                    src={g.src}
                    alt={g.alt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent" />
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
            className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy-900 shadow-lg backdrop-blur-sm transition hover:bg-teal-600 hover:text-white"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={nextGallery}
            aria-label="Next gallery photo"
            className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy-900 shadow-lg backdrop-blur-sm transition hover:bg-teal-600 hover:text-white"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Desktop Bento Collage Gallery Grid (all 18 real images) */}
        <div className="mt-12 hidden auto-rows-[200px] gap-4 md:grid md:grid-cols-4">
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

        {/* Student Certificate Gallery — Responsive mobile slider + Desktop Bento */}
        <div id="certificates" className="mt-20">
          <SectionHeading title="Student Certificate Gallery" />

          {/* Responsive Mobile Slider (only on mobile/tablet < md) */}
          <div className="relative mt-8 md:hidden">
            <div className="overflow-hidden rounded-2xl">
              <div
                className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                style={{ transform: `translateX(-${certIdx * 100}%)` }}
              >
                {certificateGallery.map((c) => (
                  <button
                    key={c.src}
                    type="button"
                    onClick={() => setPreview(c)}
                    className="relative flex aspect-[3/4] w-full shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-50 shadow-sm"
                  >
                    <img
                      src={c.src}
                      alt={c.alt}
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/80 via-navy-950/20 to-transparent px-4 pb-3.5 pt-8">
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
              className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy-900 shadow-lg backdrop-blur-sm transition hover:bg-teal-600 hover:text-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={nextCert}
              aria-label="Next certificate"
              className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy-900 shadow-lg backdrop-blur-sm transition hover:bg-teal-600 hover:text-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Desktop Bento Certificate Gallery (unchanged) */}
          <div className="hidden md:block">
            {/* Row 1: Featured wide Certificate #1 + Certificate #2 */}
            <div className="mt-12 grid auto-rows-[210px] grid-cols-2 gap-4 md:grid-cols-12">
              {certificateGallery.slice(0, 2).map((c) => (
                <button
                  key={c.src}
                  type="button"
                  onClick={() => setPreview(c)}
                  className={`reveal group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 shadow-sm transition hover:shadow-xl ${c.span || ''}`}
                >
                  <img
                    src={c.src}
                    alt={c.alt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/10 to-transparent opacity-0 transition group-hover:opacity-100" />
                  <span className="absolute bottom-3.5 left-3.5 right-3.5 translate-y-2 text-left text-xs font-semibold text-white opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100 sm:text-sm">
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
                  className="reveal group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 shadow-sm transition hover:shadow-xl"
                >
                  <img
                    src={c.src}
                    alt={c.alt}
                    loading="lazy"
                    className="block h-auto w-full object-contain transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/10 to-transparent opacity-0 transition group-hover:opacity-100" />
                  <span className="absolute bottom-3.5 left-3.5 right-3.5 translate-y-2 text-left text-xs font-semibold text-white opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100 sm:text-sm">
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
                  className="reveal group relative aspect-[8/15] overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 shadow-sm transition hover:shadow-xl"
                >
                  <img
                    src={c.src}
                    alt={c.alt}
                    loading="lazy"
                    className="h-full w-full object-cover object-bottom transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/10 to-transparent opacity-0 transition group-hover:opacity-100" />
                  <span className="absolute bottom-3.5 left-3.5 right-3.5 translate-y-2 text-left text-xs font-semibold text-white opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100 sm:text-sm">
                    {c.alt}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Wide container so 4 full-size reels fit completely in each slide with zero cut-off */}
      <div id="reels" className="mx-auto mt-16 max-w-[1440px] px-4 sm:px-6 lg:px-8">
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
            <div className="hidden items-center gap-2 lg:flex">
              <span className="px-2 text-xs font-bold text-slate-500 tabular-nums">
                {safeReelPage + 1} / {reelSlides.length}
              </span>
              <button
                type="button"
                onClick={prevReels}
                aria-label="Previous reels"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-navy-900 shadow-xs transition hover:border-teal-500 hover:bg-teal-50"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={nextReels}
                aria-label="Next reels"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-navy-900 shadow-xs transition hover:border-teal-500 hover:bg-teal-50"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="relative mt-6">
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
            className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy-900 shadow-lg backdrop-blur-sm transition hover:bg-teal-600 hover:text-white lg:hidden"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={nextReels}
            aria-label="Next reel"
            className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy-900 shadow-lg backdrop-blur-sm transition hover:bg-teal-600 hover:text-white lg:hidden"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Our Student Reviews Section (directly below Watch Our Latest Reels) */}
      <div id="review-reels" className="mx-auto mt-16 max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-600">
              Student Stories ({reviewReels.length} Videos)
            </p>
            <h3 className="mt-1 font-serif text-2xl font-extrabold text-navy-900">
              Our Student Reviews
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={contact.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-teal-200 bg-teal-50 px-4 py-2 text-xs font-bold text-teal-700 transition hover:bg-teal-600 hover:text-white"
            >
              More Reviews on Instagram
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
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-navy-900 shadow-xs transition hover:border-teal-500 hover:bg-teal-50"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={nextReviews}
                  aria-label="Next student reviews"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-navy-900 shadow-xs transition hover:border-teal-500 hover:bg-teal-50"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="relative mt-6">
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
                className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy-900 shadow-lg backdrop-blur-sm transition hover:bg-teal-600 hover:text-white lg:hidden"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={nextReviews}
                aria-label="Next student review"
                className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy-900 shadow-lg backdrop-blur-sm transition hover:bg-teal-600 hover:text-white lg:hidden"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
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
  const getPerSlide = () => {
    if (typeof window === 'undefined') return 4
    if (window.innerWidth < 640) return 1
    if (window.innerWidth < 1024) return 2
    return 4
  }

  const [perSlide, setPerSlide] = useState(getPerSlide)
  const [page, setPage] = useState(0)

  useEffect(() => {
    const onResize = () => setPerSlide(getPerSlide())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const cards = [
    { type: 'summary', id: 'rating-summary' },
    ...testimonials.map((t) => ({ type: 'review', id: t.name, ...t })),
  ]

  const slides = []
  for (let i = 0; i < cards.length; i += perSlide) {
    slides.push(cards.slice(i, i + perSlide))
  }

  const safePage = Math.min(page, Math.max(0, slides.length - 1))
  const prev = () => setPage((safePage - 1 + slides.length) % slides.length)
  const next = () => setPage((safePage + 1) % slides.length)

  return (
    <section className="bg-[#F4FAFA] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Student Feedback"
          title="What Our Students Say"
          subtitle="Real stories from MLT, DMLT, and BSc MLT students trained at MSID."
        />

        <div className="reveal relative mt-10">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
              style={{ transform: `translateX(-${safePage * 100}%)` }}
            >
              {slides.map((group, idx) => (
                <div
                  key={idx}
                  className="grid w-full shrink-0 grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
                >
                  {group.map((item) =>
                    item.type === 'summary' ? (
                      <div
                        key={item.id}
                        className="flex flex-col justify-center rounded-2xl border border-teal-200/80 bg-white px-12 py-6 shadow-sm lg:p-6"
                      >
                        <div className="flex items-center gap-1 text-gold-500">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="h-4 w-4 fill-current" />
                          ))}
                        </div>
                        <p className="mt-3 font-serif text-4xl font-extrabold text-navy-900 tabular-nums">
                          4.9 / 5
                        </p>
                        <p className="mt-1 text-xs font-semibold text-teal-700">
                          Student Practical Rating
                        </p>
                        <p className="mt-3 text-xs leading-relaxed text-slate-500">
                          Rated highly for daily hands-on lab access, real samples, and personal
                          guidance in {contact.shortLocation}.
                        </p>
                      </div>
                    ) : (
                      <div
                        key={item.id}
                        className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white px-12 py-6 shadow-sm lg:p-6"
                      >
                        <div>
                          <div className="flex items-center gap-0.5 text-gold-500">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="h-3.5 w-3.5 fill-current" />
                            ))}
                          </div>
                          <p className="mt-3 text-sm leading-relaxed text-slate-600">
                            &ldquo;{item.text}&rdquo;
                          </p>
                        </div>
                        <div className="mt-5 border-t border-slate-100 pt-3">
                          <p className="font-serif text-sm font-bold text-navy-900">{item.name}</p>
                          <p className="text-xs text-teal-700">{item.role}</p>
                        </div>
                      </div>
                    ),
                  )}
                </div>
              ))}
            </div>
          </div>

          {slides.length > 1 && (
            <>
              <button
                type="button"
                onClick={prev}
                aria-label="Previous review"
                className="absolute left-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-navy-900 shadow-md backdrop-blur-sm transition hover:border-teal-500 hover:bg-teal-600 hover:text-white lg:hidden"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next review"
                className="absolute right-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-navy-900 shadow-md backdrop-blur-sm transition hover:border-teal-500 hover:bg-teal-600 hover:text-white lg:hidden"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </>
          )}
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
                    className={`h-5 w-5 shrink-0 text-teal-600 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''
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
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" /> WhatsApp Now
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
              <li><a href="#compare" className="hover:text-teal-600">What Sets Us Apart</a></li>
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
