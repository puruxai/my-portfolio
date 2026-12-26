"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";
import certificationsData from "@/data/knowledge/certifications.json";

export default function Certifications() {
  const [showAll, setShowAll] = useState(false);

  const visibleCertifications = showAll
    ? [
        ...certificationsData.resumeCertifications,
        ...certificationsData.additionalCertifications,
      ]
    : certificationsData.resumeCertifications;

  const totalCount =
    certificationsData.resumeCertifications.length +
    certificationsData.additionalCertifications.length;

  return (
    <section
      id="certifications"
      className="w-full bg-[#EFE9E4] text-[#141414] py-16 sm:py-20 px-5 sm:px-8"
    >
      <Reveal className="max-w-7xl mx-auto">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-left">
          <div>
            <p className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#453f3a]">
              Credentials
            </p>
            <h2 className="mt-2 font-black uppercase tracking-[-0.03em] leading-[0.9] text-[clamp(2rem,4.5vw,3.25rem)] text-[#141414]">
              Certifications
            </h2>
            <p className="mt-3 text-[17px] text-[#453f3a]">
              Selected courses and job simulations from my resume.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            aria-expanded={showAll}
            className="self-start sm:self-auto min-h-[44px] px-5 py-2.5 rounded-full bg-[#141414] text-[#EFE9E4] text-sm font-bold hover:bg-[#FF8A00] hover:text-[#141414] transition-colors cursor-pointer"
          >
            {showAll ? "Show fewer" : `Show all (${totalCount})`}
          </button>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleCertifications.map((cert) => (
            <li
              key={`${cert.title}-${cert.issuer}`}
              className="rounded-2xl border border-[#141414]/12 bg-white p-5 text-left hover:-translate-y-1 transition-transform duration-200 flex flex-col justify-between gap-2"
            >
              <p className="text-base sm:text-[17px] font-bold text-[#141414] leading-snug">
                {cert.title}
              </p>
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#453f3a]">
                {cert.issuer}
              </p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
