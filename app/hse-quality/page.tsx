import Image from "next/image";
import { AlertTriangle, CheckCircle2, GraduationCap, Leaf, ShieldCheck, Users } from "lucide-react";
import { CTASection } from "@/components/sections/CTASection";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { createMetadata } from "@/lib/metadata";

const commitments = [
  {
    title: "HSE Commitment",
    icon: ShieldCheck,
    copy: "We treat health, safety, and environmental responsibility as core operating expectations, not optional additions."
  },
  {
    title: "Quality Assurance",
    icon: CheckCircle2,
    copy: "Our quality mindset supports controlled execution, review, documentation, and continuous improvement."
  },
  {
    title: "Safety Culture",
    icon: Users,
    copy: "We encourage teams to work with awareness, supervision, communication, and respect for site procedures."
  },
  {
    title: "Environmental Responsibility",
    icon: Leaf,
    copy: "We promote practical environmental care across field operations, waste awareness, and responsible conduct."
  },
  {
    title: "Risk Management",
    icon: AlertTriangle,
    copy: "We identify operational risks early and support work planning that reduces exposure for people, assets, and clients."
  },
  {
    title: "Training and Supervision",
    icon: GraduationCap,
    copy: "We recognize the importance of briefing, training, site supervision, and competent participation in technical work."
  }
];

export const metadata = createMetadata({
  title: "HSE & Quality",
  description:
    "Shalom Energies Limited is committed to health, safety, environmental responsibility, quality assurance, risk management, compliance, training, and supervision.",
  path: "/hse-quality"
});

export default function HseQualityPage() {
  return (
    <>
      <PageHero
        eyebrow="HSE & Quality"
        title="Safety, quality, and responsibility are central to credible project delivery."
        copy="Shalom Energies Limited approaches energy and engineering work with a strong awareness of safety culture, environmental responsibility, quality assurance, compliance, training, and risk management."
      />

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Operating Standard"
              title="A disciplined approach to field and corporate responsibility."
              copy="Clients in energy, oil and gas, engineering, and infrastructure need partners that understand the importance of safe work, clear documentation, and quality-focused delivery."
            />
            <div className="mt-8 space-y-5 text-base leading-8 text-slate-600">
              <p>
                Our HSE and quality posture is designed to support responsible planning, site
                awareness, practical supervision, and consistent communication with stakeholders.
              </p>
              <p>
                The objective is to protect people, support client assets, respect the operating
                environment, and deliver work in a manner that builds long-term confidence.
              </p>
            </div>
          </div>
          <div className="relative min-h-[500px] overflow-hidden">
            <Image
              src="/images/projects/IMG-20260609-WA0050.jpg"
              alt="Safety-conscious technical field work at an energy site"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-mist py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <SectionHeading
            eyebrow="Commitments"
            title="The principles that shape our operating conduct."
            copy="These commitments guide project planning, field coordination, documentation, vendor engagement, and client communication."
            align="center"
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {commitments.map((commitment) => {
              const Icon = commitment.icon;
              return (
                <article key={commitment.title} className="bg-white p-7">
                  <Icon className="text-gold" size={32} />
                  <h3 className="mt-5 text-xl font-bold text-navy">{commitment.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{commitment.copy}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-navy py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:px-10 lg:grid-cols-3">
          {[
            {
              title: "Compliance Mindset",
              copy: "We recognize the need for documentation, responsible conduct, and alignment with client procedures."
            },
            {
              title: "Quality Review",
              copy: "We support project outcomes through checks, communication, and a commitment to practical standards."
            },
            {
              title: "Continuous Improvement",
              copy: "We learn from each engagement and refine how people, tools, and processes support better delivery."
            }
          ].map((item) => (
            <div key={item.title} className="border-l-2 border-gold bg-white/7 p-6">
              <h3 className="text-xl font-bold">{item.title}</h3>
              <p className="mt-3 leading-7 text-white/70">{item.copy}</p>
            </div>
          ))}
        </div>
      </section>

      <CTASection title="Share your HSE, compliance, or project requirement with our team." />
    </>
  );
}
