# Shalom Energies Limited Website Execution Plan

## Version 1 Scope

Build a premium, frontend-only corporate informational website for Shalom Energies Limited using Next.js App Router, TypeScript, and Tailwind CSS.

The site must communicate an executive, procurement-ready energy and engineering brand without adding backend complexity.

## Included

- 7-page responsive corporate website
- Next.js App Router
- TypeScript
- Tailwind CSS
- Reusable components
- SEO metadata per page
- Open Graph metadata
- Sitemap and robots.txt
- Optimized image usage through Next.js Image
- Contact form prepared for a frontend form provider
- WhatsApp link
- Google Map embed placeholder
- Strong company profile CTAs

## Excluded

- Backend
- Database
- Admin dashboard
- Authentication
- Payment system
- User accounts
- Careers page
- Client portal
- Complex API integrations

## Sitemap

1. Home: `/`
2. About Us: `/about`
3. Services: `/services`
4. Projects & Experience: `/projects-experience`
5. HSE & Quality: `/hse-quality`
6. MD / Leadership: `/leadership`
7. Contact Us: `/contact`

## Global Brand Direction

- Logo: Shield SE monogram
- Primary navy: `#0A2342`
- Accent gold: `#D98A24`
- Background: white and light neutral surfaces
- Typography: professional sans-serif
- Motion: minimal, subtle, and functional
- Tone: premium, corporate, trustworthy, modern, energy-focused

## Company Profile CTA Strategy

Use "Request Company Profile" across Version 1 because the supplied assets do not include a company profile PDF. If a profile PDF is later provided, the CTA can become "Download Company Profile".

CTA placement:

- Homepage hero
- About page
- Services page
- Projects & Experience page
- Contact page
- Footer

## Page Requirements

### Home

- Hero section
- Strong headline
- Positioning statement
- CTA buttons
- Services overview
- Why choose us
- HSE summary
- Project/experience highlight
- Company profile CTA
- Contact CTA
- Footer

### About Us

- Company overview
- Background
- Vision
- Mission
- Core values
- Corporate philosophy
- Industries served
- Company profile CTA

### Services

- Energy Solutions
- Engineering Services
- Oil & Gas Support Services
- Procurement and Supply
- Project Management Support
- Operations and Maintenance
- Technical Advisory
- Infrastructure Support

### Projects & Experience

- Experience overview
- Project categories
- Selected project summaries
- Sector experience
- Capability highlights
- Project photos
- Company profile CTA

### HSE & Quality

- HSE commitment
- Quality assurance statement
- Safety culture
- Environmental responsibility
- Risk management
- Compliance mindset
- Training and supervision

### MD / Leadership

- MD / Founder photo
- MD / Founder biography
- Professional background
- Leadership message
- Company vision from leadership
- Management philosophy
- Optional management team section

### Contact Us

- Address
- Phone number
- Email address
- Business hours
- Procurement enquiry instructions
- Vendor registration enquiry note
- Frontend-ready contact form
- WhatsApp link
- Google Map embed
- Company profile CTA

## Implementation Roadmap

1. Prepare assets and project files.
2. Create Next.js, Tailwind, and TypeScript configuration.
3. Build reusable layout and UI components.
4. Build shared content data for services, projects, navigation, and contact details.
5. Implement all 7 pages with responsive layouts.
6. Add SEO metadata, sitemap, robots, and image alt text.
7. Run lint/build checks and fix issues.
8. Start local dev server for review.

## Launch Notes

- Replace placeholder contact details with final approved business details before launch.
- Replace placeholder Formspree endpoint with the actual frontend form provider endpoint.
- Replace Google Map embed placeholder with the official office map embed.
- Add the company profile PDF to `public/documents/` when available, then update CTA links from request flow to direct download.
