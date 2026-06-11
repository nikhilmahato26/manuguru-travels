import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { business, navLinks } from '../../data/siteContent'
import { useScrolled } from '../../hooks/useScrolled'
import { telLink, scrollToSection } from '../../utils/links'
import { Car, Menu, X, Phone } from '../../utils/icons'
import Button from '../ui/Button'

export default function Navbar() {
  const scrolled = useScrolled(40)
  const [open, setOpen] = useState(false)

  const handleNav = (e, href) => {
    e.preventDefault()
    setOpen(false)
    scrollToSection(href)
  }

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-ink-900/80 backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-px flex h-16 items-center justify-between sm:h-20">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleNav(e, '#home')}
          className="flex items-center gap-2.5"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-royal-gradient shadow-glow-soft">
            <Car className="h-5 w-5 text-white" />
          </span>
          <span className="flex flex-col leading-none text-white">
            <span className="font-display text-base font-bold tracking-tight">
              Car Rentals
            </span>
            <span className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-royal-light">
              Manuguru
            </span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => handleNav(e, link.href)}
                className="text-sm font-medium text-silver-light/80 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <Button as="a" href={telLink} variant="outline" size="sm">
            <Phone className="h-4 w-4" />
            Call Now
          </Button>
          <Button
            as="a"
            href="#contact"
            onClick={(e) => handleNav(e, '#contact')}
            variant="primary"
            size="sm"
          >
            Book Now
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-white lg:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-white/10 bg-ink-900/95 backdrop-blur-xl lg:hidden"
          >
            <ul className="container-px flex flex-col gap-1 py-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNav(e, link.href)}
                    className="block rounded-lg px-3 py-3 text-base font-medium text-silver-light/90 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="mt-3 flex gap-3">
                <Button
                  as="a"
                  href={telLink}
                  variant="outline"
                  size="md"
                  className="flex-1"
                >
                  <Phone className="h-4 w-4" />
                  Call
                </Button>
                <Button
                  as="a"
                  href="#contact"
                  onClick={(e) => handleNav(e, '#contact')}
                  variant="primary"
                  size="md"
                  className="flex-1"
                >
                  Book Now
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
