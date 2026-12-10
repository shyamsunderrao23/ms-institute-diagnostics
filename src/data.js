import {
  ClipboardCheck,
  Syringe,
  RefreshCw,
  FlaskConical,
  Cpu,
  SlidersHorizontal,
  FileCheck2,
  Monitor,
  Microscope,
} from 'lucide-react'
import {
  LabFlaskIcon,
  AnalyzerMachineIcon,
  FeeTagIcon,
  ReportQCIcon,
  MentorIcon,
  SampleTubeIcon,
  CertificateSealIcon,
  LocationPinIcon,
  CalendarDaysIcon,
} from './components/BrandIcons.jsx'

export const contact = {
  phone: '+91 96180 18855',
  displayPhone: '96180 18855',
  whatsapp: '919618018855',
  email: 'info@msidiagnostics.in',
  address: 'MS Institute of Diagnostics, Nizampet, Hyderabad',
  shortLocation: 'Nizampet, Hyderabad',
  hours: 'Mon – Sat · 9:00 AM – 6:00 PM',
  socialHandle: 'MS Institute of Diagnostics',
  instagramUrl: 'https://www.instagram.com/msinstituteofdiagnostics/?hl=en',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d243527.532696599!2d78.08446279453128!3d17.501894100000012!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9170027a0509%3A0xdefb31e14fde7e41!2sMS%20INSTITUTE%20OF%20DIAGNOSTICS!5e0!3m2!1sen!2sin!4v1796706335643!5m2!1sen!2sin',
  mapLinkUrl: 'https://maps.google.com/?q=MS+INSTITUTE+OF+DIAGNOSTICS+Nizampet+Hyderabad',
}

export const navLinks = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Videos', href: '#reels' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

export const heroBanners = [
  {
    id: 'practical-training',
    tabLabel: '45 Days Practical',
    eyebrow: 'Learn • Practice • Perform',
    titleStart: '45 Days Practical Training,',
    titleHighlight: 'Only ₹9,999/-',
    subtitle:
      'Hands-on clinical lab training with real patient samples, automated analyzers, and complete diagnostic workflow in Nizampet, Hyderabad.',
    chips: ['MLT', 'DMLT', 'BSc MLT', 'B.Voc MLT'],
    bannerImage: '/images/banners/reel-banner-1.jpg',
    bannerAlt: 'MSID students practicing sample inspection and biochemistry pipetting',
    ctaText: 'Explore 45-Day Program',
    ctaHref: '#courses',
  },
  {
    id: 'instrument-training',
    tabLabel: 'CBC & Biochemistry',
    eyebrow: 'Real-Time Instrument Exposure',
    titleStart: 'Master Analyzers &',
    titleHighlight: 'Lab Reporting',
    subtitle:
      'Train directly on CBC Cell Counters, Biochemistry Analyzers, Sample Processing, Liver/Kidney/Lipid Profiles, ESR & Electrolytes.',
    chips: ['CBC Cell Counter', 'Biochemistry Analyzer', 'Quality Control'],
    bannerImage: '/images/banners/reel-banner-2.jpg',
    bannerAlt: 'MSID lab students performing real-time pipetting and diagnostic processing',
    ctaText: 'Compare MSID vs Others',
    ctaHref: '#compare',
  },
  {
    id: 'microscopy-mentorship',
    tabLabel: 'Live Mentorship',
    eyebrow: 'Personal Daily Mentorship',
    titleStart: 'Real Experience,',
    titleHighlight: 'Better Career',
    subtitle:
      'Daily classes, order of draw, report interpretation, and hands-on lab work guided personally by our Founder & Lead Teacher.',
    chips: ['Freshers', 'Final Year Students', 'Job Seekers'],
    bannerImage: '/images/banners/reel-banner-3.jpg',
    bannerAlt: 'MSID Founder teaching Order of Draw on whiteboard and guiding lab students',
    ctaText: 'View All Lab Modules',
    ctaHref: '#services',
  },
]

