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

function App() {
  useEffect(() => {
    const scripts = [
      '/assets/js/jquery-3.7.1.min.js',
      '/assets/js/jquery-ui.js',
      '/assets/js/moment.min.js',
      '/assets/js/daterangepicker.min.js',
      '/assets/js/bootstrap.min.js',
      '/assets/js/popper.min.js',
      '/assets/js/swiper-bundle.min.js',
      '/assets/js/slick.js',
      '/assets/js/waypoints.min.js',
      '/assets/js/jquery.counterup.min.js',
      '/assets/js/wow.min.js',
      '/assets/js/gsap.min.js',
      '/assets/js/ScrollTrigger.min.js',
      '/assets/js/jquery.fancybox.min.js',
      '/assets/js/select-dropdown.js',
      '/assets/js/custom.js',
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
