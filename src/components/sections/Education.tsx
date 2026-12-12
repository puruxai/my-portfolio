import Reveal from "@/components/Reveal";
import educationData from "@/data/knowledge/education.json";

export default function Education() {
  return (
    <section
      id="education"
      className="w-full max-w-5xl mx-auto px-5 sm:px-6 py-12 md:py-16 border-t border-slate-800"
    >
      <Reveal>
        <div className="mb-6 text-left">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-100">
            Education
          </h2>
        </div>

        <div className="rounded-xl border border-slate-800 bg-[#111720] p-5 text-left flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 hover:border-slate-700 transition-colors">
          <div>
            <h3 className="text-lg font-semibold text-slate-100">
              {educationData.degree}
            </h3>
            <p className="mt-0.5 text-base text-slate-300">
              {educationData.institution} — {educationData.location}
            </p>
          </div>
          <p className="text-sm font-medium text-[#38bdf8] shrink-0">
            {educationData.timeline}
          </p>
        </div>
      </Reveal>
    </section>
  );
}
