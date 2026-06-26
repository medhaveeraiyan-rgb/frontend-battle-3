import { memo } from 'react'
import Navbar from './components/UI/Navbar.jsx'
import Hero from './components/Hero/Hero.jsx'
import LogoCloud from './components/LogoCloud/LogoCloud.jsx'
import Features from './components/Features/Features.jsx'
import Pricing from './components/Pricing/Pricing.jsx'
import Testimonials from './components/Testimonials/Testimonials.jsx'
import FAQ from './components/FAQ/FAQ.jsx'
import CTA from './components/CTA/CTA.jsx'
import Footer from './components/Footer/Footer.jsx'

const App = memo(function App() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <LogoCloud />
        <Features />
        <Pricing />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  )
})

export default App
