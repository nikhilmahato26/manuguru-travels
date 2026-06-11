import { motion } from 'framer-motion'
import { fleet } from '../../data/siteContent'
import { telLink, scrollToSection } from '../../utils/links'
import { getIcon } from '../../utils/icons'
import { ArrowRight, Phone, Check } from '../../utils/icons'
import { fadeUp, scaleIn, viewportOnce } from '../../utils/motion'
import SectionHeading from '../ui/SectionHeading'
import Button from '../ui/Button'

export default function Fleet() {
  const car = fleet.featured

  return (
    <section id="fleet" className="relative bg-white py-20 sm:py-28">
      <div className="container-px">
        <SectionHeading
          eyebrow="Our Fleet"
          title="Meet the Swift VXI 2023"
          subtitle="Our featured vehicle — meticulously maintained and ready for any journey across Manuguru and beyond."
        />

        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-12 overflow-hidden rounded-3xl border border-ink-900/5 bg-white shadow-lux lg:grid lg:grid-cols-2"
        >
          {/* Image with zoom-on-hover */}
          <div className="group relative h-64 overflow-hidden bg-ink-900 sm:h-80 lg:h-auto">
            <motion.img
              src={car.image}
              alt={`${car.name} ${car.year}`}
              className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-900/40 to-transparent lg:bg-gradient-to-r" />
            <span className="absolute left-5 top-5 rounded-full bg-royal-gradient px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-glow-soft">
              Latest Model
            </span>
          </div>

          {/* Details */}
          <div className="flex flex-col justify-center gap-6 p-7 sm:p-10">
            <div>
              <div className="flex items-baseline gap-3">
                <h3 className="font-display text-3xl font-bold text-ink-900 sm:text-4xl">
                  {car.name}
                </h3>
                <span className="rounded-md bg-silver-light px-2.5 py-1 text-sm font-bold text-ink-700">
                  {car.year}
                </span>
              </div>
              <p className="mt-2 text-ink-600/80">{car.tagline}</p>
            </div>

            {/* Spec strip */}
            <div className="grid grid-cols-2 gap-3 rounded-2xl bg-silver-light/40 p-4 sm:grid-cols-4">
              {car.specs.map((spec) => (
                <div key={spec.label} className="text-center sm:text-left">
                  <p className="text-[0.7rem] font-medium uppercase tracking-wider text-ink-600/60">
                    {spec.label}
                  </p>
                  <p className="mt-0.5 font-display text-sm font-bold text-ink-900">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Highlights */}
            <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {car.highlights.map((h) => {
                const Icon = getIcon(h.icon)
                return (
                  <li key={h.label} className="flex items-center gap-2.5 text-sm text-ink-700">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-royal/10 text-royal">
                      <Icon className="h-4 w-4" />
                    </span>
                    {h.label}
                  </li>
                )
              })}
            </ul>

            {/* CTAs */}
            <div className="mt-1 flex flex-wrap gap-3">
              <Button
                as="a"
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection('#contact')
                }}
                variant="primary"
                size="md"
              >
                Book This Car
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button as="a" href={telLink} variant="outline-dark" size="md">
                <Phone className="h-4 w-4" />
                Call Now
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
