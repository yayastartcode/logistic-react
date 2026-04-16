import { useEffect } from 'react'
import Header from './components/Header'
import HeroBanner from './components/HeroBanner'
import ContactInfo from './components/ContactInfo'
import Services from './components/Services'
import ContactSection from './components/ContactSection'
import Counter from './components/Counter'
import Industries from './components/Industries'
import Highlights from './components/Highlights'
import Features from './components/Features'
import Transit from './components/Transit'
import WorkingProcess from './components/WorkingProcess'
import Partners from './components/Partners'
import Testimonials from './components/Testimonials'
import Blog from './components/Blog'
import Footer from './components/Footer'

const BASE = 'https://demo.egenslab.com/html/onetrack/preview'

function App() {
  useEffect(() => {
    // Load JS dependencies in order
    const scripts = [
      `${BASE}/assets/js/jquery-3.7.1.min.js`,
      `${BASE}/assets/js/jquery-ui.js`,
      `${BASE}/assets/js/moment.min.js`,
      `${BASE}/assets/js/daterangepicker.min.js`,
      `${BASE}/assets/js/bootstrap.min.js`,
      `${BASE}/assets/js/popper.min.js`,
      `${BASE}/assets/js/swiper-bundle.min.js`,
      `${BASE}/assets/js/slick.js`,
      `${BASE}/assets/js/waypoints.min.js`,
      `${BASE}/assets/js/jquery.counterup.min.js`,
      `${BASE}/assets/js/wow.min.js`,
      `${BASE}/assets/js/gsap.min.js`,
      `${BASE}/assets/js/ScrollTrigger.min.js`,
      `${BASE}/assets/js/jquery.fancybox.min.js`,
      `${BASE}/assets/js/select-dropdown.js`,
      `${BASE}/assets/js/custom.js`,
    ]

    let index = 0
    const loadNext = () => {
      if (index >= scripts.length) return
      const script = document.createElement('script')
      script.src = scripts[index]
      script.onload = () => {
        index++
        loadNext()
      }
      script.onerror = () => {
        index++
        loadNext()
      }
      document.body.appendChild(script)
    }

    // Small delay to let React render DOM first
    const timer = setTimeout(loadNext, 300)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <Header />
      <HeroBanner />
      <ContactInfo />
      <Services />
      <ContactSection />
      <Counter />
      <Industries />
      <Highlights />
      <Features />
      <Transit />
      <WorkingProcess />
      <Partners />
      <Testimonials />
      <Blog />
      <Footer />
    </>
  )
}

export default App
