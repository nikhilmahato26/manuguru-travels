import { motion } from 'framer-motion'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import FloatingButtons from '../components/layout/FloatingButtons'
import Hero from '../components/sections/Hero'
import Fleet from '../components/sections/Fleet'
import Services from '../components/sections/Services'
import WhyChooseUs from '../components/sections/WhyChooseUs'
import BookingProcess from '../components/sections/BookingProcess'
import Gallery from '../components/sections/Gallery'
import Testimonials from '../components/sections/Testimonials'
import Contact from '../components/sections/Contact'

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Navbar />
      <main>
        <Hero />
        {/* Fleet is the visual focus — immediately below the hero */}
        <Fleet />
        <Services />
        <WhyChooseUs />
        <BookingProcess />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
    </motion.div>
  )
}
