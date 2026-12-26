"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown, ChevronUp, ExternalLink } from "lucide-react";
import { GitHub } from "@/components/icons";
import Reveal from "@/components/Reveal";
import projectsData from "@/data/knowledge/projects.json";

const CATEGORY_MAP: Record<string, string> = {
  swipex: "Full-stack",
  "aqi-prediction": "Deep Learning",
  "freshlens-ai": "Computer Vision",
  "nmt-seq2seq": "NLP",
  fitsync: "Full-stack",
};

export default function Projects() {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleReadMore = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="projects"
      className="w-full bg-[#EFE9E4] text-[#141414] py-20 sm:py-24 px-5 sm:px-8"
    >
      <Reveal className="max-w-7xl mx-auto">
        <div className="mb-12 text-left max-w-2xl">
          <p className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#453f3a]">
            Selected Work
          </p>
          <h2 className="mt-2 font-black uppercase tracking-[-0.03em] leading-[0.9] text-[clamp(2.4rem,5.5vw,4.25rem)] text-[#141414]">
            Featured Projects
          </h2>
          <p className="mt-4 text-[17px] sm:text-[18px] text-[#453f3a] leading-[1.6]">
            Machine learning, deep learning, NLP, computer vision, and full-stack applications built end to end.
          </p>
        </div>

        <div className="flex flex-col gap-8">
          {projectsData.projects.map((project, idx) => {
            const isSvg = project.image.endsWith(".svg");
            const isExpanded = Boolean(expandedIds[project.id]);
            const useCover =
              project.id === "swipex" || project.id === "freshlens-ai";
            const reverseDesktop = idx % 2 === 1;
            const category = CATEGORY_MAP[project.id] || "AI / ML";

            return (
              <article
                key={project.id}
                className="rounded-3xl bg-white border border-[#141414]/10 p-5 sm:p-8 shadow-[0_6px_28px_rgba(20,20,20,0.05)] hover:-translate-y-1 transition-transform duration-200"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
                  {/* Image inside soft rounded frame (on top on mobile, alternates left/right on desktop) */}
                  <div
                    className={`lg:col-span-6 ${
                      reverseDesktop ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-[#141414]/10 bg-[#EFE9E4]">
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        fill
                        unoptimized={isSvg}
                        sizes="(max-width: 1024px) 100vw, 560px"
                        className={
                          useCover
                            ? "object-cover object-top"
                            : "object-contain p-3"
                        }
                      />
                    </div>
                  </div>

                  {/* Right Details */}
                  <div
                    className={`lg:col-span-6 flex flex-col gap-4 text-left ${
                      reverseDesktop ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#FF8A00]/20 border border-[#FF8A00]/45 text-xs font-bold uppercase tracking-wider text-[#141414]">
                        {category}
                      </span>

                      {"contextLabel" in project && project.contextLabel && (
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#141414] text-xs font-semibold text-[#EFE9E4]">
                          {project.contextLabel}
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141414]">
                        {project.name}
                      </h3>
                      <p className="mt-1.5 text-[17px] font-medium text-[#453f3a]">
                        {project.tagline}
                      </p>
                    </div>

                    <ul className="space-y-1.5 text-[17px] text-[#141414]/90 list-disc pl-5 leading-[1.6]">
                      {project.bullets.map((bullet, bIdx) => (
                        <li key={bIdx}>{bullet}</li>
                      ))}
                    </ul>

                    {project.result && (
                      <p className="text-base text-[#141414] bg-[#EFE9E4] rounded-xl px-4 py-3 border border-[#141414]/10 leading-relaxed">
                        <span className="font-bold">Result: </span>
                        {project.result}
                      </p>
                    )}

                    {isExpanded && (
                      <div className="pt-3 border-t border-[#141414]/12 space-y-2.5 text-base text-[#453f3a] leading-relaxed">
                        <p>
                          <span className="font-bold text-[#141414]">Problem: </span>
                          {project.problem}
                        </p>
                        <p>
                          <span className="font-bold text-[#141414]">
                            Challenge &amp; what I learned:{" "}
                          </span>
                          {project.challengeAndLearning}
                        </p>
                      </div>
                    )}

                    {/* Tech Tags */}
                    <ul
                      aria-label={`${project.name} technologies`}
                      className="flex flex-wrap gap-1.5 pt-1"
                    >
                      {project.techStack.map((tech) => (
                        <li
                          key={tech}
                          className="font-mono px-2.5 py-1 rounded-full bg-[#EFE9E4] border border-[#141414]/15 text-xs font-medium text-[#141414]"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    {/* Black & Orange Action Buttons + Read More */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#141414]/10">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[44px] px-5 inline-flex items-center gap-2 rounded-full bg-[#141414] text-[#EFE9E4] text-sm font-bold hover:bg-[#2b2b2b] transition-colors"
                        >
                          <GitHub className="w-4 h-4" />
                          <span>Code</span>
                        </a>

                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="min-h-[44px] px-5 inline-flex items-center gap-1.5 rounded-full bg-[#FF8A00] text-[#141414] text-sm font-bold hover:bg-[#ffa033] transition-colors"
                          >
                            <span>Demo</span>
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleReadMore(project.id)}
                        aria-expanded={isExpanded}
                        className="min-h-[44px] px-3 inline-flex items-center gap-1.5 rounded-full text-sm font-semibold text-[#141414] hover:bg-[#EFE9E4] transition-colors cursor-pointer"
                      >
                        <span>{isExpanded ? "Show less" : "Read more"}</span>
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