export const trustStrip = [
  { icon: LabFlaskIcon, label: 'Real Patient Samples' },
  { icon: CalendarDaysIcon, label: '45 Days Practical' },
  { icon: FeeTagIcon, label: 'Fee Only ₹9,999/-' },
  { icon: CertificateSealIcon, label: 'Completion Certificate' },
  { icon: LocationPinIcon, label: 'Nizampet, Hyderabad' },
]

export const comparisonRows = [
  {
    icon: LabFlaskIcon,
    feature: 'Practical Training',
    msid: '100% hands-on daily practice with real patient samples',
    others: 'Mostly classroom theory & textbook slides',
  },
  {
    icon: AnalyzerMachineIcon,
    feature: 'Diagnostic Instruments',
    msid: 'Direct operation of CBC Cell Counter & Biochemistry Analyzer',
    others: 'Demo-only or very limited machine access',
  },
  {
    icon: FeeTagIcon,
    feature: 'Course Fee & Duration',
    msid: 'Transparent ₹9,999/- all-inclusive for 45 intensive days',
    others: '₹25,000 – ₹45,000+ high fees with hidden charges',
  },
  {
    icon: ReportQCIcon,
    feature: 'Reports & Quality Control',
    msid: 'Complete lab reports interpretation & daily QC workflow',
    others: 'No real report validation or QC training',
  },
  {
    icon: MentorIcon,
    feature: 'Mentorship & Batch Size',
    msid: 'Direct personal guidance from Founder & Lead Teacher',
    others: 'Crowded batches with minimal individual attention',
  },
  {
    icon: SampleTubeIcon,
    feature: 'Patient & Sample Handling',
    msid: 'Full patient handling, sample processing & lab workflow',
    others: 'No live clinical patient-handling exposure',
  },
  {
    icon: CertificateSealIcon,
    feature: 'Certification & Career',
    msid: 'Training Completion Certificate (Private) + job readiness',
    others: 'Generic attendance certificate without lab skills',
  },
]

export const founder = {
  image: '/images/founder.jpg',
  role: 'Founder & Lead Teacher',
  institute: 'MS Institute of Diagnostics',
  location: 'Nizampet, Hyderabad',
  quote:
    'Textbooks teach theory, but real diagnostic confidence comes from holding the pipette, running real patient samples, and interpreting every lab report with accuracy.',
  highlights: [
    'Direct daily hands-on guidance for every student',
    'Real-time clinical analyzer & quality control mentorship',
    'Interview & job readiness for freshers and job seekers',
  ],
}

export const services = [
  {
    icon: SampleTubeIcon,
    image: '/images/services/cbc.jpg',
    title: 'CBC',
    subtitle: '(Cell Counter)',
    desc: 'Hands-on hematology cell counter operation, complete blood count processing, flags review and differential interpretation.',
  },
  {
    icon: AnalyzerMachineIcon,
    image: '/images/services/biochemistry.jpg',
    title: 'Biochemistry',
    subtitle: 'Analyzer Training',
    desc: 'Real-time semi-auto and automated biochemistry analyzer handling, calibration, reagent loading and daily QC.',
  },
  {
    icon: LabFlaskIcon,
    image: '/images/services/sample-processing.jpg',
    title: 'Sample',
    subtitle: 'Processing',
    desc: 'End-to-end sample reception, centrifugation, serum/plasma separation, labeling and pre-analytical error prevention.',
  },
  {
    icon: ReportQCIcon,
    image: '/images/services/liver-kidney-lipid.jpg',
    title: 'Liver, Kidney,',
    subtitle: 'Lipid Profile',
    desc: 'Practical biochemical estimation and report interpretation for LFT, KFT, Lipid Profile and routine metabolic panels.',
  },
  {
    icon: LabFlaskIcon,
    image: '/images/services/urine-analysis.jpg',
    title: 'Urine Analysis',
    subtitle: '(Complete Urine Profile)',
    desc: 'Physical, chemical strip and microscopic examination for complete urine profile reporting with real clinical cases.',
  },
  {
    icon: SampleTubeIcon,
    image: '/images/services/other-tests.jpg',
    title: 'Other Lab Tests',
    subtitle: '(ESR, Electrolytes, etc.)',
    desc: 'Hands-on training in ESR, serum electrolytes, rapid diagnostic cards, patient handling and complete lab workflow.',
  },
]

