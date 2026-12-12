import Reveal from "@/components/Reveal";
import skillsData from "@/data/knowledge/skills.json";

export default function Skills() {
  return (
    <section
      id="skills"
      className="w-full max-w-5xl mx-auto px-5 sm:px-6 py-12 md:py-16 border-t border-slate-800"
    >
      <Reveal>
        <div className="mb-8 text-left">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-100">
            Skills
          </h2>
          <p className="mt-1.5 text-base text-slate-400">
            Tools, frameworks, and languages I use across projects.
          </p>
        </div>

        {/* Compact rows grouped by category */}
        <div className="divide-y divide-slate-800 border-y border-slate-800 text-left">
          {skillsData.groups.map((group) => (
            <div
              key={group.category}
              className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-center"
            >
              <h3 className="sm:col-span-4 text-base font-medium text-slate-200">
                {group.category}
              </h3>
              <ul className="sm:col-span-8 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="px-3 py-1 rounded-md bg-[#111720] border border-slate-800 text-sm text-slate-300"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
