import { Contact } from './components/contact/Contact'
import { Gallery } from './components/gallery/Gallery'
import { About } from './components/sections/About'
import { Faq } from './components/sections/Faq'
import { Footer } from './components/sections/Footer'
import { Header } from './components/sections/Header'
import { Hero } from './components/sections/Hero'
import { Pricing } from './components/sections/Pricing'
import { PrivacyDialog } from './components/sections/PrivacyDialog'
import { Process } from './components/sections/Process'
import { Services } from './components/sections/Services'
import { Testimonials } from './components/sections/Testimonials'
import { InquiryProvider } from './context/InquiryContext'

export default function App() {
  return (
    <InquiryProvider>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Services />
        <Pricing />
        <Process />
        <Gallery />
        <About />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <PrivacyDialog />
    </InquiryProvider>
  )
}
