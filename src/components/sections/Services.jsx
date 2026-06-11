import { motion } from 'framer-motion'
import { services } from '../../data/siteContent'
import { getIcon } from '../../utils/icons'
import { fadeUp, staggerContainer, viewportOnce } from '../../utils/motion'
import SectionHeading from '../ui/SectionHeading'

export default function Services() {
  return (
    <section id="services" className="relative bg-silver-light/30 py-20 sm:py-28">
      <div className="container-px">
        <SectionHeading
          eyebrow="What We Offer"
          title="Services Built Around Your Journey"
          subtitle="From everyday errands to once-in-a-lifetime occasions, we have a ride for every reason."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service) => {
            const Icon = getIcon(service.icon)
            return (
              <motion.article
                key={service.title}
                variants={fadeUp}
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="group relative overflow-hidden rounded-2xl bg-ink-900 shadow-soft"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/30 to-transparent" />
                  <span className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-xl bg-royal-gradient text-white shadow-glow-soft backdrop-blur-sm">
                    <Icon className="h-5 w-5" />
                  </span>
                </div>

                {/* Text */}
                <div className="relative -mt-10 px-5 pb-6">
                  <h3 className="font-display text-lg font-bold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-silver/80">
                    {service.description}
                  </p>
                  {/* Underline reveal on hover */}
                  <span className="mt-4 block h-0.5 w-0 bg-royal-gradient transition-all duration-500 group-hover:w-16" />
                </div>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
