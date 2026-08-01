"use client";

import { useRef } from "react";
import Image from "next/image";
import { Sound } from "@/utils/sound";
import { 
  Heart, Download, Mail, ArrowRight, ShieldCheck, Activity, Sparkles, Terminal 
} from "lucide-react";
import { GitHub, LinkedIn } from "@/components/icons";

export default function EndingSection() {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);

    cardRef.current.style.transform = `perspective(1000px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) translate3d(${x * 6}px, ${y * 6}px, 0px)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = `perspective(1000px) rotateY(0deg) rotateX(0deg) translate3d(0px, 0px, 0px)`;
  };

  const scrollToContact = () => {
    Sound.playClick();
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section 
      id="thank-you" 
      className="py-24 relative overflow-hidden select-none"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Background Lighting & Particles Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-black pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 blur-[180px] rounded-full pointer-events-none animate-pulse" />

      <div className="max-w-5xl mx-auto px-6 relative z-10 flex flex-col items-center text-center gap-12">
        
        {/* Section Heading Badge */}
        <div className="flex flex-col items-center gap-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 border border-primary/25 rounded-full font-mono text-xs text-primary uppercase tracking-widest shadow-[0_0_20px_rgba(0,255,102,0.25)]">
            <Heart className="w-4 h-4 text-primary animate-pulse" />
            <span>GRATITUDE & FUTURE COLLABORATION</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Thank You For <span className="bg-gradient-to-r from-primary via-emerald-400 to-accent bg-clip-text text-transparent text-glow-emerald">Visiting My Portfolio</span>
          </h2>
        </div>

        {/* 3D Holographic Photo Presentation Container */}
        <div
          ref={cardRef}
          className="w-full max-w-2xl glass-panel rounded-3xl p-8 sm:p-10 border border-primary/30 shadow-[0_0_60px_rgba(0,255,102,0.2)] bg-black/75 backdrop-blur-2xl relative transition-transform duration-300 ease-out flex flex-col md:flex-row items-center gap-8 text-left animate-[float_6s_ease-in-out_infinite]"
        >
          {/* Laser Scan Line Overlay */}
          <div className="absolute inset-0 hologram-scanline rounded-3xl pointer-events-none z-20 opacity-50" />
          <div className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent z-20 shadow-[0_0_18px_#00ff66] animate-[grid-move_3s_ease-in-out_infinite_alternate]" />

          {/* Real Photo Cutout Display on Floating Circular Platform */}
          <div className="relative w-48 h-60 shrink-0 rounded-2xl border border-primary/40 bg-zinc-950 overflow-hidden flex items-center justify-center shadow-[inner_0_0_25px_rgba(0,255,102,0.25)]">
            <Image
              src="/purusottam_photo.jpg"
              alt="Purusottam Dash"
              fill
              className="object-cover object-top filter brightness-105 contrast-105"
            />
            {/* Soft Green Rim Light & Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />
            <div className="absolute inset-0 border border-primary/30 rounded-2xl pointer-events-none shadow-[inset_0_0_15px_rgba(0,255,102,0.3)]" />
            
            {/* Circular Holographic Pedestal Glow */}
            <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-36 h-6 rounded-full border border-primary/50 bg-primary/20 blur-[3px] shadow-[0_0_20px_#00ff66] pointer-events-none animate-pulse flex items-center justify-center font-mono text-[6px] text-primary">
              <span>HOLOGRAPHIC PEDESTAL</span>
            </div>
          </div>

          {/* Authentic Narrative Text */}
          <div className="flex flex-col gap-4 font-sans text-xs sm:text-sm text-zinc-300 leading-relaxed z-10">
            <p>
              Thank you for taking the time to explore my portfolio.
            </p>
            <p>
              I truly appreciate your interest in my work, projects, and journey in Artificial Intelligence and Machine Learning.
            </p>
            <p>
              I am always excited to collaborate on innovative ideas, internships, research, and impactful AI solutions.
            </p>
            <p className="text-white font-bold text-sm bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Let's build something amazing together.
            </p>
          </div>

        </div>

        {/* 4 Action Buttons: Connect With Me, GitHub, LinkedIn, Download Resume */}
        <div className="flex flex-wrap gap-4 justify-center font-mono text-xs z-10">
          
          <button
            onClick={scrollToContact}
            className="flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-accent hover:from-primary hover:to-primary text-black font-bold uppercase tracking-widest px-6 py-3.5 rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(0,255,102,0.4)] hover:shadow-[0_0_30px_rgba(0,255,102,0.8)] cursor-pointer"
          >
            <span>Connect With Me</span>
            <Mail className="w-4 h-4" />
          </button>

          <a
            href="https://github.com/puruxai"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => Sound.playClick()}
            className="flex items-center justify-center gap-2 glass-panel border border-primary/30 hover:border-primary text-white font-mono uppercase tracking-widest px-5 py-3.5 rounded-xl transition-all duration-300 cursor-pointer"
          >
            <GitHub className="w-4 h-4 text-primary" />
            <span>GitHub</span>
          </a>

          <a
            href="https://www.linkedin.com/in/purusottam-dash-b51a3a329"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => Sound.playClick()}
            className="flex items-center justify-center gap-2 glass-panel border border-primary/30 hover:border-primary text-white font-mono uppercase tracking-widest px-5 py-3.5 rounded-xl transition-all duration-300 cursor-pointer"
          >
            <LinkedIn className="w-4 h-4 text-primary" />
            <span>LinkedIn</span>
          </a>

          <a
            href="/assets/resume/Purusottam_Dash_Resume.pdf"
            download="Purusottam_Dash_Resume.pdf"
            onClick={() => Sound.playClick()}
            className="flex items-center justify-center gap-2 glass-panel border border-primary/30 hover:border-primary text-white font-mono uppercase tracking-widest px-5 py-3.5 rounded-xl transition-all duration-300 cursor-pointer"
          >
            <span>Download Resume</span>
            <Download className="w-4 h-4 text-primary" />
          </a>

        </div>

      </div>
    </section>
  );
}
