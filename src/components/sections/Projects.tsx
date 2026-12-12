import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { GitHub } from "@/components/icons";
import projectsData from "@/data/knowledge/projects.json";

export default function Projects() {
  return (
    <section
      id="projects"
      className="w-full max-w-5xl mx-auto px-6 py-16 md:py-20 border-t border-slate-800"
    >
      <div className="mb-10 text-left">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-100">
          Projects
        </h2>
        <p className="mt-2 text-base text-slate-400">
          Selected machine learning, computer vision, and full-stack applications.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-10">
        {projectsData.projects.map((project) => {
          const isSvg = project.image.endsWith(".svg");

          return (
            <article
              key={project.id}
              className="rounded-xl border border-slate-800 bg-[#111720] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Screenshot / Visual Thumbnail */}
              <div className="lg:col-span-5 bg-[#0d131b] border-b lg:border-b-0 lg:border-r border-slate-800 p-4 sm:p-5 flex items-center justify-center">
                <div className="relative w-full aspect-[16/10] rounded-lg overflow-hidden border border-slate-800 bg-[#0b0f14]">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    unoptimized={isSvg}
                    sizes="(max-width: 1024px) 92vw, 380px"
                    className="object-contain"
                  />
                </div>
              </div>

              {/* Project Details */}
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5 text-left">
                <div className="flex flex-col gap-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-semibold text-slate-100">
                      {project.name}
                    </h3>
                    <p className="mt-1 text-base text-[#38bdf8]">
                      {project.tagline}
                    </p>
                  </div>

                  <div className="space-y-2.5 text-base text-slate-300 leading-relaxed">
                    <p>
                      <span className="font-semibold text-slate-100">Problem: </span>
                      {project.problem}
                    </p>
                    <p>
                      <span className="font-semibold text-slate-100">What I built: </span>
                      {project.built}
                    </p>
                    {project.challengeAndLearning && (
                      <p>
                        <span className="font-semibold text-slate-100">Challenge &amp; learning: </span>
                        {project.challengeAndLearning}
                      </p>
                    )}
                    {project.result && (
                      <p>
                        <span className="font-semibold text-slate-100">Result: </span>
                        {project.result}
                      </p>
                    )}
                  </div>

                  {/* Tech Stack */}
                  <ul
                    aria-label={`${project.name} technologies`}
                    className="flex flex-wrap gap-2 pt-1"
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

                {/* Links */}
                <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-slate-800">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-slate-100 hover:text-[#38bdf8] transition-colors"
                  >
                    <GitHub className="w-4 h-4" />
                    <span>View Code</span>
                  </a>

                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#38bdf8] hover:text-[#7dd3fc] transition-colors"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
