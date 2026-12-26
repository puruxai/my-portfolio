import Reveal from "@/components/Reveal";
import internshipsData from "@/data/knowledge/internships.json";

export default function Experience() {
  return (
    <section
      id="experience"
      className="w-full bg-[#141414] text-[#EFE9E4] py-20 sm:py-24 px-5 sm:px-8"
    >
      <Reveal className="max-w-7xl mx-auto">
        <div className="mb-12 text-left max-w-2xl">
          <p className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#b8b2ac]">
            Internships
          </p>
          <h2 className="mt-2 font-black uppercase tracking-[-0.03em] leading-[0.9] text-[clamp(2.4rem,5.5vw,4.25rem)] text-[#EFE9E4]">
            Experience
          </h2>
          <p className="mt-4 text-[17px] sm:text-[18px] text-[#b8b2ac] leading-[1.6]">
            Practical AI, machine learning, and Python engineering roles.
          </p>
        </div>

        {/* Vertical Timeline: mono dates on the left, thin line with orange dots */}
        <ol className="relative border-l border-white/20 md:border-l-0 ml-2 md:ml-0 pl-6 md:pl-0 space-y-10 text-left">
          {internshipsData.internships.map((item) => (
            <li
              key={`${item.company}-${item.period}`}
              className="relative grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 items-start"
            >
              {/* Mobile Orange Dot */}
              <span
                aria-hidden="true"
                className="md:hidden absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-[#FF8A00] ring-4 ring-[#141414]"
              />

              {/* Left Column: Mono Dates */}
              <div className="md:col-span-3 md:text-right md:pr-6 pt-0.5">
                <p className="font-mono text-sm font-medium text-[#b8b2ac]">
                  {item.period}
                </p>
              </div>

              {/* Right Column with Desktop Vertical Line & Orange Dot */}
              <div className="md:col-span-9 relative md:border-l md:border-white/20 md:pl-8 pb-2">
                <span
                  aria-hidden="true"
                  className="hidden md:block absolute -left-[6.5px] top-2 w-3 h-3 rounded-full bg-[#FF8A00] ring-4 ring-[#141414]"
                />
                <h3 className="text-xl sm:text-2xl font-bold text-[#EFE9E4]">
                  {item.role}{" "}
                  <span className="font-medium text-[#b8b2ac]">
                    — {item.company}
                  </span>
                </h3>
                <p className="mt-2.5 text-[17px] text-[#b8b2ac] leading-[1.65] max-w-3xl">
                  {item.summary}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
