"use client";

import { useState, useEffect } from "react";
import CustomCursor from "@/components/CustomCursor";
import HUD from "@/components/HUD";
import CommandPalette from "@/components/CommandPalette";
import { Terminal, FileText, Menu, X } from "lucide-react";
import { GitHub, LinkedIn } from "@/components/icons";
import { Sound } from "@/utils/sound";

import Lenis from "lenis";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Lenis Smooth Scroll Initialization
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    let animationFrameId: number;
    function raf(time: number) {
      lenis.raf(time);
      animationFrameId = requestAnimationFrame(raf);
    }

    animationFrameId = requestAnimationFrame(raf);

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setPaletteOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    // Initialize click resume sound listener
    const resumeAudio = () => {
      Sound.startAmbient();
      window.removeEventListener("click", resumeAudio);
      window.removeEventListener("touchstart", resumeAudio);
    };

    window.addEventListener("click", resumeAudio);
    window.addEventListener("touchstart", resumeAudio);

    return () => {
      cancelAnimationFrame(animationFrameId);
      lenis.destroy();
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("click", resumeAudio);
      window.removeEventListener("touchstart", resumeAudio);
    };
  }, []);

  const navigateTo = (id: string) => {
    Sound.playClick();
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen bg-zinc-950 text-slate-100 flex flex-col font-sans selection:bg-primary/30 selection:text-white">
      {/* Background elements */}
      <div className="fixed inset-0 radial-grid-bg opacity-35 pointer-events-none z-0" />
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#00ff66]/5 blur-[120px] rounded-full pointer-events-none z-0 animate-pulse-slow" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#10b981]/5 blur-[120px] rounded-full pointer-events-none z-0 animate-pulse-slow" style={{ animationDelay: '2s' }} />

      {/* Futuristic Floating Header */}
      <header className="fixed top-4 left-1/2 transform -translate-x-1/2 w-[90%] max-w-6xl glass-panel rounded-full z-40 px-6 py-3 flex items-center justify-between border border-primary/10 shadow-[0_4px_30px_rgba(0,0,0,0.4)]">
        <div className="flex items-center gap-2 cursor-pointer group" onClick={() => navigateTo("hero")}>
          <Terminal className="w-5 h-5 text-primary group-hover:rotate-12 transition-transform duration-300" />
          <span className="font-mono text-sm tracking-widest font-bold text-white relative flex items-center">
            PURUX<span className="text-primary font-bold text-glow drop-shadow-[0_0_8px_#00ff66] animate-pulse">AI</span>
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/30 to-transparent w-full h-full animate-[grid-move_3s_ease-in-out_infinite_alternate] pointer-events-none opacity-40" />
          </span>
        </div>

        {/* Desktop navigation links */}
        <nav className="hidden md:flex items-center gap-6 font-mono text-xs text-zinc-400">
          {["about", "skills", "projects", "experience", "certifications", "contact"].map((section) => (
            <button
              key={section}
              onClick={() => navigateTo(section)}
              className="hover:text-primary transition-colors uppercase tracking-widest relative py-1 group"
            >
              {section}
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </nav>

        {/* Action icons */}
        <div className="hidden md:flex items-center gap-4 text-zinc-400">
          <a
            href="https://github.com/puruxai"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors"
            title="GitHub Portfolio"
            onClick={() => Sound.playClick()}
          >
            <GitHub className="w-4 h-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/purusottam-dash-b51a3a329"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors"
            title="LinkedIn Profile"
            onClick={() => Sound.playClick()}
          >
            <LinkedIn className="w-4 h-4" />
          </a>
          <a
            href="/assets/resume/Purusottam_Dash_Resume.pdf"
            download="Purusottam_Dash_Resume.pdf"
            className="hover:text-primary transition-colors"
            title="Download Resume PDF"
            onClick={() => Sound.playClick()}
          >
            <FileText className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => {
            Sound.playClick();
            setMobileMenuOpen(!mobileMenuOpen);
          }}
          className="md:hidden text-zinc-400 hover:text-primary transition-colors"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black/95 z-30 flex flex-col justify-center items-center gap-8 md:hidden font-mono text-lg">
          {["about", "skills", "projects", "experience", "certifications", "contact"].map((section) => (
            <button
              key={section}
              onClick={() => navigateTo(section)}
              className="text-zinc-300 hover:text-primary transition-colors uppercase tracking-widest text-xl"
            >
              {section}
            </button>
          ))}
          <div className="flex gap-6 text-zinc-400 mt-6">
            <a
              href="https://github.com/puruxai"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => Sound.playClick()}
            >
              <GitHub className="w-6 h-6" />
            </a>
            <a
              href="https://www.linkedin.com/in/purusottam-dash-b51a3a329"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => Sound.playClick()}
            >
              <LinkedIn className="w-6 h-6" />
            </a>
            <a
              href="/assets/resume/Purusottam_Dash_Resume.pdf"
              download="Purusottam_Dash_Resume.pdf"
              title="Download Resume PDF"
              onClick={() => Sound.playClick()}
            >
              <FileText className="w-6 h-6" />
            </a>
          </div>
        </div>
      )}

      {/* Content wrapper */}
      <main className="flex-1 w-full relative z-10">{children}</main>

      {/* Global Interactive HUD overlay */}
      <HUD onOpenCommandPalette={() => setPaletteOpen(true)} />

      {/* Custom Holographic Command Palette */}
      <CommandPalette isOpen={paletteOpen} onClose={() => setPaletteOpen(false)} />

      {/* Glowing Neon Custom Cursor */}
      <CustomCursor />
    </div>
  );
}
