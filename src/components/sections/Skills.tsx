import Reveal from "@/components/Reveal";
import skillsData from "@/data/knowledge/skills.json";

export default function Skills() {
  return (
    <section
      id="skills"
      className="w-full bg-[#EFE9E4] text-[#141414] py-20 sm:py-24 px-5 sm:px-8"
    >
      <Reveal className="max-w-7xl mx-auto">
        <div className="mb-12 text-left max-w-2xl">
          <p className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#453f3a]">
            Capabilities
          </p>
          <h2 className="mt-2 font-black uppercase tracking-[-0.03em] leading-[0.9] text-[clamp(2.4rem,5.5vw,4.25rem)] text-[#141414]">
            Skills
          </h2>
          <p className="mt-4 text-[17px] sm:text-[18px] text-[#453f3a] leading-[1.6]">
            Tools, frameworks, and languages I work with across AI and full-stack projects.
          </p>
        </div>

        {/* Big grouped rows with rounded black-outline tags filling orange on hover */}
        <div className="divide-y divide-[#141414]/15 border-y border-[#141414]/15 text-left">
          {skillsData.groups.map((group) => (
            <div
              key={group.category}
              className="py-7 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start md:items-center"
            >
              <h3 className="md:col-span-4 text-lg sm:text-xl font-extrabold uppercase tracking-tight text-[#141414]">
                {group.category}
              </h3>
              <ul className="md:col-span-8 flex flex-wrap gap-2.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="px-4 py-2 rounded-full border-[1.5px] border-[#141414] text-sm sm:text-base font-semibold text-[#141414] hover:bg-[#FF8A00] hover:border-[#FF8A00] transition-colors duration-150 select-none"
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
