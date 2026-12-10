import { useEffect, useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { trustStrip, contact } from '../data.js'
import { WhatsAppIcon } from './BrandIcons.jsx'

const heroModules = [
  {
    id: 'program',
    tab: '45-Day Program',
    bgImage: '/images/gallery/gallery-18.jpeg',
    bgPos: 'object-[55%_center] lg:object-center',
    bgAlt: 'MSID biochemistry analyzer, microscope and micropipettes workbench',
  },
  {
    id: 'cbc',
    tab: 'CBC & Hematology',
    bgImage: '/images/gallery/gallery-9.jpeg',
    bgPos: 'object-[36%_center] lg:object-center',
    bgAlt: 'MSID CounCell-21 automated hematology cell counter and sample racks',
  },
  {
    id: 'biochemistry',
    tab: 'Biochemistry',
    bgImage: '/images/gallery/gallery-18.jpeg',
    bgPos: 'object-[55%_center] lg:object-center',
    bgAlt: 'MSID OS-3000M biochemistry analyzer and lab instruments',
  },
  {
    id: 'processing',
    tab: 'Sample Processing',
    bgImage: '/images/gallery/gallery-7.jpeg',
    bgPos: 'object-center',
    bgAlt: 'MSID centrifuge, vacutainers and sample collection workbench',
  },
  {
    id: 'workflow',
    tab: 'Lab Workflow',
    bgImage: '/images/gallery/gallery-16.jpeg',
    bgPos: 'object-[55%_center] lg:object-center',
    bgAlt: 'MSID lab reporting workstation, reference charts and analyzer',
  },
]

export default function VideoHero() {
  const [activeIdx, setActiveIdx] = useState(0)
  const [studentCount, setStudentCount] = useState(1)

  useEffect(() => {
    const target = 100
    const duration = 3800
    let rafId = 0

    const startTimeout = setTimeout(() => {
      const startTime = performance.now()
      const tick = (now) => {
        const elapsed = now - startTime
        const progress = Math.min(elapsed / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 1.6)
        const value = Math.max(1, Math.round(1 + eased * (target - 1)))
        setStudentCount(value)
        if (progress < 1) {
          rafId = requestAnimationFrame(tick)
        }
      }
      rafId = requestAnimationFrame(tick)
    }, 800)

    return () => {
      clearTimeout(startTimeout)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <section id="top" className="bg-[#F4F8FB]">
      {/* Full-Bleed Screen-Fit Editorial Hero (mobile, tablet, laptop & desktop) */}
      <div className="relative flex h-[100svh] min-h-[580px] max-h-[960px] w-full flex-col justify-between overflow-hidden bg-[#06182E] pt-24 pb-6 text-white sm:pt-28 sm:pb-8 lg:pt-28 lg:pb-10">
        {/* Background Real MSID Lab Photo */}
        {heroModules.map((m, idx) => (
          <img
            key={m.id}
            src={m.bgImage}
            alt={m.bgAlt}
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${m.bgPos} ${
              idx === activeIdx ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}

        {/* Moody Editorial Dark Scrim (balanced on mobile, exact original left-to-right gradient on desktop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#041427]/60 lg:bg-transparent lg:bg-gradient-to-r lg:from-[#041427]/92 lg:via-[#072347]/72 lg:to-[#061A30]/45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#041427]/85 via-transparent to-[#041427]/45"
        />

        {/* Main Left-Aligned Editorial Copy (pixel-aligned with MSID logo left edge) */}
        <div className="relative z-10 flex w-full flex-1 flex-col justify-center px-4 py-4 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-7xl px-5 sm:px-7">
            {/* Two-Tone Editorial Display Headline */}
            <h1 className="max-w-2xl font-serif text-4xl font-extrabold leading-[1.04] tracking-tight text-white sm:text-5xl md:text-6xl xl:text-[4.5rem]">
              <span className="animate-hero-reveal block" style={{ animationDelay: '250ms' }}>
                Practical training.
              </span>
              <span
                className="animate-hero-reveal mt-1 block font-medium italic text-[#E5C158]"
                style={{ fontFamily: 'var(--font-editorial)', animationDelay: '650ms' }}
              >
                Real lab skills.
              </span>
            </h1>

            {/* Concise Supporting Copy */}
            <p
              className="animate-hero-reveal mt-4 max-w-md text-sm leading-relaxed text-white/85 sm:mt-5 sm:text-base"
              style={{ animationDelay: '1050ms' }}
            >
              45 days of hands-on clinical lab training on real patient samples and automated
              analyzers for MLT, DMLT, BSc MLT &amp; B.Voc MLT students.
            </p>

            {/* Dual Pill CTAs */}
            <div
              className="animate-hero-reveal mt-6 flex flex-wrap items-center gap-3 sm:mt-7"
              style={{ animationDelay: '1400ms' }}
            >
              <a
                href="#contact"
                className="group inline-flex items-center gap-3.5 rounded-full bg-gradient-to-r from-[#38B2C4] via-[#0C7E87] to-[#0B3A5B] py-1.5 pl-6 pr-1.5 text-sm font-semibold text-white shadow-lg shadow-navy-950/30 transition duration-300 hover:shadow-xl hover:brightness-110 sm:text-base"
              >
                <span>Enroll Now</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-navy-950 transition-transform duration-300 group-hover:translate-x-0.5">
                  <ChevronRight className="h-4 w-4 stroke-[2.5]" />
                </span>
              </a>
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/10 py-1.5 pl-5 pr-1.5 text-sm font-semibold text-white backdrop-blur-md transition duration-300 hover:bg-white/20"
              >
                <span>WhatsApp</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#25D366] transition-transform duration-300 group-hover:scale-105">
                  <WhatsAppIcon className="h-5 w-5" />
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Row: Interactive Module Pill Tabs (Left) + Frosted Glass Student Stat Card (Right) */}
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8">
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-5 sm:px-7 lg:flex-row lg:items-end lg:justify-between">
            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
              {heroModules.map((m, idx) => {
                const isActive = idx === activeIdx
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    style={{ animationDelay: `${1500 + idx * 220}ms` }}
                    className={`animate-hero-reveal cursor-pointer shrink-0 rounded-2xl px-4 py-2.5 text-xs font-bold transition duration-300 sm:text-sm ${
                      isActive
                        ? 'bg-white text-navy-950 shadow-lg'
                        : 'border border-white/20 bg-white/10 text-white/90 backdrop-blur-md hover:bg-white/20'
                    }`}
                  >
                    {m.tab}
                  </button>
                )
              })}
            </div>

            {/* Frosted Glass Trained Students Stat Card (matching reference) */}
            <div
              className="animate-hero-reveal w-fit shrink-0 rounded-3xl border border-white/40 bg-white/80 px-6 py-4 text-navy-950 shadow-[0_16px_40px_rgba(4,26,54,0.28)] backdrop-blur-xl"
              style={{ animationDelay: '1500ms' }}
            >
              <div className="flex items-center gap-4">
                <span className="min-w-[5.2rem] font-serif text-4xl font-extrabold leading-none tracking-tight text-navy-950 tabular-nums sm:min-w-[6.2rem] sm:text-[2.75rem]">
                  {studentCount}+
                </span>
                <p className="text-sm font-semibold leading-tight text-navy-900 sm:text-base">
                  Certified MLT
                  <br />
                  students
                </p>
              </div>
              <div className="mt-3.5 flex items-center gap-3">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-white p-1.5 shadow-sm">
                  {[
                    { src: '/images/certificates/certi3.jpeg', alt: 'MSID Certified Student 1' },
                    { src: '/images/certificates/certi4.jpeg', alt: 'MSID Certified Student 2' },
                    { src: '/images/certificates/certi5.jpeg', alt: 'MSID Certified Student 3' },
                  ].map((s) => (
                    <img
                      key={s.src}
                      src={s.src}
                      alt={s.alt}
                      className="h-10 w-10 rounded-full object-cover object-top ring-1 ring-slate-200/80"
                    />
                  ))}
                </div>
                <svg
                  viewBox="0 0 28 28"
                  fill="none"
                  className="h-7 w-7 text-white drop-shadow-xs"
                  aria-hidden="true"
                >
                  <path
                    d="M14 2V26M3.6 8L24.4 20M24.4 8L3.6 20"
                    stroke="currentColor"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5-Item Editorial Trust Strip (MSID logo Navy-to-Teal bg card on #F4F8FB canvas) */}
      <div className="bg-[#F4F8FB] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="reveal mx-auto max-w-7xl rounded-3xl bg-gradient-to-r from-[#072347] via-[#0A4D68] to-[#0C7E87] p-4 shadow-xl shadow-navy-900/15 sm:p-5">
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
            {trustStrip.map(({ icon: Icon, label, sub }) => (
              <div
                key={label}
                className="reveal flex items-center gap-3 rounded-2xl border border-white/80 bg-white/95 px-4 py-3.5 shadow-sm transition duration-300 hover:bg-white hover:shadow-md"
              >
                <div className="shrink-0 overflow-hidden rounded-xl shadow-xs">
                  <Icon className="h-9 w-9 sm:h-10 sm:w-10" />
                </div>
                <div className="min-w-0">
                  <p className="font-serif text-xs font-bold leading-snug text-navy-950 sm:text-[13px]">
                    {label}
                  </p>
                  {sub && (
                    <p className="truncate text-[11px] font-medium text-teal-700">{sub}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
