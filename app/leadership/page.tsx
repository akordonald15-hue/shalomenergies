import { Award, BriefcaseBusiness, Compass, ShieldCheck } from "lucide-react";
import { CTASection } from "@/components/sections/CTASection";
import { LeadershipSlideshow } from "@/components/sections/LeadershipSlideshow";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/site";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "MD / Leadership",
  description:
    "Meet the leadership behind Shalom Energies Limited and learn about the company vision, management philosophy, and commitment to trustworthy delivery.",
  path: "/leadership"
});

export default function LeadershipPage() {
  return (
    <>
      <PageHero
        eyebrow="MD / Leadership"
        title="Experienced leadership gives the company its direction, discipline, and standard."
        copy="Shalom Energies Limited is led by Dr. Ernest Akor with a focus on operational excellence, professional discipline, teamwork, and long-term value for clients and partners."
      />

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <LeadershipSlideshow />
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#A46218]">
              Managing Director
            </p>
            <h2 className="text-balance text-3xl font-bold leading-tight text-navy md:text-5xl">
              Dr. Ernest Akor
            </h2>
            <div className="mt-7 space-y-5 text-base leading-8 text-slate-600">
              <p>
                Dr. Ernest Akor is a seasoned Operations Superintendent in the oil and gas
                industry, recognized for his commitment to excellence, strong work ethic, and
                practical leadership in demanding operational environments.
              </p>
              <p>
                He plays a vital role in the efficient operation of his facility, leveraging his
                wealth of experience to foster harmony within his team. His proactive approach to
                problem-solving helps address daily operational challenges and supports smooth,
                uninterrupted production processes.
              </p>
              <p>
                With a keen eye for efficiency, Dr. Akor executes both routine and non-routine
                tasks with precision. He supports management decisions that drive growth, reduce
                cost per barrel, minimize production downtime, and optimize plant operations within
                design parameters.
              </p>
              <p>
                Dr. Akor holds a B.Sc. in Technical Education, Electrical/Electronics Option, from
                Rivers State University, an M.Ed. in Educational Technology from the National Open
                University of Nigeria, and a Ph.D. in Organizational Management, Leadership and
                Policy, from Ignatius Ajuru University.
              </p>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact" variant="secondary">
                {siteConfig.profileCta}
              </ButtonLink>
              <ButtonLink href="/services" variant="primary">
                View Services
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-mist py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <SectionHeading
            eyebrow="Leadership Message"
            title="Building a company that clients can trust with serious work."
            copy="Dr. Akor’s leadership message reflects a commitment to operational excellence, responsible growth, and dependable partnerships."
            align="center"
          />
          <div className="mx-auto mt-10 max-w-4xl bg-white p-8 md:p-10">
            <p className="text-xl leading-9 text-slate-700">
              &quot;At Shalom Energies Limited, our responsibility is to deliver with clarity, discipline,
              and respect for the trust clients place in us. Our work is guided by operational
              excellence, safety awareness, teamwork, innovation, and a commitment to dependable
              results for every client and partner we serve.&quot;
            </p>
            <p className="mt-6 font-bold text-navy">Dr. Ernest Akor, Managing Director</p>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <SectionHeading
            eyebrow="Management Philosophy"
            title="The leadership principles behind the organization."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-4">
            {[
              {
                title: "Professional Discipline",
                icon: BriefcaseBusiness,
                copy: "Maintain clear standards in communication, documentation, and execution."
              },
              {
                title: "Operational Responsibility",
                icon: ShieldCheck,
                copy: "Treat safety, quality, and risk awareness as essential management concerns."
              },
              {
                title: "Long-Term Vision",
                icon: Compass,
                copy: "Build a company that can support larger opportunities with credibility."
              },
              {
                title: "Client Trust",
                icon: Award,
                copy: "Earn confidence through consistency, respect, and dependable delivery."
              }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="border border-slate-200 p-6">
                  <Icon className="text-gold" size={30} />
                  <h3 className="mt-5 text-lg font-bold text-navy">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{item.copy}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection title="Connect with Shalom Energies Limited leadership through our corporate team." />
    </>
  );
}
