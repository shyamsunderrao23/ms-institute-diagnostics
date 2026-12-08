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
}

export const navLinks = [
  { label: 'Why MSID', href: '#compare' },
  { label: 'Services', href: '#services' },
  { label: 'Eligibility', href: '#eligibility' },
  { label: 'Fee ₹9,999', href: '#courses' },
  { label: 'Videos', href: '#videos' },
  { label: 'Gallery & Reels', href: '#gallery' },
  { label: 'FAQ', href: '#faq' },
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
    bannerImage: '/images/banners/banner-1.jpg',
    bannerAlt: 'Indian medical lab students performing hands-on diagnostic training',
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
    bannerImage: '/images/banners/banner-2.jpg',
    bannerAlt: 'Automated CBC cell counter and biochemistry analyzers with blood sample racks',
    ctaText: 'Compare MSID vs Others',
    ctaHref: '#compare',
  },
  {
    id: 'microscopy-mentorship',
    tabLabel: 'Microscopy & Mentorship',
    eyebrow: 'Personal Daily Mentorship',
    titleStart: 'Real Experience,',
    titleHighlight: 'Better Career',
    subtitle:
      'Daily microscopy, urine profile, and report interpretation guided personally by our Founder & Lead Teacher for freshers & job seekers.',
    chips: ['Freshers', 'Final Year Students', 'Job Seekers'],
    bannerImage: '/images/banners/banner-3.jpg',
    bannerAlt: 'Clinical microscopy and pathology training session in a modern diagnostic lab',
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
  { src: '/images/msid-poster.jpg', alt: 'MSID 45 Days Practical Training Program', span: 'md:col-span-2 md:row-span-2' },
  { src: '/images/lab-workbench.jpg', alt: 'Diagnostic lab workbench' },
  { src: '/images/pipette-tubes.jpg', alt: 'Sample processing & pipetting' },
  { src: '/images/lab-team.jpg', alt: 'Lab students in training' },
  { src: '/images/microscope-research.jpg', alt: 'Microscopy & urine analysis', span: 'md:col-span-2' },
  { src: '/images/vials-gloves.jpg', alt: 'Biochemistry vials & sample handling' },
  { src: '/images/micropipette-tech.jpg', alt: 'Real-time instrument & pipette practice' },
]

export const reels = [
  { src: '/reels/reel-hematology.mp4', poster: '/images/lab-team.jpg', title: 'CBC & Cell Counter Lab', views: '12.4K' },
  { src: '/reels/reel-pipetting.mp4', poster: '/images/vials-gloves.jpg', title: 'Sample Processing Practice', views: '9.8K' },
  { src: '/reels/reel-microscopy.mp4', poster: '/images/microscope-research.jpg', title: 'Urine Analysis & Microscopy', views: '15.1K' },
  { src: '/reels/reel-clinical-care.mp4', poster: '/images/medical-mentor.jpg', title: 'Patient Handling & Workflow', views: '7.6K' },
]

export const testimonials = [
  {
    name: 'Sravani K.',
    role: 'BSc MLT Student',
    text: 'After my degree I had only theory knowledge. In 45 days at MSID I learned CBC cell counter, biochemistry analyzer, and report interpretation with real confidence.',
  },
  {
    name: 'Karthik Reddy',
    role: 'DMLT Graduate',
    text: 'Best practical training in Nizampet. Our sir explains every step of sample processing, urine profile, and quality control personally until we get it right.',
  },
  {
    name: 'Priya M.',
    role: 'B.Voc MLT Fresher',
    text: 'Fee is very affordable at ₹9,999 and every single day is hands-on lab practice. It helped me clear my diagnostic lab interview smoothly.',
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
    a: 'We are located in Nizampet, Hyderabad. You can call or WhatsApp us directly at 96180 18855 or fill out the enquiry form on this page to reserve your seat in the next batch.',
  },
]
