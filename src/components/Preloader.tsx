"use client";

import { useEffect, useState } from "react";
import { Sparkles, Terminal } from "lucide-react";

export default function Preloader() {
  const [phase, setPhase] = useState<"hello" | "welcome" | "done">("hello");
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Sequence timing
    const t1 = setTimeout(() => {
      setPhase("welcome");
    }, 1100);

    const t2 = setTimeout(() => {
      setPhase("done");
    }, 2800);

    const t3 = setTimeout(() => {
      setVisible(false);
    }, 3400);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-50 bg-[#02040a] flex flex-col items-center justify-center transition-opacity duration-700 select-none ${
        phase === "done" ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Background Neural Grid & Aurora Glow */}
      <div className="absolute inset-0 radial-grid-bg opacity-40 pointer-events-none" />
      <div className="absolute w-96 h-96 bg-primary/10 blur-[150px] rounded-full animate-pulse" />
      <div className="absolute w-72 h-72 bg-accent/10 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: "1s" }} />

      {/* Laser Scan Line Overlay */}
      <div className="absolute inset-0 hologram-scanline pointer-events-none opacity-40" />

      {/* Center Cinematic Container */}
      <div className="relative z-10 flex flex-col items-center justify-center gap-6 px-6 text-center max-w-2xl">
        
        {/* Terminal Header Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 border border-primary/30 rounded-full font-mono text-xs text-primary tracking-widest uppercase shadow-[0_0_20px_rgba(0,255,102,0.3)] animate-pulse">
          <Terminal className="w-4 h-4 text-primary" />
          <span>SYSTEM INITIALIZING // PURUXAI</span>
        </div>

        {/* Dynamic Text Sequence */}
        <div className="h-32 flex items-center justify-center">
          {phase === "hello" && (
            <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-white animate-[fadeIn_0.5s_ease-out_forwards]">
              Hello <span className="inline-block animate-bounce">👋</span>
            </h1>
          )}

          {phase === "welcome" && (
            <div className="flex flex-col items-center gap-2 animate-[fadeIn_0.5s_ease-out_forwards]">
              <span className="text-zinc-400 font-mono text-sm sm:text-base uppercase tracking-widest">
                Welcome To
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-primary via-emerald-400 to-accent bg-clip-text text-transparent text-glow-emerald">
                Purusottam Dash's Portfolio
              </h1>
            </div>
          )}

          {phase === "done" && (
            <div className="flex items-center gap-2 font-mono text-xs text-primary tracking-widest uppercase animate-pulse">
              <Sparkles className="w-4 h-4 text-accent" />
              <span>LAUNCHING ENVIRONMENT...</span>
            </div>
          )}
        </div>

        {/* Loading Progress Bar */}
        <div className="w-64 h-[2px] bg-zinc-900 rounded-full overflow-hidden relative border border-primary/20">
          <div className="h-full bg-gradient-to-r from-primary to-accent shadow-[0_0_12px_#00ff66] animate-[loading-bar_2.8s_ease-in-out_forwards]" />
        </div>

      </div>
    </div>
  );
}
