import Image from "next/image";
import { CTASection } from "@/components/sections/CTASection";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services, siteConfig } from "@/data/site";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Services",
  description:
    "Explore Shalom Energies Limited services across energy solutions, engineering, oil and gas support, procurement, project management, operations, maintenance, and technical advisory.",
  path: "/services"
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Energy and engineering services for corporate and industrial requirements."
        copy="Our service portfolio is built for organizations that need a dependable partner for technical execution, procurement support, field coordination, and operational continuity."
      />

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <SectionHeading
            eyebrow="Capabilities"
            title="Clear service areas for procurement and project evaluation."
            copy="Each capability is structured to help decision-makers understand how Shalom Energies Limited can support serious operational and project needs."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div key={service.title} className="border border-slate-200 bg-white p-6">
                  <Icon className="text-gold" size={30} />
                  <h3 className="mt-5 text-lg font-bold text-navy">{service.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{service.summary}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-mist py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:px-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHeading
              eyebrow="Detailed Scope"
              title="Practical support across the service lifecycle."
              copy="From planning and procurement to field support and maintenance, the company is positioned to work with clients that value clarity, discipline, and accountable delivery."
            />
            <div className="mt-8">
              <ButtonLink href="/contact" variant="secondary">
                {siteConfig.profileCta}
              </ButtonLink>
            </div>
          </div>
          <div className="space-y-4">
            {services.map((service) => (
              <article key={service.title} className="grid gap-4 bg-white p-6 md:grid-cols-[220px_1fr]">
                <h3 className="text-xl font-bold text-navy">{service.title}</h3>
                <p className="leading-7 text-slate-600">{service.details}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:px-10 lg:grid-cols-2 lg:items-center">
          <div className="relative min-h-[460px] overflow-hidden">
            <Image
              src="/images/projects/IMG-20260609-WA0052.jpg"
              alt="Energy and engineering equipment used in field operations"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionHeading
              eyebrow="Delivery Approach"
              title="Structured, responsive, and procurement-conscious."
              copy="Our approach is designed to give clients confidence before, during, and after engagement."
            />
            <div className="mt-8 grid gap-4">
              {[
                "Clarify technical and business requirements",
                "Plan scope, responsibilities, timelines, and documentation",
                "Coordinate people, materials, equipment, and vendors",
                "Execute with safety, quality, and communication discipline",
                "Review outcomes and support the next operational step"
              ].map((item, index) => (
                <div key={item} className="flex gap-4 border-l-2 border-gold bg-mist p-4">
                  <span className="font-bold text-[#A46218]">{String(index + 1).padStart(2, "0")}</span>
                  <p className="font-semibold text-navy">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection title="Need service information for procurement or project review?" />
    </>
  );
}