export const trainingPillars = [
  {
    icon: LabFlaskIcon,
    title: 'Hands-on Practical Training',
    desc: 'With Real Patient Samples',
  },
  {
    icon: CertificateSealIcon,
    title: 'Training Completion Certificate',
    desc: '(Private Certificate)',
  },
  {
    icon: SampleTubeIcon,
    title: 'CBC, Biochemistry Sample Processing',
    desc: 'Instrument Handling & Reporting',
  },
  {
    icon: ReportQCIcon,
    title: 'Lab Reports Interpretation',
    desc: '& Quality Control',
  },
  {
    icon: MentorIcon,
    title: 'Patient Handling & Lab Workflow',
    desc: 'Complete Practical Exposure',
  },
  {
    icon: AnalyzerMachineIcon,
    title: 'Real-time Instrument Training',
    desc: '& Daily Lab Practice',
  },
]

export const eligibility = [
  {
    title: 'MLT & DMLT Students',
    req: 'MLT | DMLT',
    points: [
      'Students pursuing or completed MLT / DMLT',
      'Turn classroom theory into confident practical lab skills',
      'Direct practice on CBC & biochemistry instruments',
    ],
  },
  {
    title: 'Degree Graduates',
    req: 'BSc MLT | B.Voc MLT',
    points: [
      'BSc MLT and B.Voc MLT students & graduates',
      'Hands-on training in sample processing & QC reporting',
      'Real patient sample exposure before your first job',
    ],
  },
  {
    title: 'Freshers & Job Seekers',
    req: 'Freshers | Final Year | Job Seekers',
    points: [
      'Final year students preparing for diagnostic centre roles',
      'Freshers needing real-time lab experience on their resume',
      'Job seekers looking to clear practical lab interviews',
    ],
  },
]

export const documents = [
  'MLT / DMLT / BSc MLT / B.Voc MLT ID or mark sheet',
  'Aadhaar card copy',
  '2 passport size photographs',
  'Lab apron (white coat)',
]

export const courses = [
  {
    name: '45 Days Hands-On Practical Training',
    short: 'Practical Program',
    duration: '45 Days',
    mode: '100% Practical',
    fee: '₹9,999',
    features: [
      'Hands-on practical training with real patient samples',
      'CBC (Cell Counter), Biochemistry & Sample Processing',
      'Liver, Kidney, Lipid Profile, Urine Analysis, ESR & Electrolytes',
      'Patient handling & complete diagnostic lab workflow',
      'Lab reports interpretation & Quality Control',
      'Real-time instrument training & Training Completion Certificate',
    ],
  },
]

export const videos = [
  {
    src: '/videos/campus-lab-tour.mp4',
    poster: '/images/lab-workbench.jpg',
    title: 'Campus & Lab Tour',
    caption: 'Step inside our diagnostic training lab in Nizampet, Hyderabad.',
  },
  {
    src: '/videos/diagnostics-in-action.mp4',
    poster: '/images/pipette-tubes.jpg',
    title: 'Diagnostics in Action',
    caption: 'Real patient sample processing, CBC and biochemistry workflows.',
  },
  {
    src: '/videos/microscopy-training.mp4',
    poster: '/images/microscope-research.jpg',
    title: 'Microscopy & Reporting',
    caption: 'Hands-on slide examination, urine analysis and quality control.',
  },
]

