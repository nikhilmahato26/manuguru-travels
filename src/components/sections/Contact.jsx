import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import { business, serviceOptions } from '../../data/siteContent'
import {
  telLink,
  mailLink,
  waLink,
  buildBookingMessage,
} from '../../utils/links'
import { Phone, Mail, MapPin, ArrowRight, FaWhatsapp } from '../../utils/icons'
import { fadeUp, viewportOnce } from '../../utils/motion'
import SectionHeading from '../ui/SectionHeading'
import Button from '../ui/Button'

const fieldBase =
  'w-full rounded-xl border border-ink-900/10 bg-silver-light/30 px-4 py-3 text-sm text-ink-900 placeholder:text-ink-600/50 transition-colors focus:border-royal focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal/20'

export default function Contact() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  // Booking submits via WhatsApp — no backend needed.
  const onSubmit = (data) => {
    const message = buildBookingMessage(data)
    window.open(waLink(message), '_blank', 'noopener,noreferrer')
  }

  const contactCards = [
    { icon: Phone, label: 'Call Us', value: business.phone, href: telLink },
    { icon: FaWhatsapp, label: 'WhatsApp', value: 'Chat with us', href: waLink() },
    { icon: Mail, label: 'Email', value: business.email, href: mailLink },
    { icon: MapPin, label: 'Location', value: business.location, href: null },
  ]

  return (
    <section id="contact" className="relative bg-white py-20 sm:py-28">
      <div className="container-px">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Book Your Ride Today"
          subtitle="Fill in the details below and your enquiry opens straight in WhatsApp — or just call us."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-5">
          {/* Contact info */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="flex flex-col gap-4 lg:col-span-2"
          >
            <div className="rounded-3xl bg-ink-gradient p-7 text-white">
              <h3 className="font-display text-xl font-bold">
                Car Rentals Manuguru
              </h3>
              <p className="mt-2 text-sm text-silver-light/80">
                Reach out any time — we're available 24/7 for bookings and
                enquiries.
              </p>

              <ul className="mt-6 flex flex-col gap-3">
                {contactCards.map((c) => {
                  const Icon = c.icon
                  const inner = (
                    <div className="glass-dark flex items-center gap-4 rounded-2xl p-4 transition-colors duration-300 hover:border-royal/40">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-royal-gradient text-white">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[0.7rem] font-medium uppercase tracking-wider text-silver/60">
                          {c.label}
                        </p>
                        <p className="truncate text-sm font-semibold text-white">
                          {c.value}
                        </p>
                      </div>
                    </div>
                  )
                  return (
                    <li key={c.label}>
                      {c.href ? (
                        <a
                          href={c.href}
                          target={c.href.startsWith('http') ? '_blank' : undefined}
                          rel={
                            c.href.startsWith('http')
                              ? 'noopener noreferrer'
                              : undefined
                          }
                        >
                          {inner}
                        </a>
                      ) : (
                        inner
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          </motion.div>

          {/* Booking form */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-3"
          >
            <div className="rounded-3xl border border-ink-900/5 bg-white p-7 shadow-lux sm:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-ink-700">
                    Name
                  </label>
                  <input
                    type="text"
                    placeholder="Your full name"
                    className={fieldBase}
                    {...register('name', { required: 'Name is required' })}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-ink-700">
                    Phone
                  </label>
                  <input
                    type="tel"
                    placeholder="10-digit mobile number"
                    className={fieldBase}
                    {...register('phone', {
                      required: 'Phone is required',
                      pattern: {
                        value: /^[0-9+\-\s]{10,15}$/,
                        message: 'Enter a valid phone number',
                      },
                    })}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-ink-700">
                    Pickup Location
                  </label>
                  <input
                    type="text"
                    placeholder="Where should we pick you up?"
                    className={fieldBase}
                    {...register('pickup', { required: 'Pickup is required' })}
                  />
                  {errors.pickup && (
                    <p className="mt-1 text-xs text-red-500">{errors.pickup.message}</p>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-ink-700">
                    Destination
                  </label>
                  <input
                    type="text"
                    placeholder="Where are you headed?"
                    className={fieldBase}
                    {...register('destination')}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-ink-700">
                    Travel Date
                  </label>
                  <input type="date" className={fieldBase} {...register('travelDate')} />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-ink-700">
                    Service Required
                  </label>
                  <select
                    className={fieldBase}
                    defaultValue=""
                    {...register('service', { required: 'Please pick a service' })}
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    {serviceOptions.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p className="mt-1 text-xs text-red-500">{errors.service.message}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-sm font-medium text-ink-700">
                    Message
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Any extra details about your trip..."
                    className={`${fieldBase} resize-none`}
                    {...register('message')}
                  />
                </div>
              </div>

              {/* Buttons */}
              <div className="mt-6 flex flex-wrap gap-3">
                <Button
                  type="button"
                  onClick={handleSubmit(onSubmit)}
                  variant="primary"
                  size="md"
                >
                  Book Now
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button as="a" href={telLink} variant="outline-dark" size="md">
                  <Phone className="h-4 w-4" />
                  Call Now
                </Button>
                <Button
                  as="a"
                  href={waLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="whatsapp"
                  size="md"
                >
                  <FaWhatsapp className="h-5 w-5" />
                  WhatsApp
                </Button>
              </div>
              <p className="mt-3 text-xs text-ink-600/60">
                Submitting opens WhatsApp with your details pre-filled. No data is
                stored on a server.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
