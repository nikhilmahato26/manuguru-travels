// =============================================================
//  SINGLE SOURCE OF TRUTH
//  Edit business info, copy, images and contact details here.
//  Nothing else in the codebase hardcodes this data.
// =============================================================

export const business = {
  name: 'Car Rentals Manuguru',
  shortName: 'Manuguru Rentals',
  tagline: 'Comfort • Safety • Reliability',
  phone: '+91 96402 40494',
  phoneRaw: '919640240494', // used for tel: and wa.me links
  email: 'jayanthsuggala@gmail.com',
  location: 'Manuguru, Telangana, India',
  locationShort: 'Manuguru',
}

// Prefilled WhatsApp greeting (used by header / floating buttons)
export const whatsappDefaultMessage =
  'Hello Car Rentals Manuguru, I would like to enquire about booking a car.'

// -------------------------------------------------------------
//  IMAGES
//  Swap these URLs with your own /src/assets/images/ files
//  before launch. Currently using high-quality stock imagery.
// -------------------------------------------------------------
export const images = {
  hero: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2000&q=80',
  swift:
    'https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=1400&q=80',
}

// -------------------------------------------------------------
//  HERO
// -------------------------------------------------------------
export const hero = {
  heading: 'Premium Car Rentals In Manuguru',
  subheading: 'Comfort • Safety • Reliability',
  description:
    'Well maintained vehicles for family trips, airport transfers, wedding events, corporate travel and outstation journeys.',
  badges: [
    'Well Maintained Cars',
    'Professional Service',
    'Family Friendly',
    '24/7 Booking Support',
  ],
}

// -------------------------------------------------------------
//  FEATURED FLEET
// -------------------------------------------------------------
export const fleet = {
  featured: {
    name: 'Swift VXI',
    year: '2023',
    image: images.swift,
    tagline: 'The cornerstone of our fleet — refined, reliable, ready.',
    highlights: [
      { icon: 'Users', label: 'Family Friendly' },
      { icon: 'Route', label: 'Outstation Ready' },
      { icon: 'Plane', label: 'Airport Transfer' },
      { icon: 'Armchair', label: 'Comfortable Seating' },
      { icon: 'Sparkles', label: 'Clean & Sanitized' },
      { icon: 'Fuel', label: 'Fuel Efficient' },
    ],
    specs: [
      { label: 'Model Year', value: '2023' },
      { label: 'Seating', value: '5 Adults' },
      { label: 'Transmission', value: 'Manual' },
      { label: 'Condition', value: 'Excellent' },
    ],
  },
}

// -------------------------------------------------------------
//  SERVICES
// -------------------------------------------------------------
export const services = [
  {
    title: 'Well Maintained Cars',
    description: 'Spotless, regularly serviced vehicles you can trust on every journey.',
    image:
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80',
    icon: 'ShieldCheck',
  },
  {
    title: 'Family Trips',
    description: 'Spacious, comfortable rides for memorable family getaways.',
    image:
      'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1200&q=80',
    icon: 'Users',
  },
  {
    title: 'Airport Pickup & Drop',
    description: 'On-time transfers so you never miss a flight or a welcome.',
    image:
      'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80',
    icon: 'Plane',
  },
  {
    title: 'Wedding Events',
    description: 'Make the big day special with a clean, presentable car.',
    image:
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80',
    icon: 'Heart',
  },
  {
    title: 'Corporate Contract',
    description: 'Reliable monthly vehicle contracts for businesses and teams.',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    icon: 'Briefcase',
  },
  {
    title: 'Outstation Trips',
    description: 'Long-distance comfort for highways and weekend escapes.',
    image:
      'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80',
    icon: 'Route',
  },
]

// -------------------------------------------------------------
//  WHY CHOOSE US
// -------------------------------------------------------------
export const whyChooseUs = [
  { icon: 'ShieldCheck', title: 'Well Maintained Vehicles' },
  { icon: 'IndianRupee', title: 'Affordable Pricing' },
  { icon: 'Armchair', title: 'Comfortable Journey' },
  { icon: 'UserCheck', title: 'Professional Drivers' },
  { icon: 'Users', title: 'Family Friendly' },
  { icon: 'Briefcase', title: 'Corporate Solutions' },
  { icon: 'Heart', title: 'Wedding Transportation' },
  { icon: 'Plane', title: 'Airport Transfers' },
]

// -------------------------------------------------------------
//  STATS (counter animation)
// -------------------------------------------------------------
export const stats = [
  { value: 500, suffix: '+', label: 'Happy Customers' },
  { value: 100, suffix: '%', label: 'Sanitized Rides' },
  { value: 24, suffix: '/7', label: 'Booking Support' },
  { value: 5, suffix: '★', label: 'Service Rating' },
]

// -------------------------------------------------------------
//  BOOKING PROCESS
// -------------------------------------------------------------
export const bookingProcess = [
  { step: '01', title: 'Choose Service', description: 'Pick the trip type that fits your plan.' },
  { step: '02', title: 'Contact Us', description: 'Reach out by call, WhatsApp or the form.' },
  { step: '03', title: 'Confirm Booking', description: 'We confirm your car, date and route.' },
  { step: '04', title: 'Enjoy Your Ride', description: 'Sit back and travel in comfort.' },
]

// -------------------------------------------------------------
//  GALLERY  (masonry — vary the span for visual rhythm)
// -------------------------------------------------------------
export const gallery = [
  {
    caption: 'Swift VXI',
    span: 'tall',
    image:
      'https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=900&q=80',
  },
  {
    caption: 'Airport Service',
    span: 'wide',
    image:
      'https://images.unsplash.com/photo-1556122071-e404eaedb77f?auto=format&fit=crop&w=1200&q=80',
  },
  {
    caption: 'Wedding Car',
    span: 'normal',
    image:
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80',
  },
  {
    caption: 'Family Tour',
    span: 'normal',
    image:
      'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=900&q=80',
  },
  {
    caption: 'Outstation Travel',
    span: 'wide',
    image:
      'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80',
  },
  {
    caption: 'On The Highway',
    span: 'tall',
    image:
      'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=900&q=80',
  },
]

// -------------------------------------------------------------
//  TESTIMONIALS
// -------------------------------------------------------------
export const testimonials = [
  {
    name: 'Ravi Teja',
    role: 'Family Trip',
    quote:
      'Booked the Swift for a weekend trip with my family. The car was spotless and the service was on time. Highly recommended in Manuguru.',
    rating: 5,
  },
  {
    name: 'Sneha Reddy',
    role: 'Airport Transfer',
    quote:
      'Reliable airport pickup at an early hour. Driver was professional and the ride was very comfortable.',
    rating: 5,
  },
  {
    name: 'Mahesh Kumar',
    role: 'Corporate Contract',
    quote:
      'We use them for our office travel needs. Always punctual, clean vehicles and fair pricing.',
    rating: 5,
  },
  {
    name: 'Lakshmi Prasad',
    role: 'Wedding Event',
    quote:
      'The car looked great for our wedding. Everything was arranged smoothly and on schedule.',
    rating: 5,
  },
]

// -------------------------------------------------------------
//  SERVICE OPTIONS (booking form dropdown)
// -------------------------------------------------------------
export const serviceOptions = [
  'Family Trip',
  'Airport Pickup & Drop',
  'Wedding Event',
  'Corporate Contract',
  'Outstation Trip',
  'Other',
]

// -------------------------------------------------------------
//  NAVIGATION
// -------------------------------------------------------------
export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Fleet', href: '#fleet' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]
