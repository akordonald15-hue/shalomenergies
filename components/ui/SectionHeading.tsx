type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  copy?: string;
  align?: "left" | "center";
  inverse?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  copy,
  align = "left",
  inverse = false
}: SectionHeadingProps) {
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow ? (
        <p
          className={`mb-3 text-xs font-bold uppercase tracking-[0.18em] ${
            inverse ? "text-gold" : "text-[#A46218]"
          }`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`text-balance text-3xl font-bold leading-tight md:text-4xl ${
          inverse ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {copy ? (
        <p className={`mt-5 text-base leading-8 ${inverse ? "text-white/75" : "text-slate-600"}`}>
          {copy}
        </p>
      ) : null}
    </div>
  );
}
