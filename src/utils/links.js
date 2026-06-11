// =============================================================
//  LINK & MESSAGE HELPERS
// =============================================================
import { business, whatsappDefaultMessage } from '../data/siteContent'

export const telLink = `tel:+${business.phoneRaw}`
export const mailLink = `mailto:${business.email}`

// Generic WhatsApp link with an optional custom message
export const waLink = (message = whatsappDefaultMessage) =>
  `https://wa.me/${business.phoneRaw}?text=${encodeURIComponent(message)}`

// Build a structured WhatsApp message from booking form fields.
// This is how bookings are submitted — no backend required.
export const buildBookingMessage = (data) => {
  const lines = [
    '*New Booking Enquiry — Car Rentals Manuguru*',
    '',
    `*Name:* ${data.name || '-'}`,
    `*Phone:* ${data.phone || '-'}`,
    `*Pickup:* ${data.pickup || '-'}`,
    `*Destination:* ${data.destination || '-'}`,
    `*Travel Date:* ${data.travelDate || '-'}`,
    `*Service:* ${data.service || '-'}`,
  ]
  if (data.message) {
    lines.push('', `*Message:* ${data.message}`)
  }
  return lines.join('\n')
}

// Smooth-scroll to an in-page anchor
export const scrollToSection = (href) => {
  const id = href.replace('#', '')
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
