import Reveal from "@/components/Reveal";
import internshipsData from "@/data/knowledge/internships.json";

export default function Experience() {
  return (
    <section
      id="experience"
      className="w-full max-w-5xl mx-auto px-5 sm:px-6 py-12 md:py-16 border-t border-slate-800"
    >
      <Reveal>
        <div className="mb-8 text-left">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-100">
            Experience
          </h2>
          <p className="mt-1.5 text-base text-slate-400">
            Internships and practical machine learning and Python work.
          </p>
        </div>

        {/* Simple Vertical Timeline */}
        <ol className="relative border-l border-slate-800 ml-2 pl-6 sm:pl-8 space-y-8 text-left">
          {internshipsData.internships.map((item) => (
            <li key={`${item.company}-${item.period}`} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[30px] sm:-left-[38px] top-2 w-2.5 h-2.5 rounded-full bg-[#38bdf8] ring-4 ring-[#0b0f14]"
              />
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <h3 className="text-lg font-semibold text-slate-100">
                  {item.role} — <span className="text-slate-300 font-medium">{item.company}</span>
                </h3>
                <p className="text-sm font-medium text-[#38bdf8] shrink-0">
                  {item.period}
                </p>
              </div>
              <p className="mt-1.5 text-base text-slate-300 leading-relaxed max-w-3xl">
                {item.summary}
              </p>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
