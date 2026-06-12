import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { CTASection } from "@/components/sections/CTASection";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { contactMethods, siteConfig } from "@/data/site";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Contact Us",
  description:
    "Contact Shalom Energies Limited for company profile requests, procurement enquiries, vendor registration, project discussions, and partnership opportunities.",
  path: "/contact"
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Start a corporate enquiry, procurement discussion, or project conversation."
        copy="Reach Shalom Energies Limited for company profile requests, vendor registration enquiries, service information, project support, and partnership opportunities."
        cta={false}
      />

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:px-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHeading
              eyebrow="Contact Details"
              title="Speak with our team."
              copy="Contact Shalom Energies Limited for procurement enquiries, vendor registration information, company profile requests, project discussions, and partnership opportunities."
            />
            <div className="mt-8 space-y-4">
              {contactMethods.map((method) => {
                const Icon = method.icon;
                return (
                  <div key={method.label} className="flex gap-4 border border-slate-200 p-5">
                    <Icon className="mt-1 shrink-0 text-gold" size={22} />
                    <div>
                      <p className="text-sm font-bold uppercase tracking-[0.14em] text-slate-500">
                        {method.label}
                      </p>
                      <p className="mt-1 font-semibold text-navy">{method.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <Link
                href={`https://wa.me/${siteConfig.contact.whatsapp}`}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded bg-[#1F8A5B] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#176D48]"
              >
                <MessageCircle size={18} />
                WhatsApp
              </Link>
              <Link
                href={`mailto:${siteConfig.contact.email}`}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded border border-navy/20 px-5 py-3 text-sm font-bold text-navy transition hover:border-gold"
              >
                <Mail size={18} />
                Email Us
              </Link>
            </div>

            <div className="mt-8 bg-mist p-6">
              <h3 className="font-bold text-navy">Procurement & Vendor Enquiries</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Procurement teams and vendor registration officers may request the company profile,
                registration documents, service information, and capability details through this
                contact channel.
              </p>
              <p className="mt-4 text-sm font-semibold text-navy">Business hours: {siteConfig.contact.hours}</p>
            </div>
          </div>

          <div className="bg-navy p-6 text-white md:p-8">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-gold">
              {siteConfig.profileCta}
            </p>
            <h2 className="text-3xl font-bold">Send an enquiry</h2>
            <p className="mt-3 text-sm leading-7 text-white/70">
              Share your requirement and our team will respond through the appropriate corporate
              channel.
            </p>
            <form
              action={`mailto:${siteConfig.contact.email}`}
              method="POST"
              encType="text/plain"
              className="mt-8 grid gap-4"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-semibold">
                  Full name
                  <input
                    name="name"
                    required
                    className="min-h-12 rounded border border-white/15 bg-white px-4 text-navy outline-none focus:border-gold"
                  />
                </label>
                <label className="grid gap-2 text-sm font-semibold">
                  Company
                  <input
                    name="company"
                    className="min-h-12 rounded border border-white/15 bg-white px-4 text-navy outline-none focus:border-gold"
                  />
                </label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-semibold">
                  Email
                  <input
                    name="email"
                    type="email"
                    required
                    className="min-h-12 rounded border border-white/15 bg-white px-4 text-navy outline-none focus:border-gold"
                  />
                </label>
                <label className="grid gap-2 text-sm font-semibold">
                  Phone
                  <input
                    name="phone"
                    className="min-h-12 rounded border border-white/15 bg-white px-4 text-navy outline-none focus:border-gold"
                  />
                </label>
              </div>
              <label className="grid gap-2 text-sm font-semibold">
                Enquiry type
                <select
                  name="enquiryType"
                  className="min-h-12 rounded border border-white/15 bg-white px-4 text-navy outline-none focus:border-gold"
                  defaultValue="Request Company Profile"
                >
                  <option>General Enquiry</option>
                  <option>Procurement / Vendor Registration</option>
                  <option>Request Company Profile</option>
                  <option>Project Discussion</option>
                  <option>Partnership Enquiry</option>
                </select>
              </label>
              <label className="grid gap-2 text-sm font-semibold">
                Message
                <textarea
                  name="message"
                  required
                  rows={5}
                  className="rounded border border-white/15 bg-white px-4 py-3 text-navy outline-none focus:border-gold"
                />
              </label>
              <button
                type="submit"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded bg-gold px-5 py-3 text-sm font-bold text-navy transition hover:bg-[#C97918] hover:text-white"
              >
                <Send size={18} />
                Send Enquiry
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="bg-mist py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-8 flex items-center gap-3">
            <MapPin className="text-gold" size={24} />
            <h2 className="text-2xl font-bold text-navy">Location Map</h2>
          </div>
          <div className="overflow-hidden border border-slate-200 bg-white">
            <iframe
              title="Shalom Energies Limited map location"
              src={siteConfig.contact.mapEmbed}
              className="h-[430px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <CTASection title="Request the company profile or send a procurement enquiry." />
    </>
  );
}
