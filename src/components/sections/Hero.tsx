import Image from "next/image";
import { ArrowDownRight, Download } from "lucide-react";
import { GitHub, LinkedIn } from "@/components/icons";
import aboutData from "@/data/knowledge/about.json";
import contactData from "@/data/knowledge/contact.json";

export default function Hero() {
  return (
    <section className="w-full max-w-5xl mx-auto px-6 pt-12 pb-16 md:pt-16 md:pb-20">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
        {/* Text Content */}
        <div className="md:col-span-8 flex flex-col gap-4 text-left">
          <p className="text-sm font-medium text-[#38bdf8]">
            {aboutData.availability}
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-100 leading-tight">
            {aboutData.name}
          </h1>

          <p className="text-lg sm:text-xl font-medium text-slate-300">
            {aboutData.headline}
          </p>

          <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
            {aboutData.bio}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#38bdf8] text-[#081018] text-sm font-semibold hover:bg-[#7dd3fc] transition-colors"
            >
              <span>View Projects</span>
              <ArrowDownRight className="w-4 h-4" />
            </a>

            <a
              href={contactData.resumeDownloadPath}
              download="Purusottam_Dash_Resume.pdf"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-slate-700 bg-[#111720] text-slate-100 text-sm font-medium hover:border-slate-500 transition-colors"
            >
              <Download className="w-4 h-4 text-[#38bdf8]" />
              <span>Resume</span>
            </a>

            <a
              href={contactData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-slate-700 bg-[#111720] text-slate-100 text-sm font-medium hover:border-slate-500 transition-colors"
            >
              <GitHub className="w-4 h-4 text-slate-300" />
              <span>GitHub</span>
            </a>

            <a
              href={contactData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-slate-700 bg-[#111720] text-slate-100 text-sm font-medium hover:border-slate-500 transition-colors"
            >
              <LinkedIn className="w-4 h-4 text-slate-300" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Portrait */}
        <div className="md:col-span-4 flex justify-start md:justify-end">
          <div className="relative w-52 h-64 sm:w-60 sm:h-72 rounded-xl overflow-hidden border border-slate-800 bg-[#111720]">
            <Image
              src={aboutData.photo}
              alt="Purusottam Dash"
              fill
              priority
              sizes="(max-width: 768px) 208px, 240px"
              className="object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
