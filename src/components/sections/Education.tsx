import educationData from "@/data/knowledge/education.json";

export default function Education() {
  return (
    <section
      id="education"
      className="w-full max-w-5xl mx-auto px-6 py-16 md:py-20 border-t border-slate-800"
    >
      <div className="mb-8 text-left">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-100">
          Education
        </h2>
      </div>

      <div className="rounded-xl border border-slate-800 bg-[#111720] p-6 sm:p-8 text-left flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h3 className="text-lg sm:text-xl font-semibold text-slate-100">
            {educationData.degree}
          </h3>
          <p className="mt-1 text-base text-slate-300">
            {educationData.institution}
          </p>
          <p className="mt-0.5 text-sm text-slate-400">
            {educationData.location}
          </p>
        </div>
        <p className="text-base font-medium text-[#38bdf8] shrink-0">
          {educationData.timeline}
        </p>
      </div>
    </section>
  );
}
