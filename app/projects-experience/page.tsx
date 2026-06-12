import Image from "next/image";
import { CTASection } from "@/components/sections/CTASection";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projectHighlights, sectors, siteConfig } from "@/data/site";
import { createMetadata } from "@/lib/metadata";

const categories = [
  "Energy infrastructure support",
  "Oil and gas support services",
  "Procurement and supply projects",
  "Engineering project support",
  "Operations and maintenance work",
  "Technical advisory engagements"
];

const capabilityHighlights = [
  "Field operations coordination",
  "Equipment and material support",
  "Safety-conscious execution",
  "Technical project documentation",
  "Industrial service readiness",
  "Corporate procurement support"
];

export const metadata = createMetadata({
  title: "Projects & Experience",
  description:
    "View Shalom Energies Limited project experience, sector capability, selected field work highlights, and energy and engineering project support focus.",
  path: "/projects-experience"
});

export default function ProjectsExperiencePage() {
  return (
    <>
      <PageHero
        eyebrow="Projects & Experience"
        title="Experience shaped by field realities and corporate expectations."
        copy="Shalom Energies Limited supports clients through practical field coordination, technical support, procurement readiness, and responsible project execution."
      />

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:px-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHeading
              eyebrow="Experience Overview"
              title="Project support across energy, engineering, and industrial environments."
              copy="The company’s experience is presented with a focus on capability, operational readiness, and the categories of work relevant to procurement and project decision-makers."
            />
            <div className="mt-8">
              <ButtonLink href="/contact" variant="secondary">
                {siteConfig.profileCta}
              </ButtonLink>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {categories.map((category) => (
              <div key={category} className="border border-slate-200 p-5">
                <p className="font-bold text-navy">{category}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <SectionHeading
            eyebrow="Selected Highlights"
            title="Project and field activity snapshots."
            copy="Project photos show real operational context and reinforce the company’s energy and engineering focus."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {projectHighlights.map((project) => (
              <article key={project.title} className="bg-white">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={project.image}
                    alt={project.copy}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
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

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:px-10 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Sector Experience"
              title="Prepared for clients with complex operational expectations."
              copy="Our corporate presence supports vendor registration, tender review, and business development conversations across priority sectors."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {sectors.map((sector) => {
                const Icon = sector.icon;
                return (
                  <div key={sector.title} className="bg-mist p-6">
                    <Icon className="text-gold" size={28} />
                    <h3 className="mt-4 font-bold text-navy">{sector.title}</h3>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="bg-navy p-8 text-white">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
              Capability Highlights
            </p>
            <div className="mt-6 grid gap-4">
              {capabilityHighlights.map((item) => (
                <div key={item} className="border border-white/12 p-4">
                  <p className="font-semibold">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection title="Request company information for project or vendor review." />
    </>
  );
}
