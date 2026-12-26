import Image from "next/image";
import { Check } from "lucide-react";
import Reveal from "@/components/Reveal";
import aboutData from "@/data/knowledge/about.json";
import projectsData from "@/data/knowledge/projects.json";
import internshipsData from "@/data/knowledge/internships.json";
import certificationsData from "@/data/knowledge/certifications.json";

export default function About() {
  const stats = [
    `${projectsData.projects.length} Projects`,
    `${internshipsData.internships.length} Internships`,
    `${certificationsData.resumeCertifications.length} Certifications`,
  ];

  return (
    <section
      id="about"
      className="w-full bg-[#141414] text-[#EFE9E4] py-20 sm:py-24 px-5 sm:px-8"
    >
      <Reveal className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left: HELLO, I'M PURUSOTTAM, bio, dynamic JSON stat rows */}
        <div className="lg:col-span-7 flex flex-col gap-6 text-left">
          <div>
            <p className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#b8b2ac]">
              HELLO
            </p>
            <h2 className="mt-2 font-black uppercase tracking-[-0.03em] leading-[0.9] text-[clamp(2.15rem,6vw,4.75rem)] text-[#EFE9E4]">
              I&apos;M PURUSOTTAM
            </h2>
          </div>

          <p className="text-[17px] sm:text-[18px] leading-[1.65] text-[#b8b2ac] max-w-2xl">
            {aboutData.bio}
          </p>

          <ul className="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-xl">
            {stats.map((label) => (
              <li
                key={label}
                className="flex items-center gap-3 rounded-2xl border border-white/15 bg-[#1e1e1e] px-4 py-3.5"
              >
                <span className="w-6 h-6 rounded-full border border-[#FF8A00]/70 bg-[#141414] text-[#EFE9E4] inline-flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 stroke-[2.75]" />
                </span>
                <span className="text-sm sm:text-base font-bold text-[#EFE9E4] whitespace-nowrap">
                  {label}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Cut-out photo with faint dark checkerboard & two small orange hand-drawn line accents */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative w-[260px] h-[340px] sm:w-[300px] sm:h-[390px] flex items-end justify-center">
            {/* Faint dark checkerboard square backdrop */}
            <div
              aria-hidden="true"
              className="absolute inset-x-4 top-8 bottom-0 rounded-3xl border border-white/10 opacity-75"
              style={{
                backgroundImage:
                  "repeating-conic-gradient(#1e1e1e 0% 25%, #161616 0% 50%)",
                backgroundSize: "72px 72px",
              }}
            />

            {/* Two small orange hand-drawn SVG line accents behind portrait */}
            <svg
              aria-hidden="true"
              viewBox="0 0 80 80"
              fill="none"
              className="absolute -top-2 right-2 w-16 h-16 text-[#FF8A00] z-0 pointer-events-none"
            >
              <path
                d="M14 54 C 24 30, 38 18, 60 12"
                stroke="currentColor"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <path
                d="M28 66 C 40 48, 52 38, 70 34"
                stroke="currentColor"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            </svg>

            <svg
              aria-hidden="true"
              viewBox="0 0 70 70"
              fill="none"
              className="absolute bottom-8 -left-2 w-14 h-14 text-[#FF8A00] z-0 pointer-events-none"
            >
              <path
                d="M10 18 L 28 32 L 16 52"
                stroke="currentColor"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <div className="relative z-10 w-[236px] h-[346px] sm:w-[264px] sm:h-[388px]">
              <Image
                src="/hero-cutout.png"
                alt="Purusottam Dash portrait"
                fill
                sizes="(max-width: 640px) 236px, 264px"
                className="object-contain object-bottom"
              />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
