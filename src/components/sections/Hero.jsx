import { motion } from 'framer-motion'
import { hero, images } from '../../data/siteContent'
import { telLink, waLink, scrollToSection } from '../../utils/links'
import { Check, ArrowRight, Phone, FaWhatsapp } from '../../utils/icons'
import Button from '../ui/Button'

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
}
const itemUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink-900"
    >
      {/* Background image with slow zoom */}
      <motion.div
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 8, ease: 'easeOut' }}
        className="absolute inset-0"
      >
        <img
          src={images.hero}
          alt="Premium car on an open road at dusk"
          className="h-full w-full object-cover"
          fetchpriority="high"
        />
      </motion.div>

      {/* Gradient scrims for legibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-ink-900 via-ink-900/85 to-ink-900/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-transparent to-ink-900/40" />

      {/* Content */}
      <div className="container-px relative z-10 grid w-full items-center gap-12 py-28 lg:grid-cols-12">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7"
        >
          <motion.span
            variants={itemUp}
            className="eyebrow text-royal-light"
          >
            <span className="h-px w-6 bg-royal-light" />
            Manuguru • Telangana
          </motion.span>

          <motion.h1
            variants={itemUp}
            className="mt-5 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white text-balance sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            {hero.heading}
          </motion.h1>

          <motion.p
            variants={itemUp}
            className="mt-5 font-display text-lg font-medium tracking-[0.18em] text-royal-light sm:text-xl"
          >
            {hero.subheading}
          </motion.p>

          <motion.p
            variants={itemUp}
            className="mt-5 max-w-xl text-base leading-relaxed text-silver-light/85 sm:text-lg"
          >
            {hero.description}
          </motion.p>

          {/* CTAs */}
          <motion.div variants={itemUp} className="mt-8 flex flex-wrap gap-3">
            <Button
              as="a"
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('#contact')
              }}
              variant="primary"
              size="lg"
            >
              Book Now
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button as="a" href={telLink} variant="outline" size="lg">
              <Phone className="h-4 w-4" />
              Call Now
            </Button>
            <Button
              as="a"
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              variant="whatsapp"
              size="lg"
            >
              <FaWhatsapp className="h-5 w-5" />
              WhatsApp
            </Button>
          </motion.div>
        </motion.div>

        {/* Floating trust badges */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-5"
        >
          {hero.badges.map((badge, i) => (
            <motion.div
              key={badge}
              variants={itemUp}
              className={`glass flex items-center gap-3 rounded-2xl p-4 text-white shadow-glow-soft ${
                i % 2 === 0 ? 'animate-float' : 'animate-float-slow'
              }`}
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-royal-gradient">
                <Check className="h-5 w-5" />
              </span>
              <span className="text-sm font-semibold leading-tight">{badge}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex h-9 w-5 items-start justify-center rounded-full border-2 border-white/40 p-1">
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="h-1.5 w-1.5 rounded-full bg-white"
          />
        </div>
      </motion.div>
    </section>
  )
}
