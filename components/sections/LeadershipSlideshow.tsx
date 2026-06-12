"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

const slides = [
  {
    src: "/images/leadership/md-founder.jpg",
    alt: "Dr. Ernest Akor, Managing Director of Shalom Energies Limited"
  },
  {
    src: "/images/leadership/md-founder-alt.jpg",
    alt: "Formal portrait of Dr. Ernest Akor"
  }
];

export function LeadershipSlideshow() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 5500);

    return () => window.clearInterval(interval);
  }, []);

  const previous = () => {
    setActive((current) => (current === 0 ? slides.length - 1 : current - 1));
  };

  const next = () => {
    setActive((current) => (current + 1) % slides.length);
  };

  return (
    <div className="relative overflow-hidden bg-mist p-4">
      <div className="relative aspect-[5/6] w-full overflow-hidden bg-white">
        {slides.map((slide, index) => (
          <Image
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            fill
            sizes="(min-width: 1024px) 34vw, 100vw"
            className={`object-cover transition-opacity duration-700 ${
              active === index ? "opacity-100" : "opacity-0"
            }`}
            priority={index === 0}
          />
        ))}
      </div>

      <div className="absolute bottom-7 left-7 flex gap-2">
        {slides.map((slide, index) => (
          <button
            key={slide.src}
            type="button"
            aria-label={`Show leadership photo ${index + 1}`}
            onClick={() => setActive(index)}
            className={`h-2.5 w-8 rounded-full transition ${
              active === index ? "bg-gold" : "bg-white/70"
            }`}
          />
        ))}
      </div>

      <div className="absolute right-7 top-7 flex gap-2">
        <button
          type="button"
          aria-label="Previous leadership photo"
          onClick={previous}
          className="inline-flex h-10 w-10 items-center justify-center rounded bg-navy text-white transition hover:bg-gold hover:text-navy"
        >
          <ChevronLeft size={19} />
        </button>
        <button
          type="button"
          aria-label="Next leadership photo"
          onClick={next}
          className="inline-flex h-10 w-10 items-center justify-center rounded bg-navy text-white transition hover:bg-gold hover:text-navy"
        >
          <ChevronRight size={19} />
        </button>
      </div>
    </div>
  );
}
