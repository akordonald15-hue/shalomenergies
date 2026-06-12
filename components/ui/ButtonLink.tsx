import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "light";
  showIcon?: boolean;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  showIcon = true
}: ButtonLinkProps) {
  const variants = {
    primary:
      "bg-gold text-navy hover:bg-[#C97918] hover:text-white focus-visible:outline-gold",
    secondary:
      "border border-navy/20 bg-white text-navy hover:border-gold hover:text-[#8A4B0B] focus-visible:outline-navy",
    light:
      "border border-white/25 bg-white/10 text-white hover:bg-white hover:text-navy focus-visible:outline-white"
  };

  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded px-5 py-3 text-sm font-semibold transition ${variants[variant]} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2`}
    >
      <span>{children}</span>
      {showIcon ? <ArrowRight aria-hidden="true" size={17} /> : null}
    </Link>
  );
}