export const gallery = [
  { src: '/images/gallery/gallery-1.jpg', alt: 'MSID Gallery 1', span: 'col-span-2 md:col-span-2 md:row-span-2' },
  { src: '/images/gallery/gallery-2.jpg', alt: 'MSID Gallery 2' },
  { src: '/images/gallery/gallery-3.jpg', alt: 'MSID Gallery 3' },
  { src: '/images/gallery/gallery-4.png', alt: 'MSID Gallery 4' },
  { src: '/images/gallery/gallery-5.png', alt: 'MSID Gallery 5' },
  { src: '/images/gallery/gallery-6.png', alt: 'MSID Gallery 6' },
  { src: '/images/gallery/gallery-7.jpeg', alt: 'MSID Gallery 7', span: 'col-span-2 md:col-span-2' },
  { src: '/images/gallery/gallery-8.jpeg', alt: 'MSID Gallery 8' },
  { src: '/images/gallery/gallery-9.jpeg', alt: 'MSID Gallery 9' },
  { src: '/images/gallery/gallery-10.jpeg', alt: 'MSID Gallery 10' },
  { src: '/images/gallery/gallery-11.jpeg', alt: 'MSID Gallery 11' },
  { src: '/images/gallery/gallery-12.jpeg', alt: 'MSID Gallery 12' },
  { src: '/images/gallery/gallery-13.jpeg', alt: 'MSID Gallery 13' },
  { src: '/images/gallery/gallery-14.jpeg', alt: 'MSID Gallery 14', span: 'col-span-2 md:col-span-2' },
  { src: '/images/gallery/gallery-15.jpeg', alt: 'MSID Gallery 15' },
  { src: '/images/gallery/gallery-16.jpeg', alt: 'MSID Lab Charts & CounCell-21 Analyzer', span: 'col-span-2 md:col-span-2 md:row-span-2' },
  { src: '/images/gallery/gallery-17.jpeg', alt: 'MSID Gallery 17', span: 'col-span-2 md:col-span-2' },
  { src: '/images/gallery/gallery-18.jpeg', alt: 'MSID Gallery 18', span: 'col-span-2 md:col-span-2' },
]

export const practicalServices = [
  {
    icon: ClipboardCheck,
    title: 'Patient Receiving',
    desc: 'Front-desk patient registration, test requisition verification, and smooth diagnostic counter handling.',
  },
  {
    icon: Syringe,
    title: 'Sample Collection',
    desc: 'Safe blood phlebotomy, vacutainer selection, barcoding, and proper patient sample labeling.',
  },
  {
    icon: RefreshCw,
    title: 'Centrifugation',
    desc: 'Accurate serum and plasma separation with proper RPM settings, timing, and tube balancing.',
  },
  {
    icon: FlaskConical,
    title: 'Sample Processing',
    desc: 'Pre-analytical specimen preparation, aliquoting, slide preparation, and real-time bench handling.',
  },
  {
    icon: Cpu,
    title: 'Machine Operation',
    desc: 'Hands-on daily operation of CBC cell counters, biochemistry analyzers, and automated lab instruments.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Calibration',
    desc: 'Routine instrument calibration, daily internal quality control (QC), and accuracy checks.',
  },
  {
    icon: FileCheck2,
    title: 'Report Entries',
    desc: 'Clinical result verification, normal range validation, and error-free diagnostic report entry.',
  },
  {
    icon: Monitor,
    title: 'System Work',
    desc: 'Lab software (LIS) operation, digital patient records, billing entries, and report printing.',
  },
  {
    icon: Microscope,
    title: 'Complete Lab Workflow',
    desc: 'End-to-end practical diagnostic lab workflow mastered daily from patient walk-in to final report.',
  },
]

export const certificateGallery = [
  { src: '/images/certificates/certi8.jpeg', alt: '45 Days Practical Training Certificate #1', span: 'col-span-2 md:col-span-7 md:row-span-2' },
  { src: '/images/certificates/certi2.jpeg', alt: '45 Days Practical Training Certificate #2', span: 'col-span-2 md:col-span-5 md:row-span-2' },
  { src: '/images/certificates/certi3.jpeg', alt: '45 Days Practical Training Certificate #3' },
  { src: '/images/certificates/certi4.jpeg', alt: '45 Days Practical Training Certificate #4' },
  { src: '/images/certificates/certi5.jpeg', alt: '45 Days Practical Training Certificate #5' },
  { src: '/images/certificates/certi7.jpeg', alt: '45 Days Practical Training Certificate #6' },
  { src: '/images/certificates/certi1.jpeg', alt: '45 Days Practical Training Certificate #7' },
  { src: '/images/certificates/certi9.jpeg', alt: '45 Days Practical Training Certificate #8' },
]

const reelNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18, 19, 20, 21]

export const reels = reelNumbers.map((n, idx) => ({
  id: `v${n}`,
  src: `/reels/v${n}.mp4`,
  title: `MSID Lab Reel #${idx + 1}`,
  tag: `Reel ${idx + 1}`,
}))

export const reviewReels = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({
  id: `review-${n}`,
  src: `/review-reels/review-${n}.mp4`,
  title: `Student Review #${n}`,
  tag: `Review ${n}`,
}))

export const testimonials = [
  {
    name: 'Sravani K.',
    role: 'BSc MLT Student',
    avatar: '/images/certificates/certi3.jpeg',
    bgImage: '/images/gallery/gallery-9.jpeg',
    text: 'After my degree I had only theory knowledge. In 45 days at MSID I learned CBC cell counter, biochemistry analyzer, and report interpretation with real confidence.',
  },
  {
    name: 'Karthik Reddy',
    role: 'DMLT Graduate',
    avatar: '/images/certificates/certi9.jpeg',
    bgImage: '/images/gallery/gallery-18.jpeg',
    text: 'Best practical training in Nizampet. Our sir explains every step of sample processing, centrifugation, calibration, and quality control personally until we get it right.',
  },
  {
    name: 'Priya M.',
    role: 'B.Voc MLT Fresher',
    avatar: '/images/certificates/certi4.jpeg',
    bgImage: '/images/gallery/gallery-16.jpeg',
    text: 'Fee is very affordable at ₹9,999 and every single day is hands-on lab practice. It helped me clear my diagnostic lab interview smoothly.',
  },
  {
    name: 'Nikhil Kumar',
    role: 'MLT Student',
    avatar: '/images/certificates/certi5.jpeg',
    bgImage: '/images/gallery/gallery-7.jpeg',
    text: 'From patient receiving and phlebotomy to running automated analyzers and LIS report entries, we practiced the complete lab workflow every day.',
  },
]

export const faqs = [
  {
    q: 'What is the fee and duration of the practical training program?',
    a: 'The complete Hands-On Practical Training program is 45 days long and costs ₹9,999/- all-inclusive, covering daily lab practice, real patient samples, instrument training, and a Training Completion Certificate.',
  },
  {
    q: 'Who is eligible to join MS Institute of Diagnostics?',
    a: 'Students and graduates from MLT, DMLT, BSc MLT, and B.Voc MLT backgrounds — including freshers, final year students, and job seekers — are eligible to enroll.',
  },
  {
    q: 'Will I get hands-on practice on real diagnostic instruments and patient samples?',
    a: 'Yes! Unlike theory-heavy courses, MSID focuses on daily real-time instrument training covering CBC (Cell Counter), Biochemistry Analyzer, Sample Processing, Liver/Kidney/Lipid Profile, Urine Analysis, ESR, Electrolytes, and Quality Control.',
  },
  {
    q: 'Do I receive a certificate after completing the 45 days training?',
    a: 'Yes, every student who completes the 45-day program receives a Training Completion Certificate (Private Certificate) from MS Institute of Diagnostics.',
  },
  {
    q: 'Where is MS Institute of Diagnostics located and how can I enroll?',
    a: 'We are located in Nizampet, Hyderabad. You can call or WhatsApp us directly at 96180 18855 to visit the lab and reserve your seat in the next batch.',
  },
  {
    q: 'What are the batch timings and daily lab schedule?',
    a: 'Our diagnostic training lab operates Monday to Saturday from 9:00 AM to 6:00 PM with flexible batch timings so final-year students and working graduates can practice comfortably.',
  },
]
