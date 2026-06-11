import { motion } from 'framer-motion'
import { whyChooseUs, stats } from '../../data/siteContent'
import { getIcon } from '../../utils/icons'
import { fadeUp, staggerContainer, viewportOnce } from '../../utils/motion'
import { useCountUp } from '../../hooks/useCountUp'
import SectionHeading from '../ui/SectionHeading'

function StatCard({ value, suffix, label }) {
  const { value: count, ref } = useCountUp(value)
  return (
    <div ref={ref} className="text-center">
      <p className="font-display text-3xl font-extrabold text-white sm:text-4xl">
        {count}
        <span className="text-royal-light">{suffix}</span>
      </p>
      <p className="mt-1 text-xs font-medium uppercase tracking-wider text-silver/70">
        {label}
      </p>
    </div>
  )
}

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-ink-gradient py-20 sm:py-28">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-royal/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-royal/10 blur-[120px]" />

      <div className="container-px relative">
        <SectionHeading
          light
          eyebrow="Why Choose Us"
          title="The Difference Is In The Detail"
          subtitle="Every ride is backed by careful upkeep, fair pricing and a commitment to getting you there comfortably."
        />

        {/* Feature cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
        >
          {whyChooseUs.map((item) => {
            const Icon = getIcon(item.icon)
            return (
              <motion.div
                key={item.title}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="glass-dark group rounded-2xl p-5 transition-colors duration-300 hover:border-royal/40"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-royal/15 text-royal-light transition-colors duration-300 group-hover:bg-royal-gradient group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-display text-sm font-semibold leading-snug text-white">
                  {item.title}
                </h3>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Stats */}
        <div className="mt-14 grid grid-cols-2 gap-6 rounded-3xl border border-white/10 bg-ink-800/40 p-8 backdrop-blur-md sm:grid-cols-4">
          {stats.map((s) => (
            <StatCard key={s.label} {...s} />
          ))}
        </div>
      </div>
    </section>
  )
}
