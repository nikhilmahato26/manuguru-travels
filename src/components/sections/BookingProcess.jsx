import { motion } from 'framer-motion'
import { bookingProcess } from '../../data/siteContent'
import { fadeUp, staggerContainer, viewportOnce } from '../../utils/motion'
import SectionHeading from '../ui/SectionHeading'

export default function BookingProcess() {
  return (
    <section className="relative bg-white py-20 sm:py-28">
      <div className="container-px">
        <SectionHeading
          eyebrow="How It Works"
          title="Booking In Four Simple Steps"
          subtitle="No apps, no waiting rooms. Just a quick conversation and you're on the road."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="relative mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {/* Connecting line (desktop) */}
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-silver to-transparent lg:block" />

          {bookingProcess.map((step) => (
            <motion.div
              key={step.step}
              variants={fadeUp}
              className="relative flex flex-col items-center text-center"
            >
              <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-royal-gradient font-display text-lg font-bold text-white shadow-glow">
                {step.step}
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-ink-900">
                {step.title}
              </h3>
              <p className="mt-2 max-w-[15rem] text-sm leading-relaxed text-ink-600/80">
                {step.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
