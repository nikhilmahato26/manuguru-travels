import { motion } from 'framer-motion'
import { fadeUp, viewportOnce } from '../../utils/motion'

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
  className = '',
}) {
  const alignment =
    align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start'

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className={`flex max-w-2xl flex-col gap-4 ${alignment} ${className}`}
    >
      {eyebrow && (
        <span className="eyebrow">
          <span className="h-px w-6 bg-royal" />
          {eyebrow}
        </span>
      )}
      <h2 className={`heading-xl text-balance ${light ? 'text-white' : 'text-ink-900'}`}>
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-base leading-relaxed ${
            light ? 'text-silver-light/80' : 'text-ink-600/80'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
