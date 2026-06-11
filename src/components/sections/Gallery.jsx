import { motion } from 'framer-motion'
import { gallery } from '../../data/siteContent'
import { fadeUp, staggerContainer, viewportOnce } from '../../utils/motion'
import SectionHeading from '../ui/SectionHeading'

// Map the data span to grid classes for a masonry rhythm
const spanClasses = {
  tall: 'row-span-2',
  wide: 'sm:col-span-2',
  normal: '',
}

export default function Gallery() {
  return (
    <section id="gallery" className="relative bg-silver-light/30 py-20 sm:py-28">
      <div className="container-px">
        <SectionHeading
          eyebrow="Gallery"
          title="On The Road With Us"
          subtitle="A look at the rides and journeys our customers trust us with."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-12 grid auto-rows-[200px] grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
        >
          {gallery.map((item) => (
            <motion.figure
              key={item.caption}
              variants={fadeUp}
              className={`group relative overflow-hidden rounded-2xl bg-ink-900 shadow-soft ${
                spanClasses[item.span] || ''
              }`}
            >
              <img
                src={item.image}
                alt={item.caption}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-90" />
              <figcaption className="absolute bottom-0 left-0 p-4">
                <span className="inline-block translate-y-1 text-sm font-semibold text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  {item.caption}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
