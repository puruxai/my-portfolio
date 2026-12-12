"use client";

import { useState } from "react";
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
      className="w-full max-w-5xl mx-auto px-6 py-16 md:py-20 border-t border-slate-800"
    >
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-left">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-100">
            Certifications
          </h2>
          <p className="mt-2 text-base text-slate-400">
            Selected courses and job simulations from my resume.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAll((prev) => !prev)}
          className="self-start sm:self-auto px-4 py-2 rounded-md border border-slate-700 bg-[#111720] text-sm font-medium text-slate-100 hover:border-slate-500 transition-colors cursor-pointer"
        >
          {showAll ? "Show fewer" : `Show all (${totalCount})`}
        </button>
      </div>

      <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {visibleCertifications.map((cert) => (
          <li
            key={`${cert.title}-${cert.issuer}`}
            className="rounded-xl border border-slate-800 bg-[#111720] p-5 text-left"
          >
            <p className="text-base font-medium text-slate-100">{cert.title}</p>
            <p className="mt-1 text-sm text-slate-400">{cert.issuer}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
