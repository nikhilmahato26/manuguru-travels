import { motion } from 'framer-motion'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal focus-visible:ring-offset-2'

const variants = {
  primary: 'bg-royal-gradient text-white shadow-glow-soft hover:bg-royal-dark',
  light: 'bg-white text-ink-900 shadow-soft hover:bg-silver-light',
  outline:
    'border border-white/30 bg-white/5 text-white backdrop-blur-md hover:bg-white/10',
  'outline-dark':
    'border border-ink-900/15 bg-transparent text-ink-900 hover:bg-ink-900 hover:text-white',
  whatsapp: 'bg-[#25D366] text-white shadow-soft hover:bg-[#1ebe5a]',
  ghost: 'text-ink-700 hover:text-royal',
}

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm sm:text-base',
  lg: 'px-7 py-3.5 text-base',
}

export default function Button({
  as = 'button',
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`
  const MotionTag = motion[as] || motion.button

  return (
    <MotionTag
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      className={classes}
      {...props}
    >
      {children}
    </MotionTag>
  )
}
