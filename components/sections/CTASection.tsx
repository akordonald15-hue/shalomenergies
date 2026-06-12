import { ButtonLink } from "@/components/ui/ButtonLink";
import { siteConfig } from "@/data/site";

type CTASectionProps = {
  title?: string;
  copy?: string;
};

export function CTASection({
  title = "Ready to discuss a project, vendor registration, or partnership opportunity?",
  copy = "Share your requirement with Shalom Energies Limited and our team will respond with the right next step."
}: CTASectionProps) {
  return (
    <section className="bg-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-14 md:grid-cols-[1fr_auto] md:items-center md:px-10">
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-gold">
            Corporate Enquiry
          </p>
          <h2 className="text-balance text-3xl font-bold leading-tight md:text-4xl">{title}</h2>
          <p className="mt-4 max-w-2xl leading-7 text-white/75">{copy}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
          <ButtonLink href="/contact" variant="primary">
            {siteConfig.profileCta}
          </ButtonLink>
          <ButtonLink href="/contact" variant="light">
            Contact Our Team
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
