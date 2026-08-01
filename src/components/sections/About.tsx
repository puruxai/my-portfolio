"use client";

import { useState } from "react";
import { Sound } from "@/utils/sound";
import { Brain, Cpu, Database, Eye, Globe, Sparkles, ChevronDown, ChevronUp, Layers, GraduationCap, Code2, Wrench } from "lucide-react";

export default function About() {
  const [expandedMilestone, setExpandedMilestone] = useState<number | null>(0);

  const coreSkills = [
    { name: "Python & SQL", category: "Languages", desc: "Data structures, algorithms, query aggregations, and core programming logic." },
    { name: "TensorFlow & PyTorch", category: "Frameworks", desc: "Model architecture, loss functions, custom training loops, and tensor optimization." },
    { name: "Deep Learning (CNN / LSTM / GRU)", category: "AI Architecture", desc: "Time-series AQI forecasting, sequential recurrent layers, and convolutional feature maps." },
    { name: "Computer Vision (YOLOv8)", category: "Vision", desc: "Object detection, YOLOv8-Seg pixel-level instance segmentation, and OpenCV image feeds." },
    { name: "Generative AI & LLMs", category: "GenAI", desc: "Sentence embeddings, RAG pipelines, OpenAI / Claude / Gemini API integrations." },
    { name: "FastAPI, React & Docker", category: "Full-Stack Deployment", desc: "REST microservices, PWA frontend UIs, JWT authentication, and containerized deployment." },
    { name: "Software Lifecycle & CI/CD", category: "DevOps", desc: "GitHub Actions automation, version control integrity, and production reliability patterns." },
  ];

  const educationTimeline = [
    {
      period: "Sept 2024 – Sept 2028 (Expected)",
      degree: "B.Tech, Computer Science & Engineering (AI & ML)",
      institution: "Institute of Technical Education & Research (ITER), Siksha 'O' Anusandhan (SOA) University, Bhubaneswar",
      desc: "Specializing in Artificial Intelligence and Machine Learning with focus on deep learning, computer vision, data structures, and software engineering.",
      details: [
        "Hands-on research building YOLOv8 segmentation pipelines and AQI time-series deep learning models.",
        "Deep exploration of neural networks, linear algebra, probability, and software lifecycle design.",
        "Active member of AI/ML developer communities and technical hackathons."
      ]
    },
    {
      period: "April 2022 – May 2024",
      degree: "12th Science",
      institution: "YUVODAYA Higher Secondary School",
      desc: "Focused on Higher Mathematics, Physics, Chemistry, and Computer Science fundamentals.",
      details: [
        "Strong foundation in calculus, matrix algebra, and algorithmic logic.",
        "Excelled in Computer Science programming projects."
      ]
    },
    {
      period: "March 2022",
      degree: "10th High School",
      institution: "Sahara Trust High School",
      desc: "Completed secondary education with top honors in Mathematics and Science.",
      details: ["Distinction in Mathematics and Science."]
    }
  ];

  const toggleMilestone = (idx: number) => {
    Sound.playClick();
    setExpandedMilestone(expandedMilestone === idx ? null : idx);
  };

  return (
    <section id="about" className="relative w-full py-32 px-6 md:px-12 flex flex-col items-center justify-center overflow-hidden border-t border-primary/5 select-none">
      <div className="absolute inset-0 bg-[#02040a] pointer-events-none z-0" />
      <div className="absolute top-[20%] right-[-10%] w-[35%] h-[35%] bg-accent/5 blur-[120px] rounded-full pointer-events-none z-0" />

      <div className="relative z-10 w-full max-w-6xl flex flex-col gap-16">
        
        {/* Section Title */}
        <div className="flex flex-col gap-4 text-center md:text-left">
          <div className="font-mono text-xs text-primary uppercase tracking-widest">// COGNITIVE PROFILE & EDUCATION</div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            Engineering <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent text-glow-emerald">Real-World AI</span> Solutions
          </h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-primary to-accent self-center md:self-start mt-1" />
        </div>

        {/* Narrative & Education Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Narrative Profile & Skill Chips */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-zinc-400 font-sans leading-relaxed text-sm md:text-base">
            
            <div className="glass-panel rounded-xl p-6 border border-primary/20 bg-primary/5">
              <p className="text-white font-mono text-sm sm:text-base font-bold border-l-4 border-primary pl-4 leading-relaxed">
                I am Purusottam Dash, a Computer Science (AI & ML) undergraduate at ITER, SOA University, Bhubaneswar. I am deeply passionate about leveraging AI and data-driven technologies to solve real-world AI problems.
              </p>
            </div>

            <p>
              My hands-on experience spans building and deploying end-to-end deep learning architectures, computer vision pipelines (YOLOv8 / YOLOv8-Seg), and full-stack AI systems. From time-series air quality forecasting using LSTM, GRU, and CNN-LSTM to building production-style AI platforms like SwipeX and FitSync, I apply the complete ML lifecycle — data preparation, model training, evaluation, microservice deployment, and CI/CD automation.
            </p>

            <p>
              Currently interning in AI/ML roles at <strong>Infosys Springboard</strong> and <strong>iNeuBytes Technology</strong>, I continuously refine models across Python, TensorFlow, PyTorch, SQL, FastAPI, React, Docker, and GitHub Actions.
            </p>

            {/* Core Tech Highlights */}
            <div className="flex flex-col gap-3 mt-2 font-mono text-xs">
              <span className="text-primary font-bold uppercase tracking-widest">// TECHNICAL STACK MATRIX</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {coreSkills.map((sk, i) => (
                  <div
                    key={i}
                    onMouseEnter={() => Sound.playHover()}
                    className="glass-panel glass-panel-hover rounded-lg p-3.5 border border-primary/10 flex flex-col gap-1 transition-all duration-300 cursor-pointer"
                  >
                    <div className="flex justify-between items-center text-white font-bold text-xs">
                      <span>{sk.name}</span>
                      <span className="text-[9px] text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded font-mono">{sk.category}</span>
                    </div>
                    <p className="text-[11px] text-zinc-500 font-sans leading-relaxed">{sk.desc}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Academic & Education History */}
          <div className="lg:col-span-5 flex flex-col gap-6 font-mono text-xs">
            
            <div className="flex justify-between items-center border-b border-primary/10 pb-3">
              <span className="font-bold uppercase tracking-widest text-primary flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-primary" />
                <span>ACADEMIC_EDUCATION.log</span>
              </span>
              <span className="text-[9px] text-zinc-500">ITER / SOA</span>
            </div>

            <div className="relative pl-6 border-l border-zinc-800 flex flex-col gap-6">
              {educationTimeline.map((item, idx) => {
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

                    <div className={`glass-panel rounded-xl p-5 border transition-all duration-300 flex flex-col gap-2 ${
                      isExpanded ? "border-primary/40 bg-primary/5 shadow-[0_0_20px_rgba(0,255,102,0.1)]" : "border-primary/10 hover:border-primary/20"
                    }`}>
                      <div className="flex justify-between items-center">
                        <span className="font-mono text-[9px] text-primary/90 font-bold bg-primary/10 border border-primary/20 px-2 py-0.5 rounded">
                          {item.period}
                        </span>
                        {isExpanded ? <ChevronUp className="w-4 h-4 text-primary" /> : <ChevronDown className="w-4 h-4 text-zinc-500" />}
                      </div>

                      <h4 className="text-white font-bold uppercase tracking-wider text-xs group-hover:text-primary transition-colors mt-1">
                        {item.degree}
                      </h4>
                      <span className="text-[9px] text-zinc-500 tracking-wider uppercase">{item.institution}</span>
                      <p className="text-[11px] text-zinc-400 font-sans leading-relaxed mt-1">{item.desc}</p>

                      {/* Details list */}
                      {isExpanded && (
                        <div className="border-t border-primary/10 pt-3 mt-2 flex flex-col gap-2 font-sans text-[10px] text-zinc-300 animate-fadeIn">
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
