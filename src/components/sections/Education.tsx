import Reveal from "@/components/Reveal";
import educationData from "@/data/knowledge/education.json";

export default function Education() {
  return (
    <section
      id="education"
      className="w-full bg-[#141414] text-[#EFE9E4] py-16 sm:py-20 px-5 sm:px-8"
    >
      <Reveal className="max-w-7xl mx-auto">
        <div className="mb-8 text-left">
          <p className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#b8b2ac]">
            Academic Background
          </p>
          <h2 className="mt-2 font-black uppercase tracking-[-0.03em] leading-[0.9] text-[clamp(2rem,4.5vw,3.25rem)] text-[#EFE9E4]">
            Education
          </h2>
        </div>

        <div className="rounded-3xl border border-white/15 bg-[#1e1e1e] p-6 sm:p-8 text-left flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 hover:-translate-y-1 transition-transform duration-200">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-[#EFE9E4]">
              {educationData.degree}
            </h3>
            <p className="mt-1.5 text-[17px] text-[#b8b2ac]">
              {educationData.institution} — {educationData.location}
            </p>
          </div>
          <p className="font-mono text-sm font-bold px-4 py-2 rounded-full bg-[#FF8A00] text-[#141414] shrink-0 self-start sm:self-center">
            {educationData.timeline}
          </p>
        </div>
      </Reveal>
    </section>
  );
}
