// =============================================================
//  CURATED ICON REGISTRY
//  Import icons ONLY from here. We import named icons explicitly
//  so Vite can tree-shake — never `import * as Icons`.
//  Reference icons by string key in siteContent.js, resolve here.
// =============================================================
import {
  ShieldCheck,
  Users,
  Plane,
  Heart,
  Briefcase,
  Route,
  Armchair,
  Sparkles,
  Fuel,
  IndianRupee,
  UserCheck,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Car,
  Menu,
  X,
  ArrowRight,
  Check,
  Star,
  Quote,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'

import { FaWhatsapp } from 'react-icons/fa'

// String-key registry used by data-driven components
export const iconRegistry = {
  ShieldCheck,
  Users,
  Plane,
  Heart,
  Briefcase,
  Route,
  Armchair,
  Sparkles,
  Fuel,
  IndianRupee,
  UserCheck,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Car,
}

// Resolve an icon by key, falling back to Car
export const getIcon = (key) => iconRegistry[key] || Car

// Direct named exports for components that need a specific icon
export {
  ShieldCheck,
  Users,
  Plane,
  Heart,
  Briefcase,
  Route,
  Armchair,
  Sparkles,
  Fuel,
  IndianRupee,
  UserCheck,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Car,
  Menu,
  X,
  ArrowRight,
  Check,
  Star,
  Quote,
  ChevronLeft,
  ChevronRight,
  FaWhatsapp,
}
