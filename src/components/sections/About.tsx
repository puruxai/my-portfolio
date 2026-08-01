"use client";

import { useState } from "react";
import { Sound } from "@/utils/sound";
import { Brain, Cpu, Database, Eye, Globe, Sparkles, ChevronDown, ChevronUp, Terminal, Layers } from "lucide-react";

export default function About() {
  const [expandedMilestone, setExpandedMilestone] = useState<number | null>(0);

  const highlights = [
    { name: "Python", icon: Cpu, desc: "Primary engineering language for neural network architecture, data parsing, and model training." },
    { name: "Machine Learning", icon: Database, desc: "Supervised and unsupervised models, ensemble methods, and automated feature selection." },
    { name: "Deep Learning", icon: Brain, desc: "Convolutional, recurrent, and transformer architectures with customized loss functions." },
    { name: "TensorFlow / PyTorch", icon: Sparkles, desc: "Frameworks for building, fine-tuning, and accelerating neural weights." },
    { name: "OpenCV / YOLO", icon: Eye, desc: "Computer vision, real-time object detection, and boundary instance segmentation." },
    { name: "NLP / Generative AI", icon: Globe, desc: "Sentence embeddings, semantic vector search, LLMs, and RAG architectures." },
  ];

  const timelineData = [
    {
      year: "2025 - Present",
      title: "Generative AI & Edge Vision Research",
      institution: "Neural System Engineering",
      desc: "Architecting real-time YOLOv8 segmentation pipelines and semantic vector search engines for industrial deployment.",
      details: [
        "Constructed pixel-level fire boundary masks with YOLOv8-Seg running at 60 FPS on edge accelerators.",
        "Integrated sentence-transformers embeddings with FastAPI to evaluate ATS concept alignment.",
        "Engineered synthetic data generators for training low-sample vision models."
      ]
    },
    {
      year: "2024",
      title: "Industrial Predictive Modeling & Internships",
      institution: "Infosys Springboard & Edunet Foundation",
      desc: "Developed predictive ML algorithms and deep neural classifiers for environmental & process datasets.",
      details: [
        "Built silica concentrate impurity predictors using temporal convolution feature engineering.",
        "Optimized feature scaling and hyperparameter sweeps across tabular datasets.",
        "Deployed Streamlit and FastAPI dashboards for real-time inference visualizers."
      ]
    },
    {
      year: "2023",
      title: "Core Data Science & Computer Vision Foundations",
      institution: "Academic Research & Unified Mentor",
      desc: "Mastered algorithmic data structures, statistical modeling, and OpenCV image processing arrays.",
      details: [
        "Trained classical classification models with Scikit-learn, Pandas, and NumPy.",
        "Designed real-time vehicle density tracking algorithms using contour detection.",
        "Authored exploratory data analysis logs for industrial telemetry streams."
      ]
    },
  ];

  const toggleMilestone = (idx: number) => {
    Sound.playClick();
    setExpandedMilestone(expandedMilestone === idx ? null : idx);
  };

  return (
    <section id="about" className="relative w-full py-32 px-6 md:px-12 flex flex-col items-center justify-center overflow-hidden border-t border-primary/5 select-none">
      {/* Background radial highlights */}
      <div className="absolute inset-0 bg-[#02040a] pointer-events-none z-0" />
      <div className="absolute top-[20%] right-[-10%] w-[35%] h-[35%] bg-accent/5 blur-[120px] rounded-full pointer-events-none z-0" />

      <div className="relative z-10 w-full max-w-5xl flex flex-col gap-16">
        
        {/* Section Title */}
        <div className="flex flex-col gap-4 text-center md:text-left">
          <div className="font-mono text-xs text-primary uppercase tracking-widest">// COGNITIVE PROFILE LOG</div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            Engineering <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent text-glow-emerald">Autonomous</span> Intelligence
          </h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-primary to-accent self-center md:self-start mt-1" />
        </div>

        {/* Grid narrative and Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Main narrative */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-zinc-400 font-sans leading-relaxed text-sm md:text-base">
            <div className="glass-panel rounded-lg p-5 border border-primary/20 bg-primary/5">
              <p className="text-white font-mono text-sm sm:text-base font-bold border-l-2 border-primary pl-4 leading-relaxed">
                I am an AI/ML Engineering student focused on building high-performance deep learning models, computer vision systems, and automated machine learning pipelines.
              </p>
            </div>

            <p>
              My work spans the full life cycle of artificial intelligence — from mathematical formulation and feature extraction to training neural weights and deploying low-latency APIs. I specialize in applying computer vision (YOLOv8 instance segmentation) and natural language processing (vector embeddings) to solve critical industrial challenges.
            </p>

            <p>
              Whether estimating silica concentrate impurities in mining flotation chambers or optimizing smart city traffic congestion in real-time, I emphasize clean code, robust evaluation metrics, and GPU acceleration.
            </p>

            {/* Core Technical Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
              {highlights.map((hl, index) => {
                const Icon = hl.icon;
                return (
                  <div
                    key={index}
                    onMouseEnter={() => Sound.playHover()}
                    className="glass-panel glass-panel-hover rounded-lg p-4 flex flex-col gap-2 border border-primary/10 transition-all duration-300 group cursor-pointer"
                  >
                    <div className="flex items-center gap-2 text-primary">
                      <Icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                        {hl.name}
                      </span>
                    </div>
                    <p className="text-[11px] text-zinc-500 leading-relaxed font-sans">{hl.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Expandable Timeline Column */}
          <div className="lg:col-span-5 flex flex-col gap-6 font-mono text-xs">
            <div className="flex justify-between items-center border-b border-primary/10 pb-3">
              <span className="font-bold uppercase tracking-widest text-primary">// MILESTONES_LOG.dat</span>
              <span className="text-[9px] text-zinc-500">CHRONOLOGICAL</span>
            </div>

            <div className="relative pl-6 border-l border-zinc-800 flex flex-col gap-6">
              {timelineData.map((item, idx) => {
                const isExpanded = expandedMilestone === idx;
                return (
                  <div
                    key={idx}
                    className="relative group cursor-pointer"
                    onClick={() => toggleMilestone(idx)}
                    onMouseEnter={() => Sound.playHover()}
                  >
                    {/* Timeline Node dot */}
                    <span className={`absolute -left-[31px] top-2 w-2.5 h-2.5 rounded-full border border-black transition-all duration-300 ${
                      isExpanded ? "bg-primary scale-125 shadow-[0_0_10px_#00ff66]" : "bg-zinc-800 group-hover:bg-primary/60"
                    }`} />

                    <div className={`glass-panel rounded-lg p-4 border transition-all duration-300 flex flex-col gap-2 ${
                      isExpanded ? "border-primary/40 bg-primary/5 shadow-[0_0_20px_rgba(0,255,102,0.1)]" : "border-primary/10 hover:border-primary/20"
                    }`}>
                      <div className="flex justify-between items-center">
                        <span className="font-mono text-[9px] text-primary/80 font-bold bg-primary/10 border border-primary/20 px-2 py-0.5 rounded">
                          {item.year}
                        </span>
                        {isExpanded ? <ChevronUp className="w-4 h-4 text-primary" /> : <ChevronDown className="w-4 h-4 text-zinc-500" />}
                      </div>

                      <h4 className="text-white font-bold uppercase tracking-wider text-xs group-hover:text-primary transition-colors mt-1">
                        {item.title}
                      </h4>
                      <span className="text-[9px] text-zinc-500 tracking-wider uppercase">{item.institution}</span>
                      <p className="text-[11px] text-zinc-400 font-sans leading-relaxed mt-1">{item.desc}</p>

                      {/* Expandable Technical Deliverables */}
                      {isExpanded && (
                        <div className="border-t border-primary/10 pt-3 mt-2 flex flex-col gap-2 font-sans text-[10px] text-zinc-300 animate-fadeIn">
                          <span className="font-mono text-[9px] text-primary font-bold uppercase">// Key Technical Deliverables:</span>
                          {item.details.map((detail, dIdx) => (
                            <div key={dIdx} className="flex gap-2">
                              <span className="text-primary font-mono">&gt;</span>
                              <span>{detail}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
