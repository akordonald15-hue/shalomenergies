import Image from "next/image";
import { CTASection } from "@/components/sections/CTASection";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { sectors, siteConfig, values } from "@/data/site";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "About Us",
  description:
    "Learn about Shalom Energies Limited, a Nigerian energy and engineering company focused on reliable service, corporate trust, and technical delivery.",
  path: "/about"
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Shalom Energies"
        title="A corporate energy and engineering partner built on trust, discipline, and delivery."
        copy="Shalom Energies Limited supports corporate, industrial, oil and gas, and public sector clients with reliable energy, engineering, procurement, and technical services."
      />

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:px-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="relative min-h-[520px] overflow-hidden">
            <Image
              src="/images/projects/IMG-20260609-WA0048.jpg"
              alt="Shalom Energies Limited field operations and technical environment"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionHeading
              eyebrow="Company Overview"
              title="Positioned for professional service in demanding operating environments."
              copy="The company exists to provide dependable energy and engineering support for organizations that require responsive execution, procurement confidence, and a quality-focused operating mindset."
            />
            <div className="mt-8 space-y-5 text-base leading-8 text-slate-600">
              <p>
                Shalom Energies Limited combines corporate professionalism with practical field
                awareness. The company is structured to support clients with energy solutions,
                engineering services, oil and gas support, procurement, project coordination,
                operations, maintenance, technical advisory, and infrastructure support.
              </p>
              <p>
                Our philosophy is simple: understand the requirement, plan responsibly, communicate
                clearly, and deliver with attention to safety, quality, and long-term client trust.
              </p>
            </div>
            <div className="mt-8">
              <ButtonLink href="/contact" variant="secondary">
                {siteConfig.profileCta}
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-mist py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 md:grid-cols-2 md:px-10">
          <div className="bg-white p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#A46218]">Vision</p>
            <h2 className="mt-3 text-2xl font-bold text-navy">
              To become a trusted energy and engineering partner recognized for reliability,
              excellence, and responsible delivery.
            </h2>
          </div>
          <div className="bg-navy p-8 text-white">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">Mission</p>
            <h2 className="mt-3 text-2xl font-bold">
              To provide practical, high-quality solutions that support client operations, project
              success, safety, and business continuity.
            </h2>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <SectionHeading
            eyebrow="Core Values"
            title="The standards behind our work."
            copy="Our values shape how we engage with clients, manage project responsibilities, and represent the company in the field."
            align="center"
          />
          <div className="mt-10 grid gap-5 md:grid-cols-4">
            {values.map((value) => (
              <div key={value.title} className="border border-slate-200 p-6">
                <h3 className="text-xl font-bold text-navy">{value.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{value.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy py-20 text-white">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <SectionHeading
            eyebrow="Industries Served"
            title="Supporting corporate, public, and industrial clients."
            copy="Shalom Energies Limited is positioned to serve organizations where reliability, documentation, and operational responsibility are essential."
            inverse
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {sectors.map((sector) => {
              const Icon = sector.icon;
              return (
                <div key={sector.title} className="border border-white/12 bg-white/7 p-6">
                  <Icon className="text-gold" size={30} />
                  <h3 className="mt-4 text-lg font-bold">{sector.title}</h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
