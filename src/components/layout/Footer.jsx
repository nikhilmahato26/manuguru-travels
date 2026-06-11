import { business, navLinks, services } from '../../data/siteContent'
import { telLink, mailLink, waLink, scrollToSection } from '../../utils/links'
import { Car, Phone, Mail, MapPin, FaWhatsapp } from '../../utils/icons'

export default function Footer() {
  const handleNav = (e, href) => {
    e.preventDefault()
    scrollToSection(href)
  }

  return (
    <footer className="bg-ink-900 text-silver-light">
      <div className="container-px grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-royal-gradient">
              <Car className="h-5 w-5 text-white" />
            </span>
            <span className="font-display text-lg font-bold text-white">
              Car Rentals Manuguru
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-silver/80">
            Premium, well-maintained vehicles for every journey in and around
            Manuguru — from family trips to corporate travel.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
            Explore
          </h4>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleNav(e, link.href)}
                  className="text-silver/80 transition-colors hover:text-royal-light"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
            Services
          </h4>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm">
            {services.map((s) => (
              <li key={s.title} className="text-silver/80">
                {s.title}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
            Get In Touch
          </h4>
          <ul className="mt-4 flex flex-col gap-3.5 text-sm">
            <li>
              <a
                href={telLink}
                className="flex items-center gap-3 text-silver/80 transition-colors hover:text-royal-light"
              >
                <Phone className="h-4 w-4 shrink-0 text-royal-light" />
                {business.phone}
              </a>
            </li>
            <li>
              <a
                href={mailLink}
                className="flex items-center gap-3 break-all text-silver/80 transition-colors hover:text-royal-light"
              >
                <Mail className="h-4 w-4 shrink-0 text-royal-light" />
                {business.email}
              </a>
            </li>
            <li className="flex items-center gap-3 text-silver/80">
              <MapPin className="h-4 w-4 shrink-0 text-royal-light" />
              {business.location}
            </li>
            <li>
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-silver/80 transition-colors hover:text-[#25D366]"
              >
                <FaWhatsapp className="h-4 w-4 shrink-0 text-[#25D366]" />
                Chat on WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-px flex flex-col items-center justify-between gap-2 py-6 text-xs text-silver/60 sm:flex-row">
          <p>© {new Date().getFullYear()} Car Rentals Manuguru. All rights reserved.</p>
          <p>Manuguru • Telangana • India</p>
        </div>
      </div>
    </footer>
  )
}
