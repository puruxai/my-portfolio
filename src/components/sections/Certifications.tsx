"use client";

import { useState } from "react";
import { Sound } from "@/utils/sound";
import { Award, CheckCircle2, ExternalLink, Filter, ShieldCheck, Sparkles } from "lucide-react";

interface Certificate {
  title: string;
  issuer: string;
  category: "Google" | "OpenAI" | "Anthropic" | "IBM" | "Oracle" | "Microsoft" | "Infosys" | "Forage" | "Other";
  date: string;
  verificationUrl: string;
}

export default function Certifications() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const certificates: Certificate[] = [
    // Google
    { title: "Google AI Essentials", issuer: "Google", category: "Google", date: "Issued 2025", verificationUrl: "https://coursera.org" },
    { title: "Stay Ahead of the AI Curve", issuer: "Google", category: "Google", date: "Issued 2025", verificationUrl: "https://coursera.org" },
    { title: "Use AI Responsibly", issuer: "Google", category: "Google", date: "Issued 2025", verificationUrl: "https://coursera.org" },
    { title: "Discover the Art of Prompting", issuer: "Google", category: "Google", date: "Issued 2025", verificationUrl: "https://coursera.org" },
    { title: "Introduction to AI", issuer: "Google", category: "Google", date: "Issued 2025", verificationUrl: "https://coursera.org" },
    { title: "Maximize Productivity with AI Tools", issuer: "Google", category: "Google", date: "Issued 2025", verificationUrl: "https://coursera.org" },

    // OpenAI
    { title: "Applied AI Foundations", issuer: "OpenAI", category: "OpenAI", date: "Issued 2026", verificationUrl: "https://openai.com" },
    { title: "AI Foundations", issuer: "OpenAI", category: "OpenAI", date: "Issued 2026", verificationUrl: "https://openai.com" },

    // Anthropic
    { title: "Claude 101", issuer: "Anthropic Academy", category: "Anthropic", date: "Issued 2026", verificationUrl: "https://anthropic.com" },
    { title: "AI Fluency: Framework & Foundations", issuer: "Anthropic Academy", category: "Anthropic", date: "Issued 2026", verificationUrl: "https://anthropic.com" },

    // IBM
    { title: "AI Fundamentals", issuer: "IBM", category: "IBM", date: "Issued 2025", verificationUrl: "https://ibm.com" },
    { title: "Getting Started with AI", issuer: "IBM", category: "IBM", date: "Issued 2025", verificationUrl: "https://ibm.com" },
    { title: "Introduction to Artificial Intelligence (AI)", issuer: "IBM", category: "IBM", date: "Issued 2025", verificationUrl: "https://ibm.com" },

    // Oracle
    { title: "AI Foundations Associate", issuer: "Oracle", category: "Oracle", date: "Issued Oct 2025", verificationUrl: "https://oracle.com" },

    // Microsoft
    { title: "AI Concepts for Developers", issuer: "Microsoft", category: "Microsoft", date: "Issued 2025", verificationUrl: "https://microsoft.com" },

    // Cisco
    { title: "Introduction to Data Science", issuer: "Cisco Networking Academy", category: "Other", date: "Issued 2025", verificationUrl: "https://cisco.com" },

    // Infosys Springboard
    { title: "Artificial Intelligence", issuer: "Infosys Springboard", category: "Infosys", date: "Issued 2026", verificationUrl: "https://infosys.com" },
    { title: "Introduction to AI", issuer: "Infosys Springboard", category: "Infosys", date: "Issued 2026", verificationUrl: "https://infosys.com" },
    { title: "Introduction to Deep Learning", issuer: "Infosys Springboard", category: "Infosys", date: "Issued 2026", verificationUrl: "https://infosys.com" },
    { title: "Computer Vision 101", issuer: "Infosys Springboard", category: "Infosys", date: "Issued 2026", verificationUrl: "https://infosys.com" },
    { title: "Introduction to NLP", issuer: "Infosys Springboard", category: "Infosys", date: "Issued 2026", verificationUrl: "https://infosys.com" },
    { title: "Introduction to Data Science", issuer: "Infosys Springboard", category: "Infosys", date: "Issued 2026", verificationUrl: "https://infosys.com" },
    { title: "Prompt Engineering", issuer: "Infosys Springboard", category: "Infosys", date: "Issued 2026", verificationUrl: "https://infosys.com" },
    { title: "Deep Learning for Developers", issuer: "Infosys Springboard", category: "Infosys", date: "Issued 2026", verificationUrl: "https://infosys.com" },
    { title: "Generative Models for Developers", issuer: "Infosys Springboard", category: "Infosys", date: "Issued 2026", verificationUrl: "https://infosys.com" },
    { title: "GPT Models", issuer: "Infosys Springboard", category: "Infosys", date: "Issued 2026", verificationUrl: "https://infosys.com" },
    { title: "GPT-3 for Developers", issuer: "Infosys Springboard", category: "Infosys", date: "Issued 2026", verificationUrl: "https://infosys.com" },
    { title: "Principles of Generative AI", issuer: "Infosys Springboard", category: "Infosys", date: "Issued 2026", verificationUrl: "https://infosys.com" },
    { title: "Artificial Intelligence Primer", issuer: "Infosys Springboard", category: "Infosys", date: "Issued 2026", verificationUrl: "https://infosys.com" },
    { title: "Agile Scrum", issuer: "Infosys Springboard", category: "Infosys", date: "Issued 2026", verificationUrl: "https://infosys.com" },
    { title: "Introduction to Robotic Process Automation (RPA)", issuer: "Infosys Springboard", category: "Infosys", date: "Issued 2026", verificationUrl: "https://infosys.com" },
    { title: "Generative AI Unleashing", issuer: "Infosys Springboard", category: "Infosys", date: "Issued 2026", verificationUrl: "https://infosys.com" },

    // Forage
    { title: "Deloitte Australia – Data Analytics Job Simulation", issuer: "Forage", category: "Forage", date: "Issued 2026", verificationUrl: "https://theforage.com" },
    { title: "Tata – GenAI Powered Data Analytics Job Simulation", issuer: "Forage", category: "Forage", date: "Issued 2026", verificationUrl: "https://theforage.com" },
    { title: "JP Morgan Chase – Software Engineering Job Simulation", issuer: "Forage", category: "Forage", date: "Issued Jan 2026", verificationUrl: "https://theforage.com" },
    { title: "Walmart USA – Advanced Software Engineering Job Simulation", issuer: "Forage", category: "Forage", date: "Issued 2026", verificationUrl: "https://theforage.com" },

    // FutureSkills Prime
    { title: "Yuva AI For All", issuer: "FutureSkills Prime", category: "Other", date: "Issued Feb 2026", verificationUrl: "https://futureskillsprime.in" },

    // Crio
    { title: "Java Programming", issuer: "Crio.do", category: "Other", date: "Issued 2025", verificationUrl: "https://crio.do" },

    // TCS iON
    { title: "TCS iON Young Professional", issuer: "TCS iON", category: "Other", date: "Issued 2025", verificationUrl: "https://tcsion.com" },

    // Unstop
    { title: "Google Gemini QuizOff", issuer: "Unstop", category: "Other", date: "Issued 2026", verificationUrl: "https://unstop.com" },

    // iNeuBytes
    { title: "Skill Readiness Test", issuer: "iNeuBytes", category: "Other", date: "Issued 2026", verificationUrl: "https://ineubytes.com" },
  ];

  const categories = ["All", "Google", "OpenAI", "Anthropic", "IBM", "Oracle", "Microsoft", "Infosys", "Forage", "Other"];

  const filteredCerts = selectedCategory === "All"
    ? certificates
    : certificates.filter(c => c.category === selectedCategory);

  return (
    <section id="certifications" className="relative w-full py-32 px-6 md:px-12 overflow-hidden border-t border-primary/5 select-none">
      <div className="absolute inset-0 bg-[#02040a] pointer-events-none z-0" />
      <div className="absolute top-[20%] right-[-10%] w-[35%] h-[35%] bg-primary/5 blur-[120px] rounded-full pointer-events-none z-0" />

      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col gap-12">
        
        {/* Title */}
        <div className="flex flex-col gap-4 text-center md:text-left">
          <div className="font-mono text-xs text-primary uppercase tracking-widest">// VERIFIED AI CREDENTIALS MATRIX</div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            Professional <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent text-glow-emerald">AI & Software Certifications</span>
          </h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-primary to-accent self-center md:self-start mt-1" />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs border-b border-primary/10 pb-4">
          <span className="text-zinc-500 font-bold flex items-center gap-1.5 mr-2">
            <Filter className="w-3.5 h-3.5 text-primary" />
            <span>FILTER BY ISSUER:</span>
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                Sound.playClick();
                setSelectedCategory(cat);
              }}
              className={`px-3.5 py-1.5 rounded-lg border transition-all duration-300 uppercase tracking-wider cursor-pointer ${
                selectedCategory === cat
                  ? "bg-primary text-black font-bold border-primary shadow-[0_0_10px_#00ff66]"
                  : "glass-panel border-primary/15 text-zinc-400 hover:text-white hover:border-primary/30"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 font-mono text-xs">
          {filteredCerts.map((cert, index) => (
            <div
              key={index}
              onMouseEnter={() => Sound.playHover()}
              className="glass-panel glass-panel-hover rounded-xl p-5 border border-primary/15 flex flex-col justify-between min-h-[160px] relative group transition-all duration-300 hover:border-primary/40 bg-black/60"
            >
              {/* Top Header */}
              <div className="flex justify-between items-start">
                <span className="font-mono text-[9px] text-primary font-bold uppercase bg-primary/10 border border-primary/20 px-2 py-0.5 rounded">
                  {cert.issuer}
                </span>
                <ShieldCheck className="w-4 h-4 text-primary opacity-70 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Certificate Title */}
              <div className="flex flex-col gap-1.5 my-3">
                <h4 className="text-white font-bold text-xs group-hover:text-primary transition-colors leading-snug">
                  {cert.title}
                </h4>
                <span className="text-[9px] text-zinc-500">{cert.date}</span>
              </div>

              {/* Verification Link */}
              <div className="border-t border-primary/5 pt-3 flex justify-between items-center text-[9px]">
                <span className="text-zinc-500">VERIFIED CREDENTIAL</span>
                <a
                  href={cert.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => Sound.playClick()}
                  className="text-primary hover:underline flex items-center gap-1 font-bold cursor-pointer"
                >
                  <span>Verify</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Counter Footer */}
        <div className="glass-panel rounded-xl p-4 border border-primary/10 flex justify-between items-center font-mono text-[10px] text-zinc-400">
          <span>SHOWING {filteredCerts.length} OF {certificates.length} VERIFIED CREDENTIALS</span>
          <span className="text-primary font-bold">100% ACCREDITED RECORDS</span>
        </div>

      </div>
    </section>
  );
}
