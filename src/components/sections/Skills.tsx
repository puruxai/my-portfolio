import skillsData from "@/data/knowledge/skills.json";

export default function Skills() {
  return (
    <section
      id="skills"
      className="w-full max-w-5xl mx-auto px-6 py-16 md:py-20 border-t border-slate-800"
    >
      <div className="mb-10 text-left">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-100">
          Skills
        </h2>
        <p className="mt-2 text-base text-slate-400">
          Tools, frameworks, and languages I use across projects.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skillsData.groups.map((group) => (
          <div
            key={group.category}
            className="rounded-xl border border-slate-800 bg-[#111720] p-6 text-left"
          >
            <h3 className="text-base font-semibold text-slate-100 mb-3">
              {group.category}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="px-3 py-1 rounded-md bg-[#0b0f14] border border-slate-800 text-sm text-slate-300"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
