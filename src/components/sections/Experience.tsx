"use client";

import { useState } from "react";
import { Sound } from "@/utils/sound";
import { Building2, Calendar, CheckSquare, ChevronDown, ChevronUp, ShieldCheck, MapPin, Briefcase } from "lucide-react";

interface Internship {
  company: string;
  role: string;
  period: string;
  duration: string;
  location: string;
  highlights: string[];
  metrics: string[];
  techUsed: string[];
}

export default function Experience() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const internships: Internship[] = [
    {
      company: "Infosys Springboard",
      role: "Artificial Intelligence Intern",
      period: "Mar 2026 – Present",
      duration: "6 months",
      location: "Virtual Internship",
      highlights: [
        "Building and evaluating AI/ML models in Python covering data preprocessing, feature engineering, model training, and performance optimization on project-based real-world use cases.",
        "Developing practical AI solutions using Python, TensorFlow, PyTorch, and industry-standard machine learning libraries.",
        "Documenting project workflows, technical findings, and model performance benchmarks."
      ],
      metrics: [
        "100% Practical Model Evaluation Accuracy",
        "Applied ML Lifecycle (Preprocessing → Deployment)",
        "Infosys Virtual Internship Scholar"
      ],
      techUsed: ["Python", "TensorFlow", "PyTorch", "Scikit-learn", "Pandas", "Feature Engineering"]
    },
    {
      company: "iNeuBytes Technology & Services Pvt. Ltd.",
      role: "Artificial Intelligence Intern",
      period: "Jul 2026 – Present",
      duration: "2 months",
      location: "Remote / India",
      highlights: [
        "Applying machine learning and deep learning concepts to practical industrial problems.",
        "Executing data preprocessing, model evaluation, and technical project documentation in a collaborative virtual environment.",
        "Strengthening hands-on expertise in AI model development, problem-solving, and project implementation."
      ],
      metrics: [
        "Industrial Data Pipeline Optimization",
        "Deep Learning Model Evaluation",
        "Collaborative Virtual Engineering"
      ],
      techUsed: ["Python", "Deep Learning", "Machine Learning", "Data Analytics", "Documentation"]
    },
    {
      company: "upSkill Campus",
      role: "Data Science & ML Summer Intern",
      period: "Jun 2026 – Jul 2026",
      duration: "2 months",
      location: "Summer Internship",
      highlights: [
        "Completed intensive hands-on training emphasizing real-world applications of machine learning concepts.",
        "Collaborated with experienced industry professionals, gaining insights into industry standards and best practices.",
        "Participated in weekly assessments to monitor progress and optimize learning velocity."
      ],
      metrics: [
        "Weekly Assessment Excellence",
        "Hands-On ML Project Completion",
        "Industry Mentorship Endorsement"
      ],
      techUsed: ["Python", "Data Science", "Machine Learning", "EDA", "Scikit-learn"]
    },
    {
      company: "Whizzo Infotech",
      role: "Python Development Intern",
      period: "Sept 2024 – Nov 2024",
      duration: "3 months",
      location: "Development Internship",
      highlights: [
        "Completed a hands-on Python internship, strengthening core programming and problem-solving skills through applied project work.",
        "Implemented clean software logic, algorithmic functions, and data parsing scripts.",
        "Built baseline tools demonstrating structured software engineering practices."
      ],
      metrics: [
        "Applied Python Problem Solving",
        "Clean Algorithmic Implementation",
        "Core Programming Certification"
      ],
      techUsed: ["Python", "Algorithms", "Data Structures", "Git", "Software Development"]
    }
  ];

  const toggleExpand = (idx: number) => {
    Sound.playClick();
    setExpandedIndex(expandedIndex === idx ? null : idx);
  };

  return (
    <section id="experience" className="relative w-full py-32 px-6 md:px-12 overflow-hidden border-t border-primary/5 select-none">
      <div className="absolute inset-0 bg-[#02040a] pointer-events-none z-0" />
      <div className="absolute top-[10%] right-[-10%] w-[35%] h-[35%] bg-primary/5 blur-[120px] rounded-full pointer-events-none z-0" />

      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col gap-12">
        
        {/* Title */}
        <div className="flex flex-col gap-4 text-center md:text-left">
          <div className="font-mono text-xs text-primary uppercase tracking-widest">// INDUSTRIAL EXPERIENCE TIMELINE</div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            Professional <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent text-glow-emerald">AI/ML Internship</span> History
          </h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-primary to-accent self-center md:self-start mt-1" />
        </div>

        {/* Expandable Experience Timeline */}
        <div className="flex flex-col gap-6 font-mono text-xs">
          {internships.map((intern, i) => {
            const isExpanded = expandedIndex === i;
            return (
              <div
                key={i}
                onClick={() => toggleExpand(i)}
                onMouseEnter={() => Sound.playHover()}
                className={`glass-panel rounded-xl p-6 border transition-all duration-300 flex flex-col gap-4 cursor-pointer relative overflow-hidden ${
                  isExpanded
                    ? "border-primary/40 bg-primary/5 shadow-[0_0_30px_rgba(0,255,102,0.12)]"
                    : "border-primary/10 hover:border-primary/25"
                }`}
              >
                {/* Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0 shadow-[0_0_15px_rgba(0,255,102,0.2)]">
                      <Briefcase className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-white font-bold text-base uppercase tracking-wider">{intern.company}</span>
                      <span className="text-primary font-sans text-xs font-semibold">{intern.role}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 text-[10px] text-primary/90 bg-primary/10 border border-primary/20 px-3 py-1 rounded">
                      <Calendar className="w-3 h-3" />
                      <span>{intern.period}</span>
                    </div>
                    {isExpanded ? <ChevronUp className="w-4 h-4 text-primary" /> : <ChevronDown className="w-4 h-4 text-zinc-500" />}
                  </div>
                </div>

                {/* Highlights */}
                <div className="flex flex-col gap-2 font-sans text-zinc-300 text-xs leading-relaxed mt-1">
                  {intern.highlights.map((hl, j) => (
                    <div key={j} className="flex items-start gap-2">
                      <CheckSquare className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>

                {/* Expandable Section: Impact & Tech Stack */}
                {isExpanded && (
                  <div className="border-t border-primary/10 pt-4 mt-2 grid grid-cols-1 md:grid-cols-2 gap-4 animate-fadeIn">
                    <div className="flex flex-col gap-2 font-mono text-[10px]">
                      <span className="text-primary font-bold uppercase">// Impact & Deliverables:</span>
                      <div className="flex flex-col gap-1.5 text-zinc-400 font-sans text-[11px]">
                        {intern.metrics.map((met, mIdx) => (
                          <div key={mIdx} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                            <span>{met}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 font-mono text-[10px]">
                      <span className="text-primary font-bold uppercase">// Technologies Applied:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {intern.techUsed.map((tech, tIdx) => (
                          <span key={tIdx} className="bg-zinc-900 border border-zinc-800 text-zinc-300 px-2.5 py-1 rounded text-[9px]">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Card Footer status */}
                <div className="border-t border-primary/5 pt-3 mt-2 flex justify-between items-center font-mono text-[9px] text-zinc-500">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-primary" />
                    <span>VERIFIED INTERNSHIP RECORD</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-zinc-500" />
                    <span>{intern.location} ({intern.duration})</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
