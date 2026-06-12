import {
  BadgeCheck,
  BriefcaseBusiness,
  Building2,
  ClipboardCheck,
  Factory,
  Fuel,
  HardHat,
  Landmark,
  Leaf,
  LucideIcon,
  MapPin,
  Phone,
  ShieldCheck,
  Truck,
  Wrench
} from "lucide-react";

export const siteConfig = {
  name: "Shalom Energies Limited",
  tagline: "Powering Possibilities, Delivering Excellence.",
  url: "https://shalomenergies.vercel.app",
  description:
    "Shalom Energies Limited provides energy, engineering, procurement, oil and gas support, project management, operations, and technical services for corporate and industrial clients in Nigeria.",
  profileCta: "Request Company Profile",
  contact: {
    address: "No 92 Kirigene Road, Omoku, Rivers State, Nigeria",
    phone: "+234 814 303 2028",
    email: "info@shalomenergieslimited.com",
    whatsapp: "2348143032028",
    hours: "Monday - Friday, 9:00 AM - 5:00 PM",
    mapEmbed:
      "https://www.google.com/maps?q=No%2092%20Kirigene%20Road%2C%20Omoku%2C%20Rivers%20State%2C%20Nigeria&output=embed"
  }
};

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects-experience" },
  { label: "HSE & Quality", href: "/hse-quality" },
  { label: "Leadership", href: "/leadership" },
  { label: "Contact", href: "/contact" }
];

export type Service = {
  title: string;
  icon: LucideIcon;
  summary: string;
  details: string;
};

export const services: Service[] = [
  {
    title: "Energy Solutions",
    icon: Fuel,
    summary: "Reliable energy support for industrial, corporate, and infrastructure environments.",
    details:
      "We support organizations with practical energy solutions designed around reliability, operational continuity, and long-term value."
  },
  {
    title: "Engineering Services",
    icon: Wrench,
    summary: "Technical engineering support for demanding field and facility requirements.",
    details:
      "Our engineering approach combines planning discipline, field awareness, and quality-focused execution for energy and infrastructure projects."
  },
  {
    title: "Oil & Gas Support Services",
    icon: Factory,
    summary: "Operational support for oil and gas environments where safety and precision matter.",
    details:
      "We provide support services aligned with oil and gas operating standards, with attention to safety, coordination, and accountable delivery."
  },
  {
    title: "Procurement and Supply",
    icon: Truck,
    summary: "Procurement support for equipment, materials, and project delivery requirements.",
    details:
      "We help clients source, coordinate, and supply essential materials and equipment through a controlled, transparent, and business-ready process."
  },
  {
    title: "Project Management Support",
    icon: ClipboardCheck,
    summary: "Structured coordination for technical projects, field work, and vendor activities.",
    details:
      "Our project support emphasizes planning, documentation, supervision, communication, and timely execution across key project stages."
  },
  {
    title: "Operations and Maintenance",
    icon: HardHat,
    summary: "Maintenance support that protects uptime, safety, and asset performance.",
    details:
      "We support operational teams with maintenance planning, field supervision, equipment attention, and practical technical assistance."
  },
  {
    title: "Technical Advisory",
    icon: BriefcaseBusiness,
    summary: "Clear technical guidance for procurement, operations, and project decisions.",
    details:
      "We advise clients on energy, engineering, procurement, and operational considerations so decisions are better informed and better executed."
  },
  {
    title: "Infrastructure Support",
    icon: Building2,
    summary: "Project and technical support for energy, facility, and industrial infrastructure.",
    details:
      "Our infrastructure support covers coordination, technical assistance, vendor readiness, and execution support for corporate and public sector needs."
  }
];

export const differentiators = [
  "Procurement-ready corporate presentation",
  "Safety-conscious project execution",
  "Energy and engineering sector understanding",
  "Reliable coordination and communication",
  "Quality-focused service delivery",
  "Professional documentation mindset"
];

export const values = [
  {
    title: "Integrity",
    copy: "We build trust through clear communication, responsible conduct, and accountable delivery."
  },
  {
    title: "Excellence",
    copy: "We approach every engagement with discipline, quality awareness, and attention to detail."
  },
  {
    title: "Safety",
    copy: "We place health, safety, and environmental responsibility at the center of operational decisions."
  },
  {
    title: "Partnership",
    copy: "We work with clients, vendors, and project teams in a practical, respectful, and solution-focused manner."
  }
];

export const projectHighlights = [
  {
    title: "Field Operations Support",
    category: "Oil & Gas Support",
    image: "/images/projects/IMG-20260609-WA0056.jpg",
    copy: "Technical personnel and site teams supporting operational activity in a controlled field environment."
  },
  {
    title: "Equipment and Site Coordination",
    category: "Engineering Support",
    image: "/images/projects/IMG-20260609-WA0054.jpg",
    copy: "Coordination of equipment, tools, and site readiness for project and maintenance activities."
  },
  {
    title: "Inspection and Maintenance Readiness",
    category: "Operations & Maintenance",
    image: "/images/projects/IMG-20260609-WA0049.jpg",
    copy: "Field-focused inspection and support activities aligned with safe, reliable operations."
  }
];

export const sectors = [
  { title: "Oil & Gas", icon: Fuel },
  { title: "Industrial Facilities", icon: Factory },
  { title: "Public Sector", icon: Landmark },
  { title: "Infrastructure", icon: Building2 }
];

export const hsePillars = [
  {
    title: "HSE Commitment",
    icon: ShieldCheck,
    copy: "Health, safety, and environmental responsibility guide how we plan, supervise, and execute work."
  },
  {
    title: "Quality Assurance",
    icon: BadgeCheck,
    copy: "We promote careful documentation, controlled delivery, and consistent review across our engagements."
  },
  {
    title: "Environmental Responsibility",
    icon: Leaf,
    copy: "We encourage responsible field behavior, waste awareness, and respect for the environments where we operate."
  }
];

export const contactMethods = [
  { label: "Office", value: siteConfig.contact.address, icon: MapPin },
  { label: "Phone", value: siteConfig.contact.phone, icon: Phone },
  { label: "Email", value: siteConfig.contact.email, icon: BriefcaseBusiness }
];
