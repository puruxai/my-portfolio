import Image from "next/image";
import aboutData from "@/data/knowledge/about.json";
import educationData from "@/data/knowledge/education.json";

export default function Hero() {
  return (
    <section
      id="home"
      className="w-full bg-[#EFE9E4] text-[#141414] pt-4 pb-8 sm:pt-6 sm:pb-10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col items-center">
        {/* Bold Headline Behind Cut-Out Portrait Stage */}
        <div className="relative w-full flex flex-col items-center justify-center pt-2 sm:pt-3">
          {/* Desktop Headline (2 huge lines behind cut-out) */}
          <div
            aria-hidden="true"
            className="hidden md:flex flex-col items-center text-center select-none pointer-events-none z-0 w-full"
          >
            <span className="hero-slide-up block font-black uppercase tracking-[-0.03em] leading-[0.88] text-[#141414] text-[clamp(4.2rem,8.4vw,7.75rem)] whitespace-nowrap">
              I&apos;M AN
            </span>
            <span className="hero-slide-up-delay md:mt-[104px] block font-black uppercase tracking-[-0.03em] leading-[0.88] text-[#141414] text-[clamp(4.2rem,8.4vw,7.75rem)] whitespace-nowrap">
              AI/ML ENGINEER
            </span>
          </div>

          {/* Mobile Screen-Reader H1 + Stacked 3 Huge Lines */}
          <h1 className="sr-only">Purusottam Dash — AI/ML Engineer</h1>
          <div
            aria-hidden="true"
            className="flex md:hidden flex-col items-center text-center select-none pointer-events-none z-0 w-full"
          >
            <span className="hero-slide-up block font-black uppercase tracking-[-0.03em] leading-[0.88] text-[#141414] text-[clamp(3rem,15vw,4.5rem)] whitespace-nowrap">
              I&apos;M AN
            </span>
            <span className="hero-slide-up-delay block font-black uppercase tracking-[-0.03em] leading-[0.88] text-[#141414] text-[clamp(3rem,15vw,4.5rem)] whitespace-nowrap">
              AI/ML
            </span>
            <span className="hero-slide-up-delay block font-black uppercase tracking-[-0.03em] leading-[0.88] text-[#141414] text-[clamp(3rem,15vw,4.5rem)] whitespace-nowrap">
              ENGINEER
            </span>
          </div>

          {/* Centered Transparent Cut-Out Portrait + Orange Asterisk Behind Shoulder */}
          <div className="relative z-10 -mt-2 md:-mt-[238px] flex items-end justify-center">
            {/* Simple Bold Orange Asterisk/Cross Shape Partly Behind Shoulder */}
            <svg
              aria-hidden="true"
              viewBox="0 0 120 120"
              className="w-28 h-28 sm:w-40 sm:h-40 md:w-48 md:h-48 text-[#FF8A00] absolute -left-7 top-10 sm:-left-12 sm:top-12 md:-left-16 md:top-24 z-0 pointer-events-none select-none"
              fill="currentColor"
            >
              <rect x="49" y="6" width="22" height="108" rx="11" />
              <rect x="6" y="49" width="108" height="22" rx="11" />
              <rect
                x="49"
                y="6"
                width="22"
                height="108"
                rx="11"
                transform="rotate(45 60 60)"
              />
              <rect
                x="49"
                y="6"
                width="22"
                height="108"
                rx="11"
                transform="rotate(-45 60 60)"
              />
            </svg>

            {/* Transparent Cut-Out Image (public/hero-cutout.png) */}
            <div className="relative z-10 w-[224px] h-[328px] sm:w-[250px] sm:h-[367px] md:w-[264px] md:h-[388px]">
              <Image
                src="/hero-cutout.png"
                alt="Purusottam Dash portrait"
                fill
                priority
                sizes="(max-width: 640px) 224px, (max-width: 768px) 250px, 264px"
                className="object-contain object-bottom"
              />
            </div>
          </div>

          {/* Desktop Outline-Only Second Line Overlay Where It Crosses Body */}
          <div
            aria-hidden="true"
            className="hidden md:flex flex-col items-center text-center select-none pointer-events-none z-20 w-full absolute top-3 left-0"
          >
            <span className="opacity-0 block font-black uppercase tracking-[-0.03em] leading-[0.88] text-[clamp(4.2rem,8.4vw,7.75rem)] whitespace-nowrap">
              I&apos;M AN
            </span>
            <span className="hero-slide-up-delay md:mt-[104px] hero-outline-text block font-black uppercase tracking-[-0.03em] leading-[0.88] text-[clamp(4.2rem,8.4vw,7.75rem)] whitespace-nowrap">
              AI/ML ENGINEER
            </span>
          </div>
        </div>

        {/* Crisp Baseline Anchor & Subtitle Under Cut-Out */}
        <div className="w-full max-w-md border-t border-[#141414]/15 pt-5 text-center flex flex-col items-center gap-1.5">
          <p className="text-sm sm:text-base font-semibold tracking-tight text-[#141414]">
            {educationData.degree}, ITER, SOA University
          </p>
          <p className="inline-flex items-center gap-2 text-sm text-[#453f3a]">
            <span
              aria-hidden="true"
              className="w-2.5 h-2.5 rounded-full bg-[#FF8A00] shrink-0"
            />
            <span>{aboutData.availability}</span>
          </p>
        </div>

        {/* Rotating SVG Scroll Down Badge */}
        <div className="mt-5 md:mt-6">
          <a
            href="#about"
            aria-label="Scroll down to About section"
            className="group relative w-[88px] h-[88px] inline-flex items-center justify-center rounded-full focus-visible:outline-[#FF8A00]"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              className="w-full h-full scroll-badge-spin text-[#141414]"
            >
              <defs>
                <path
                  id="hero-scroll-circle"
                  d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                />
              </defs>
              <text
                fill="currentColor"
                fontSize="9.6"
                fontWeight="800"
                letterSpacing="2.4"
              >
                <textPath href="#hero-scroll-circle" startOffset="0%">
                  SCROLL DOWN • SCROLL DOWN •
                </textPath>
              </text>
            </svg>

            <span className="absolute w-10 h-10 rounded-full bg-[#FF8A00] text-[#141414] inline-flex items-center justify-center transition-transform duration-150 group-hover:scale-105">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4"
              >
                <rect x="6" y="3" width="12" height="18" rx="6" />
                <line x1="12" y1="7" x2="12" y2="11" />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
