import { ButtonLink } from "@/components/ui/ButtonLink";
import { siteConfig } from "@/data/site";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  copy: string;
  cta?: boolean;
};

export function PageHero({ eyebrow, title, copy, cta = true }: PageHeroProps) {
  return (
    <section className="bg-navy pt-28 text-white md:pt-32">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:py-20">
        <div className="max-w-4xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-gold">{eyebrow}</p>
          <h1 className="text-balance text-4xl font-bold leading-tight md:text-6xl">{title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-white/75">{copy}</p>
          {cta ? (
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact" variant="primary">
                {siteConfig.profileCta}
              </ButtonLink>
              <ButtonLink href="/services" variant="light">
                Explore Services
              </ButtonLink>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
