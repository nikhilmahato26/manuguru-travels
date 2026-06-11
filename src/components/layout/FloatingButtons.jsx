import { motion } from 'framer-motion'
import { telLink, waLink, scrollToSection } from '../../utils/links'
import { Phone, Calendar, FaWhatsapp } from '../../utils/icons'

const item = {
  hidden: { opacity: 0, scale: 0.6 },
  visible: (i) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: 0.8 + i * 0.1, type: 'spring', stiffness: 300, damping: 18 },
  }),
}

export default function FloatingButtons() {
  const buttons = [
    {
      key: 'whatsapp',
      label: 'WhatsApp',
      href: waLink(),
      external: true,
      className: 'bg-[#25D366] hover:bg-[#1ebe5a]',
      icon: <FaWhatsapp className="h-6 w-6" />,
    },
    {
      key: 'call',
      label: 'Call now',
      href: telLink,
      external: false,
      className: 'bg-ink-800 hover:bg-ink-700 border border-white/10',
      icon: <Phone className="h-5 w-5" />,
    },
    {
      key: 'book',
      label: 'Book now',
      onClick: () => scrollToSection('#contact'),
      className: 'bg-royal-gradient hover:bg-royal-dark',
      icon: <Calendar className="h-5 w-5" />,
    },
  ]

  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-7 sm:right-6">
      {buttons.map((b, i) => {
        const content = (
          <>
            <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-lg bg-ink-900 px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-lux transition-opacity duration-200 group-hover:opacity-100 sm:block">
              {b.label}
            </span>
            {b.icon}
          </>
        )
        const classes = `group relative flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lux transition-colors duration-300 sm:h-14 sm:w-14 ${b.className}`

        return b.onClick ? (
          <motion.button
            key={b.key}
            custom={i}
            variants={item}
            initial="hidden"
            animate="visible"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            onClick={b.onClick}
            aria-label={b.label}
            className={classes}
          >
            {content}
          </motion.button>
        ) : (
          <motion.a
            key={b.key}
            custom={i}
            variants={item}
            initial="hidden"
            animate="visible"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            href={b.href}
            target={b.external ? '_blank' : undefined}
            rel={b.external ? 'noopener noreferrer' : undefined}
            aria-label={b.label}
            className={classes}
          >
            {content}
          </motion.a>
        )
      })}
    </div>
  )
}
