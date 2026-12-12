import Image from "next/image";
import { ArrowDownRight, Download } from "lucide-react";
import { GitHub, LinkedIn } from "@/components/icons";
import aboutData from "@/data/knowledge/about.json";
import contactData from "@/data/knowledge/contact.json";

export default function Hero() {
  return (
    <section className="w-full max-w-5xl mx-auto px-5 sm:px-6 pt-8 pb-12 md:pt-12 md:pb-14">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-center">
        {/* Portrait: centered above name on mobile, right column on desktop */}
        <div className="order-1 md:order-2 md:col-span-4 flex justify-center md:justify-end">
          <div className="relative w-44 h-52 sm:w-52 sm:h-60 md:w-56 md:h-68 rounded-xl overflow-hidden border border-slate-800 bg-[#111720]">
            <Image
              src={aboutData.photo}
              alt="Purusottam Dash"
              fill
              priority
              sizes="(max-width: 768px) 176px, 224px"
              className="object-cover object-top"
            />
          </div>
        </div>

        {/* Text Content */}
        <div className="order-2 md:order-1 md:col-span-8 flex flex-col gap-3.5 text-left">
          <p className="text-sm font-medium text-[#38bdf8]">
            {aboutData.availability}
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-slate-100 leading-[1.1]">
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
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#38bdf8] text-[#081018] text-sm font-semibold hover:bg-[#7dd3fc] hover:-translate-y-0.5 transition-all duration-150"
            >
              <span>View Projects</span>
              <ArrowDownRight className="w-4 h-4" />
            </a>

            <a
              href={contactData.resumeDownloadPath}
              download="Purusottam_Dash_Resume.pdf"
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-slate-700 bg-[#111720] text-slate-100 text-sm font-medium hover:border-slate-500 hover:-translate-y-0.5 transition-all duration-150"
            >
              <Download className="w-4 h-4 text-[#38bdf8]" />
              <span>Resume</span>
            </a>

            <a
              href={contactData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-slate-700 bg-[#111720] text-slate-100 text-sm font-medium hover:border-slate-500 hover:-translate-y-0.5 transition-all duration-150"
            >
              <GitHub className="w-4 h-4 text-slate-300" />
              <span>GitHub</span>
            </a>

            <a
              href={contactData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-slate-700 bg-[#111720] text-slate-100 text-sm font-medium hover:border-slate-500 hover:-translate-y-0.5 transition-all duration-150"
            >
              <LinkedIn className="w-4 h-4 text-slate-300" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
