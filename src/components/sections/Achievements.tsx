"use client";

import { useEffect, useState, useRef } from "react";
import { Sound } from "@/utils/sound";
import { Code2, Award, Briefcase, GitBranch, Cpu } from "lucide-react";

interface MetricItem {
  id: string;
  label: string;
  target: number;
  suffix: string;
  icon: any;
  desc: string;
}

export default function Achievements() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const metrics: MetricItem[] = [
    { id: "projects", label: "AI & ML Projects", target: 5, suffix: "+", icon: Code2, desc: "Production SwipeX, AQI forecast, FitSync, YOLO vision" },
    { id: "internships", label: "AI Internships", target: 4, suffix: "", icon: Briefcase, desc: "Infosys Springboard, iNeuBytes, upSkill, Whizzo" },
    { id: "certifications", label: "Certifications", target: 35, suffix: "+", icon: Award, desc: "Google, OpenAI, Anthropic, IBM, Oracle, Infosys" },
    { id: "github", label: "GitHub Repositories", target: 15, suffix: "+", icon: GitBranch, desc: "Open-source deep learning & web microservices" },
    { id: "technologies", label: "Technologies Mastered", target: 20, suffix: "+", icon: Cpu, desc: "PyTorch, TensorFlow, YOLOv8, FastAPI, React, Docker" },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          Sound.playSuccess();
        }
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="achievements" className="relative w-full py-32 px-6 md:px-12 overflow-hidden border-t border-primary/5 select-none">
      <div className="absolute inset-0 bg-[#02040a] pointer-events-none z-0" />
      <div className="absolute bottom-[10%] right-[-10%] w-[35%] h-[35%] bg-accent/5 blur-[120px] rounded-full pointer-events-none z-0" />

      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col gap-12">
        
        {/* Header */}
        <div className="flex flex-col gap-4 text-center md:text-left">
          <div className="font-mono text-xs text-primary uppercase tracking-widest">// METRIC IMPACT METRICS</div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            Quantitative <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent text-glow-emerald">Achievement</span> Telemetry
          </h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-primary to-accent self-center md:self-start mt-1" />
        </div>

        {/* Counter Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {metrics.map((met) => {
            const Icon = met.icon;
            return (
              <CounterCard key={met.id} metric={met} isVisible={isVisible} Icon={Icon} />
            );
          })}
        </div>

      </div>
    </section>
  );
}

function CounterCard({ metric, isVisible, Icon }: { metric: MetricItem; isVisible: boolean; Icon: any }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    let start = 0;
    const duration = 1600;
    const increment = metric.target / (duration / 20);

    const timer = setInterval(() => {
      start += increment;
      if (start >= metric.target) {
        setCount(metric.target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 20);

    return () => clearInterval(timer);
  }, [isVisible, metric.target]);

  return (
    <div
      onMouseEnter={() => Sound.playHover()}
      className="glass-panel glass-panel-hover rounded-xl p-5 border border-primary/15 flex flex-col justify-between min-h-[170px] relative group transition-all duration-300 bg-black/60"
    >
      <div className="flex justify-between items-center text-primary">
        <Icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
        <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest">VERIFIED</span>
      </div>

      <div className="flex flex-col gap-1 my-2 font-mono">
        <div className="text-3xl lg:text-4xl font-bold text-white tracking-tight flex items-baseline gap-0.5 text-glow">
          <span>{count}</span>
          <span className="text-primary font-mono text-xl">{metric.suffix}</span>
        </div>
        <span className="text-xs font-bold text-zinc-300 uppercase tracking-wider">{metric.label}</span>
      </div>

      <p className="text-[10px] text-zinc-500 font-sans leading-relaxed border-t border-primary/5 pt-2">
        {metric.desc}
      </p>
    </div>
  );
}
