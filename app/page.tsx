import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  ClipboardCheck,
  HardHat,
  ShieldCheck,
  Sparkles
} from "lucide-react";
import { CTASection } from "@/components/sections/CTASection";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { differentiators, hsePillars, projectHighlights, services, siteConfig } from "@/data/site";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Shalom Energies Limited | Energy & Engineering Company in Nigeria",
  description: siteConfig.description
});

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy pt-20 text-white">
        <div className="absolute inset-0 opacity-35">
          <Image
            src="/images/projects/IMG-20260609-WA0056.jpg"
            alt="Shalom Energies Limited field operations team at an energy facility"
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/92 to-navy/55" />
        <div className="relative mx-auto grid min-h-[760px] max-w-7xl items-center gap-12 px-6 py-20 md:px-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 border-l-2 border-gold bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-gold">
              <Sparkles size={15} />
              Premium Energy & Engineering Partner
            </p>
            <h1 className="text-balance text-5xl font-bold leading-[1.04] md:text-7xl">
              Powering Possibilities, Delivering Excellence.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/78">
              Shalom Energies Limited is a Nigerian energy and engineering company providing
              reliable solutions across energy, engineering, procurement, oil and gas support,
              project management, operations, and technical services.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact" variant="primary">
                {siteConfig.profileCta}
              </ButtonLink>
              <ButtonLink href="/services" variant="light">
                Explore Services
              </ButtonLink>
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="executive-frame relative ml-auto max-w-md bg-white p-7 shadow-executive">
              <Image
                src="/images/logo.png"
                alt="Shield SE monogram logo for Shalom Energies Limited"
                width={520}
                height={520}
                className="aspect-square w-full object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-5 px-6 py-7 md:grid-cols-3 md:px-10">
          {[
            "Energy & Engineering Solutions",
            "HSE-Focused Operations",
            "Procurement-Ready Corporate Partner"
          ].map((item) => (
            <div key={item} className="flex items-center gap-3 text-sm font-bold text-navy">
              <BadgeCheck className="text-gold" size={20} />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <SectionHeading
              eyebrow="Services"
              title="Reliable support for energy, industrial, and infrastructure requirements."
              copy="Our services are organized for clients that need dependable execution, clear communication, and a professional partner that understands technical environments."
            />
            <div className="grid gap-4 sm:grid-cols-2">
              {services.slice(0, 4).map((service) => {
                const Icon = service.icon;
                return (
                  <Link
                    key={service.title}
                    href="/services"
                    className="group border border-slate-200 bg-white p-6 transition hover:border-gold hover:shadow-executive"
                  >
                    <Icon className="text-gold" size={28} />
                    <h3 className="mt-5 text-lg font-bold text-navy">{service.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{service.summary}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#A46218]">
                      View service <ArrowRight size={16} />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-mist py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:px-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Why Choose Us"
              title="Built for serious corporate engagements."
              copy="Shalom Energies Limited is positioned to support procurement teams, engineering decision-makers, and corporate clients with a disciplined and trustworthy service posture."
            />
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {differentiators.map((item) => (
                <div key={item} className="flex gap-3 bg-white p-4">
                  <ClipboardCheck className="mt-1 shrink-0 text-gold" size={19} />
                  <p className="text-sm font-semibold leading-6 text-navy">{item}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative min-h-[430px] overflow-hidden">
            <Image
              src="/images/projects/IMG-20260609-WA0054.jpg"
              alt="Engineering support equipment and site operations"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-navy py-20 text-white">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <SectionHeading
              eyebrow="HSE & Quality"
              title="Safety, quality, and compliance awareness guide the way we work."
              copy="We approach field and corporate engagements with the seriousness expected in energy, engineering, and industrial environments."
              inverse
            />
            <div className="grid gap-4 md:grid-cols-3">
              {hsePillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="border border-white/12 bg-white/7 p-6">
                    <Icon className="text-gold" size={30} />
                    <h3 className="mt-5 text-lg font-bold">{pillar.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-white/70">{pillar.copy}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Projects & Experience"
              title="Field experience and project support capability."
              copy="Selected highlights from project and operational activity."
            />
            <ButtonLink href="/projects-experience" variant="secondary">
              View Experience
            </ButtonLink>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {projectHighlights.map((project) => (
              <article key={project.title} className="group border border-slate-200 bg-white">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.copy}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#A46218]">
                    {project.category}
                  </p>
                  <h3 className="mt-3 text-xl font-bold text-navy">{project.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{project.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
