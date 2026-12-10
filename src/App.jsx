import { Navbar, FloatingWhatsApp, useReveal } from './components/Common.jsx'
import VideoHero from './components/VideoHero.jsx'
import {
  ComparisonTable,
  FeeAndEligibility,
  Services,
  PracticalServices,
  PricingSection,
  VideoShowcase,
  GalleryAndReels,
  Testimonials,
  FAQ,
  LocationMap,
  Footer,
} from './components/Sections.jsx'

export default function App() {
  useReveal()
  return (
    <>
      <Navbar />
      <main>
        <VideoHero />
        <ComparisonTable />
        {/* <FeeAndEligibility /> */}
        <Services />
        <PracticalServices />
        <PricingSection />
        {/* <VideoShowcase /> */}
        <GalleryAndReels />
        <Testimonials />
        <FAQ />
        <LocationMap />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
