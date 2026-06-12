import Image from "next/image";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { navItems, services, siteConfig } from "@/data/site";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function Footer() {
  return (
    <footer className="bg-[#071A32] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-[1.2fr_0.8fr_0.8fr_1fr] md:px-10">
        <div>
          <Image
            src="/images/logo.png"
            alt="Shalom Energies Limited logo"
            width={92}
            height={92}
            className="h-20 w-20 rounded bg-white object-contain p-2"
          />
          <p className="mt-5 max-w-sm text-sm leading-7 text-white/70">
            {siteConfig.description}
          </p>
          <p className="mt-4 text-sm font-semibold text-gold">{siteConfig.tagline}</p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-white">Pages</h3>
          <div className="mt-5 flex flex-col gap-3">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm text-white/70 hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-white">Services</h3>
          <div className="mt-5 flex flex-col gap-3">
            {services.slice(0, 6).map((service) => (
              <Link
                key={service.title}
                href="/services"
                className="text-sm text-white/70 hover:text-white"
              >
                {service.title}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-white">Contact</h3>
          <div className="mt-5 space-y-4 text-sm text-white/70">
            <p>{siteConfig.contact.address}</p>
            <p className="flex items-center gap-2">
              <Phone size={16} />
              <span>{siteConfig.contact.phone}</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail size={16} />
              <span>{siteConfig.contact.email}</span>
            </p>
          </div>
          <div className="mt-6">
            <ButtonLink href="/contact" variant="primary" showIcon={false}>
              {siteConfig.profileCta}
            </ButtonLink>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-6 py-5 text-center text-xs text-white/55">
        &copy; {new Date().getFullYear()} Shalom Energies Limited. All rights reserved.
      </div>
    </footer>
  );
}
