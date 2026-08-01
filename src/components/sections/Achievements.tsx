"use client";

import { useEffect, useState, useRef } from "react";
import { Sound } from "@/utils/sound";
import { Award, Code2, FolderGit2, Milestone, Users, Watch } from "lucide-react";

interface AchievementStat {
  label: string;
  targetValue: number;
  suffix: string;
  icon: any;
  desc: string;
}

export default function Achievements() {
  const stats: AchievementStat[] = [
    { label: "Projects Completed", targetValue: 12, suffix: "+", icon: Code2, desc: "End-to-end ML, CV, and web apps." },
    { label: "Internships Completed", targetValue: 3, suffix: "", icon: Milestone, desc: "Edunet, Infosys, Unified Mentor." },
    { label: "AI Certifications", targetValue: 8, suffix: "", icon: Award, desc: "Google, IBM, Oracle, Anthropic." },
    { label: "GitHub Repositories", targetValue: 24, suffix: "+", icon: FolderGit2, desc: "Algorithms, pipeline structures." },
    { label: "LinkedIn Connections", targetValue: 500, suffix: "+", icon: Users, desc: "Recruiters, developers, scholars." },
    { label: "Development Hours", targetValue: 1200, suffix: "+", icon: Watch, desc: "Pipeline training & coding logs." }
  ];

  const [counts, setCounts] = useState<number[]>(stats.map(() => 0));
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let triggered = false;
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !triggered) {
          triggered = true;
          Sound.playSweep();
          
          // Animate count increments
          const duration = 1500; // ms
          const frames = 60;
          const stepTime = duration / frames;

          let frame = 0;
          const timer = setInterval(() => {
            frame++;
            const progress = frame / frames;
            
            // Ease out formula
            const easeProgress = 1 - Math.pow(1 - progress, 3);

            setCounts(
              stats.map((stat) => Math.floor(easeProgress * stat.targetValue))
            );

            if (frame === frames) {
              clearInterval(timer);
              setCounts(stats.map((stat) => stat.targetValue));
              Sound.playSuccess();
            }
          }, stepTime);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section 
      id="achievements" 
      ref={sectionRef} 
      className="relative w-full py-20 px-6 md:px-12 overflow-hidden border-t border-primary/5"
    >
      <div className="absolute inset-0 bg-zinc-950 pointer-events-none z-0" />
      <div className="absolute top-[20%] left-[-10%] w-[30%] h-[30%] bg-primary/5 blur-[100px] rounded-full pointer-events-none z-0" />

      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col gap-10">
        
        {/* Achievements Counter Grid */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 font-mono text-xs select-none">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={i}
                onMouseEnter={() => Sound.playHover()}
                className="glass-panel rounded-lg p-4 border border-primary/10 flex flex-col justify-between items-center text-center gap-3 transition-all duration-300 hover:border-primary/30"
              >
                <Icon className="w-5 h-5 text-primary/80" />
                <div className="flex flex-col gap-1">
                  <span className="text-2xl md:text-3xl text-white font-bold text-glow">
                    {counts[i]}
                    {stat.suffix}
                  </span>
                  <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider leading-tight">
                    {stat.label}
                  </span>
                </div>
                <p className="text-[9px] text-zinc-600 font-sans leading-snug">{stat.desc}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
