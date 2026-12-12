import internshipsData from "@/data/knowledge/internships.json";

export default function Experience() {
  return (
    <section
      id="experience"
      className="w-full max-w-5xl mx-auto px-6 py-16 md:py-20 border-t border-slate-800"
    >
      <div className="mb-10 text-left">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-100">
          Experience
        </h2>
        <p className="mt-2 text-base text-slate-400">
          Internships and practical machine learning and Python work.
        </p>
      </div>

      <div className="flex flex-col divide-y divide-slate-800 border-y border-slate-800">
        {internshipsData.internships.map((item) => (
          <div
            key={`${item.company}-${item.period}`}
            className="py-6 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 text-left"
          >
            <div className="md:col-span-4">
              <p className="text-base font-medium text-slate-300">{item.period}</p>
              <p className="text-sm text-slate-400 mt-0.5">{item.company}</p>
            </div>
            <div className="md:col-span-8">
              <h3 className="text-lg font-semibold text-slate-100">{item.role}</h3>
              <p className="mt-2 text-base text-slate-300 leading-relaxed">
                {item.summary}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
