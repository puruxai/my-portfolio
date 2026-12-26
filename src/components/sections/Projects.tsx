"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown, ChevronUp, ExternalLink } from "lucide-react";
import { GitHub } from "@/components/icons";
import Reveal from "@/components/Reveal";
import projectsData from "@/data/knowledge/projects.json";

export default function Projects() {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleReadMore = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="projects"
      className="w-full max-w-5xl mx-auto px-5 sm:px-6 py-12 md:py-16 border-t border-slate-800"
    >
      <Reveal>
        <div className="mb-8 text-left">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-100">
            Projects
          </h2>
          <p className="mt-1.5 text-base text-slate-400">
            Selected machine learning, computer vision, and full-stack applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projectsData.projects.map((project) => {
            const isSvg = project.image.endsWith(".svg");
            const isExpanded = Boolean(expandedIds[project.id]);
            const useCover =
              project.id === "swipex" || project.id === "freshlens-ai";

            return (
              <article
                key={project.id}
                className="rounded-xl border border-slate-800 bg-[#111720] overflow-hidden flex flex-col hover:border-slate-700 hover:-translate-y-0.5 transition-all duration-200"
              >
                {/* Full-width top image */}
                <div className="relative w-full aspect-[16/10] bg-[#0b0f14] border-b border-slate-800">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    unoptimized={isSvg}
                    sizes="(max-width: 768px) 100vw, 480px"
                    className={
                      useCover
                        ? "object-cover object-top"
                        : "object-contain p-2"
                    }
                  />
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4 text-left">
                  <div className="flex flex-col gap-3.5">
                    <div>
                      {"contextLabel" in project && project.contextLabel && (
                        <p className="text-sm font-medium text-slate-400 mb-1">
                          {project.contextLabel}
                        </p>
                      )}
                      <h3 className="text-xl font-semibold text-slate-100">
                        {project.name}
                      </h3>
                      <p className="mt-1 text-base text-[#38bdf8]">
                        {project.tagline}
                      </p>
                    </div>

                    {/* 3 Short First-Person Bullets */}
                    <ul className="space-y-1.5 text-base text-slate-300 list-disc pl-5 leading-relaxed">
                      {project.bullets.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>

                    {/* Result */}
                    {project.result && (
                      <p className="text-base text-slate-200 leading-relaxed">
                        <span className="font-semibold text-slate-100">Result: </span>
                        {project.result}
                      </p>
                    )}

                    {/* Expandable Problem & Challenge Details */}
                    {isExpanded && (
                      <div className="pt-2 border-t border-slate-800 space-y-2 text-base text-slate-300 leading-relaxed">
                        <p>
                          <span className="font-semibold text-slate-100">Problem: </span>
                          {project.problem}
                        </p>
                        <p>
                          <span className="font-semibold text-slate-100">Challenge &amp; what I learned: </span>
                          {project.challengeAndLearning}
                        </p>
                      </div>
                    )}

                    {/* Tech Stack */}
                    <ul
                      aria-label={`${project.name} technologies`}
                      className="flex flex-wrap gap-1.5 pt-1"
                    >
                      {project.techStack.map((tech) => (
                        <li
                          key={tech}
                          className="px-2.5 py-1 rounded-md bg-[#0b0f14] border border-slate-800 text-sm text-slate-300"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-800">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] px-3.5 inline-flex items-center gap-2 rounded-md border border-slate-700 bg-[#0b0f14] text-sm font-medium text-slate-100 hover:border-slate-500 transition-colors"
                      >
                        <GitHub className="w-4 h-4" />
                        <span>Code</span>
                      </a>

                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[44px] px-3.5 inline-flex items-center gap-1.5 rounded-md bg-[#38bdf8] text-[#081018] text-sm font-semibold hover:bg-[#7dd3fc] transition-colors"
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
                      className="min-h-[44px] px-3 inline-flex items-center gap-1 rounded-md text-sm font-medium text-slate-300 hover:text-[#38bdf8] transition-colors cursor-pointer"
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
              </article>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
