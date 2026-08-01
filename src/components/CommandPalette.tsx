"use client";

import { useEffect, useState, useRef } from "react";
import { Sound } from "@/utils/sound";
import { Search, Volume2, VolumeX, Terminal, ShieldAlert, ArrowRight, User, Award, Layers, Mail, Compass } from "lucide-react";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [diagnosticsLog, setDiagnosticsLog] = useState<string[]>([]);
  const [runningDiagnostics, setRunningDiagnostics] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
      Sound.playSweep();
    } else {
      setQuery("");
      setDiagnosticsLog([]);
      setRunningDiagnostics(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [diagnosticsLog]);

  const handleNavigate = (id: string) => {
    Sound.playClick();
    onClose();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleToggleSound = () => {
    const isMuted = Sound.getMuteState();
    Sound.setMute(!isMuted);
    Sound.playClick();
    onClose();
  };

  const runDiagnostics = () => {
    if (runningDiagnostics) return;
    setRunningDiagnostics(true);
    setDiagnosticsLog([]);
    Sound.playClick();

    const logs = [
      "Initializing portfolio diagnostics...",
      "Analyzing WebGL / React Three Fiber context...",
      "Status: GPU ACCELERATION DETECTED [60 FPS]",
      "Verifying Web Audio Synthesizer Nodes...",
      "Frequency check: Base 55Hz... harmony 82.4Hz [OK]",
      "Scanning projects schema database...",
      "Loaded 5 holographic showcases: SwipeX, FitSync, Mining, Smart City, Fire & Smoke",
      "Scanning certification credentials...",
      "Verifying Google AI, IBM, Oracle, Anthropic keys... [SECURE]",
      "System core integrity: 100%",
      "Diagnostics complete. Welcome back, Admin."
    ];

    logs.forEach((log, index) => {
      setTimeout(() => {
        setDiagnosticsLog((prev) => [...prev, `[system] > ${log}`]);
        Sound.playHover();
        if (index === logs.length - 1) {
          setRunningDiagnostics(false);
          Sound.playSuccess();
        }
      }, index * 400);
    });
  };

  const options = [
    { name: "Navigate to Hero", action: () => handleNavigate("hero"), icon: Compass },
    { name: "Navigate to About Story", action: () => handleNavigate("about"), icon: User },
    { name: "Navigate to 3D Skill Visualization", action: () => handleNavigate("skills"), icon: Layers },
    { name: "Navigate to Projects Dashboard", action: () => handleNavigate("projects"), icon: Layers },
    { name: "Navigate to Internship Experience", action: () => handleNavigate("experience"), icon: Award },
    { name: "Navigate to Certifications Gallery", action: () => handleNavigate("certifications"), icon: Award },
    { name: "Navigate to Contact Console", action: () => handleNavigate("contact"), icon: Mail },
    { name: "Toggle Audio Synthesizer Hum", action: handleToggleSound, icon: Volume2 },
    { name: "Run Neural Diagnostics", action: runDiagnostics, icon: Terminal },
  ];

  const filteredOptions = options.filter((opt) =>
    opt.name.toLowerCase().includes(query.toLowerCase())
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div 
        className="w-full max-w-lg glass-panel rounded-lg overflow-hidden border border-primary/20 shadow-[0_0_50px_rgba(0,255,102,0.15)] flex flex-col max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search header */}
        <div className="flex items-center border-b border-primary/10 px-4 py-3 bg-black/40">
          <Search className="w-5 h-5 text-primary/60 mr-3" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Type a command or search..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent border-none text-foreground placeholder-zinc-500 focus:outline-none focus:ring-0 text-sm font-mono"
          />
          <button
            onClick={onClose}
            className="text-[10px] font-mono border border-zinc-700 hover:border-primary/40 px-2 py-0.5 rounded text-zinc-400 hover:text-primary transition-all duration-200"
          >
            ESC
          </button>
        </div>

        {/* Console logs (if running diagnostics) */}
        {diagnosticsLog.length > 0 && (
          <div className="bg-black/80 border-b border-primary/10 p-4 font-mono text-[11px] text-primary/80 max-h-[160px] overflow-y-auto">
            {diagnosticsLog.map((log, i) => (
              <div key={i} className="flex gap-2">
                <span className="text-zinc-600">[{new Date().toLocaleTimeString()}]</span>
                <span>{log}</span>
              </div>
            ))}
            <div ref={terminalEndRef} />
          </div>
        )}

        {/* Option list */}
        <div className="flex-1 overflow-y-auto p-2 max-h-[400px]">
          {filteredOptions.length > 0 ? (
            filteredOptions.map((opt, idx) => {
              const Icon = opt.icon;
              return (
                <button
                  key={idx}
                  onClick={opt.action}
                  disabled={runningDiagnostics}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded text-left font-mono text-xs text-zinc-300 hover:text-primary hover:bg-primary/5 transition-all duration-200 group border border-transparent hover:border-primary/10"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4 text-zinc-500 group-hover:text-primary transition-colors" />
                    <span>{opt.name}</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-zinc-600 group-hover:text-primary transform translate-x-[-4px] group-hover:translate-x-0 opacity-0 group-hover:opacity-100 transition-all" />
                </button>
              );
            })
          ) : (
            <div className="text-center py-8 font-mono text-xs text-zinc-500 flex flex-col items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-red-500/60" />
              <span>No diagnostic directives match your search query.</span>
            </div>
          )}
        </div>

        {/* Command Footer */}
        <div className="border-t border-primary/10 px-4 py-2 bg-black/60 flex justify-between items-center text-[10px] font-mono text-zinc-500">
          <span>HOLOGRAPHIC NAVIGATION CENTER</span>
          <span>SYSTEM v2.0</span>
        </div>
      </div>
    </div>
  );
}
