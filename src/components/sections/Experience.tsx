"use client";

import { useState } from "react";
import { Sound } from "@/utils/sound";
import { Building2, Calendar, CheckSquare, ChevronDown, ChevronUp, ShieldCheck } from "lucide-react";

interface Internship {
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
  metrics: string[];
  techUsed: string[];
}

export default function Experience() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const internships: Internship[] = [
    {
      company: "Edunet Foundation",
      role: "AI/ML Project Scholar",
      period: "June 2024 - August 2024",
      location: "Remote / India",
      highlights: [
        "Constructed deep learning classification networks analyzing environmental risk metrics.",
        "Employed convolutional neural networks (CNNs) to segment visual threat zones.",
        "Created real-time inference interfaces using Streamlit and FastAPI microservices."
      ],
      metrics: ["94.2% Classification Accuracy", "Low Latency Inference (<50ms)", "100% On-Time Project Delivery"],
      techUsed: ["PyTorch", "OpenCV", "FastAPI", "Streamlit", "Python"]
    },
    {
      company: "Infosys Springboard",
      role: "AI/ML Technical Intern",
      period: "January 2024 - April 2024",
      location: "Virtual Internship",
      highlights: [
        "Completed end-to-end machine learning pipelines, evaluating model drift metrics on streaming data.",
        "Optimized feature transformations and scaling on complex telemetry log arrays.",
        "Trained models predicting user-engagement patterns using Scikit-learn algorithms."
      ],
      metrics: ["95.5% Data Scaling Efficiency", "Zero Model Drift Drift Alert", "Top 5% Cohort Ranking"],
      techUsed: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib"]
    },
    {
      company: "Unified Mentor",
      role: "Machine Learning Intern",
      period: "August 2023 - October 2023",
      location: "Remote / India",
      highlights: [
        "Assembled exploratory data structures for predictive mining process control dashboards.",
        "Assisted in refining prediction parameters, reducing regression error rates (MAE 0.082).",
        "Collaborated on designing YOLO image annotation pipelines for traffic camera datasets."
      ],
      metrics: ["Reduced MAE Error by 14%", "Annotated 2,000+ Image Frames", "Published Model Benchmark"],
      techUsed: ["Python", "YOLOv8", "OpenCV", "Scikit-learn", "Pandas"]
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
          <div className="font-mono text-xs text-primary uppercase tracking-widest">// PROFESSIONAL TIMELINE</div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            Internship <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent text-glow-emerald">Experience</span> Logs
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
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                      <Building2 className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-white font-bold text-sm uppercase tracking-wider">{intern.company}</span>
                      <span className="text-zinc-400 font-sans text-xs">{intern.role}</span>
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

                {/* Always-visible Highlights */}
                <div className="flex flex-col gap-2 font-sans text-zinc-300 text-xs leading-relaxed mt-1">
                  {intern.highlights.map((hl, j) => (
                    <div key={j} className="flex items-start gap-2">
                      <CheckSquare className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>

                {/* Expandable Section: Metrics & Tech Stack */}
                {isExpanded && (
                  <div className="border-t border-primary/10 pt-4 mt-2 grid grid-cols-1 md:grid-cols-2 gap-4 animate-fadeIn">
                    <div className="flex flex-col gap-2 font-mono text-[10px]">
                      <span className="text-primary font-bold uppercase">// Impact Metrics:</span>
                      <div className="flex flex-col gap-1 text-zinc-400 font-sans text-[11px]">
                        {intern.metrics.map((met, mIdx) => (
                          <div key={mIdx} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                            <span>{met}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 font-mono text-[10px]">
                      <span className="text-primary font-bold uppercase">// Tech Stack Applied:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {intern.techUsed.map((tech, tIdx) => (
                          <span key={tIdx} className="bg-zinc-900 border border-zinc-800 text-zinc-300 px-2 py-0.5 rounded text-[9px]">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Card Footer status */}
                <div className="border-t border-primary/5 pt-3 mt-2 flex justify-between items-center font-mono text-[9px] text-zinc-500">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-primary" />
                    <span>VERIFIED INTERNSHIP RECORD</span>
                  </span>
                  <span>{intern.location}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
