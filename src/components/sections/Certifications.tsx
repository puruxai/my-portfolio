"use client";

import { useState } from "react";
import { Sound } from "@/utils/sound";
import { Award, CheckCircle, ExternalLink, ShieldAlert, Sparkles, Terminal } from "lucide-react";

interface Certificate {
  name: string;
  issuer: string;
  id: string;
  date: string;
  logoColor: string;
}

export default function Certifications() {
  const certifications: Certificate[] = [
    {
      name: "Google AI Essentials",
      issuer: "Google",
      id: "G-AI-ESS-4890",
      date: "2024",
      logoColor: "#4285F4" // Google Blue
    },
    {
      name: "IBM AI Engineering Specialist",
      issuer: "IBM",
      id: "IBM-AI-ENG-8812",
      date: "2024",
      logoColor: "#052FAD" // IBM Blue
    },
    {
      name: "Oracle AI Foundations",
      issuer: "Oracle",
      id: "ORCL-AI-FND-7711",
      date: "2024",
      logoColor: "#F80000" // Oracle Red
    },
    {
      name: "Anthropic AI Fluency",
      issuer: "Anthropic",
      id: "ANTH-FLU-2900",
      date: "2025",
      logoColor: "#F0E6D2" // Warm White
    },
    {
      name: "Google Cloud Platform Fundamentals",
      issuer: "Google Cloud",
      id: "GCP-FUND-9922",
      date: "2024",
      logoColor: "#34A853" // Google Green
    },
    {
      name: "Decision-Making & Data analytics Mocks",
      issuer: "Forage",
      id: "FOR-DATA-5678",
      date: "2023",
      logoColor: "#00FF66" // Neon Green
    },
    {
      name: "AI-Powered Software Specialist",
      issuer: "FutureSkills Prime",
      id: "FS-AI-SOF-3411",
      date: "2024",
      logoColor: "#a78bfa" // Purple
    },
    {
      name: "Deep Learning Foundations Sprint",
      issuer: "Crio.Do",
      id: "CRIO-DL-3890",
      date: "2023",
      logoColor: "#FF6C37" // Crio Orange
    }
  ];

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section id="certifications" className="relative w-full py-32 px-6 md:px-12 overflow-hidden border-t border-primary/5">
      <div className="absolute inset-0 bg-zinc-950 pointer-events-none z-0" />
      <div className="absolute bottom-[10%] right-[-10%] w-[30%] h-[30%] bg-accent/5 blur-[100px] rounded-full pointer-events-none z-0" />

      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col gap-12">
        
        {/* Title */}
        <div className="flex flex-col gap-4 text-center md:text-left select-none">
          <div className="font-mono text-xs text-primary uppercase tracking-widest">// SECURED CREDENTIAL MATRIX</div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            AI & Cloud <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent text-glow-emerald">Certifications</span>
          </h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-primary to-accent self-center md:self-start mt-1" />
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 select-none">
          {certifications.map((cert, idx) => (
            <div
              key={idx}
              onMouseEnter={() => {
                Sound.playHover();
                setHoveredIdx(idx);
              }}
              onMouseLeave={() => setHoveredIdx(null)}
              className="glass-panel glass-panel-hover rounded-lg p-5 border border-primary/10 transition-all duration-300 flex flex-col justify-between min-h-[220px] relative overflow-hidden group cursor-pointer"
            >
              {/* Card background glowing emblem highlight */}
              <div 
                className="absolute -top-12 -right-12 w-28 h-28 rounded-full blur-[40px] opacity-10 group-hover:opacity-30 transition-opacity duration-300"
                style={{ backgroundColor: cert.logoColor }}
              />

              <div className="flex flex-col gap-4 relative z-10">
                {/* Header: Issuer badge & Year */}
                <div className="flex justify-between items-center font-mono text-[9px]">
                  <span 
                    className="border px-2 py-0.5 rounded font-bold uppercase tracking-wider"
                    style={{ borderColor: `${cert.logoColor}40`, color: cert.logoColor }}
                  >
                    {cert.issuer}
                  </span>
                  <span className="text-zinc-500">{cert.date}</span>
                </div>

                {/* Title */}
                <h4 className="text-white font-mono text-xs font-bold leading-relaxed uppercase tracking-wider group-hover:text-primary transition-colors">
                  {cert.name}
                </h4>
              </div>

              {/* ID & Link HUD Footer */}
              <div className="border-t border-primary/5 pt-3 mt-4 flex items-center justify-between font-mono text-[9px] text-zinc-500 relative z-10">
                <span className="text-[8px] tracking-widest uppercase">ID: {cert.id}</span>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    Sound.playClick();
                    alert(`Directing to verification endpoint for credential: ${cert.id}`);
                  }}
                  className="text-zinc-600 hover:text-primary transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <ExternalLink className="w-3 h-3" />
                  <span>Verify</span>
                </button>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
