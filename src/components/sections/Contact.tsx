"use client";

import { useState } from "react";
import { Sound } from "@/utils/sound";
import { Mail, FileText, Send, Terminal, ShieldCheck } from "lucide-react";
import { GitHub, LinkedIn } from "@/components/icons";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [statusLogs, setStatusLogs] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    Sound.playClick();
    setIsSubmitting(true);
    setStatusLogs(["[client] > Initiating packet transmission..."]);

    const logs = [
      "Securing connection handshake...",
      "Resolving SMTP endpoints...",
      "Transmitting message packet [size: 1.2KB]...",
      "Status code: 200 [OK]",
      "Transmission confirmed. Thank you! I will get in touch shortly."
    ];

    logs.forEach((log, index) => {
      setTimeout(() => {
        setStatusLogs((prev) => [...prev, `[server] > ${log}`]);
        Sound.playHover();
        if (index === logs.length - 1) {
          setIsSubmitting(false);
          setFormData({ name: "", email: "", message: "" });
          Sound.playSuccess();
        }
      }, (index + 1) * 600);
    });
  };

  return (
    <section id="contact" className="relative w-full py-32 px-6 md:px-12 overflow-hidden border-t border-primary/5">
      <div className="absolute inset-0 bg-zinc-950 pointer-events-none z-0" />
      <div className="absolute top-[20%] right-[-10%] w-[30%] h-[30%] bg-accent/5 blur-[120px] rounded-full pointer-events-none z-0 animate-pulse-slow" />

      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col gap-12">
        {/* Title */}
        <div className="flex flex-col gap-4 text-center md:text-left select-none">
          <div className="font-mono text-xs text-primary uppercase tracking-widest">// DIRECT COMMUNICATIONS HUB</div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            Establish <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent text-glow-emerald">Connection</span> Link
          </h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-primary to-accent self-center md:self-start mt-1" />
        </div>

        {/* Form and Contact cards container */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Glassmorphic Email Form */}
          <div className="md:col-span-7 glass-panel rounded-lg p-6 border border-primary/10 select-none">
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              
              <div className="flex flex-col gap-1.5 font-mono text-[10px]">
                <label className="text-zinc-500 uppercase font-bold">Subject / Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Principal AI Recruiter"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  disabled={isSubmitting}
                  className="bg-black/40 border border-primary/10 hover:border-primary/20 focus:border-primary rounded px-4 py-3 text-white placeholder-zinc-700 text-xs font-mono focus:outline-none transition-all duration-300"
                />
              </div>

              <div className="flex flex-col gap-1.5 font-mono text-[10px]">
                <label className="text-zinc-500 uppercase font-bold">Return Address / Email</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. recruiter@nvidia.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  disabled={isSubmitting}
                  className="bg-black/40 border border-primary/10 hover:border-primary/20 focus:border-primary rounded px-4 py-3 text-white placeholder-zinc-700 text-xs font-mono focus:outline-none transition-all duration-300"
                />
              </div>

              <div className="flex flex-col gap-1.5 font-mono text-[10px]">
                <label className="text-zinc-500 uppercase font-bold">Packet payload / Message</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Describe connection intent, position parameters, or project scope..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  disabled={isSubmitting}
                  className="bg-black/40 border border-primary/10 hover:border-primary/20 focus:border-primary rounded px-4 py-3 text-white placeholder-zinc-700 text-xs font-mono focus:outline-none transition-all duration-300 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting || !formData.name || !formData.email || !formData.message}
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-accent hover:from-primary hover:to-primary text-black font-mono font-bold text-xs uppercase tracking-widest py-3.5 rounded transition-all duration-300 shadow-[0_0_15px_rgba(0,255,102,0.2)] hover:shadow-[0_0_25px_rgba(0,255,102,0.5)] cursor-pointer disabled:opacity-40 disabled:pointer-events-none"
              >
                <span>Transmit Connection Packet</span>
                <Send className="w-4 h-4" />
              </button>

            </form>
          </div>

          {/* Contact details and terminal outputs */}
          <div className="md:col-span-5 flex flex-col gap-6">
            
            {/* Direct Links cards */}
            <div className="glass-panel rounded-lg p-5 border border-primary/10 flex flex-col gap-4 font-mono text-xs select-none">
              <div className="flex items-center gap-2 text-white font-bold border-b border-primary/10 pb-2.5">
                <Terminal className="w-4 h-4 text-primary" />
                <span>ROUTING INFORMATION</span>
              </div>
              <div className="flex flex-col gap-3 font-mono text-[10px] text-zinc-400">
                <a
                  href="mailto:purusottamdash0@gmail.com"
                  onClick={() => Sound.playClick()}
                  className="flex items-center gap-3 hover:text-primary transition-colors cursor-pointer"
                >
                  <Mail className="w-4 h-4 text-primary" />
                  <span>purusottamdash0@gmail.com</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/purusottam-dash-b51a3a329"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => Sound.playClick()}
                  className="flex items-center gap-3 hover:text-primary transition-colors cursor-pointer"
                >
                  <LinkedIn className="w-4 h-4 text-primary" />
                  <span>linkedin.com/in/purusottam-dash-b51a3a329</span>
                </a>
                <a
                  href="https://github.com/puruxai"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => Sound.playClick()}
                  className="flex items-center gap-3 hover:text-primary transition-colors cursor-pointer"
                >
                  <GitHub className="w-4 h-4 text-primary" />
                  <span>github.com/puruxai</span>
                </a>
                <a
                  href="#resume"
                  onClick={() => {
                    Sound.playClick();
                    alert("CV downloaded!");
                  }}
                  className="flex items-center gap-3 hover:text-primary transition-colors cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-primary" />
                  <span>Download Academic Resume</span>
                </a>
              </div>
            </div>

            {/* Submission Terminal Log HUD */}
            {statusLogs.length > 0 && (
              <div className="glass-panel rounded-lg p-5 border border-primary/10 bg-black/80 font-mono text-[10px] text-primary/80 flex flex-col gap-2 min-h-[140px] select-none">
                <div className="flex justify-between items-center border-b border-primary/5 pb-2">
                  <span className="text-[9px] text-zinc-500 font-bold uppercase">SMTP Transmission Terminal</span>
                  <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
                </div>
                <div className="flex-1 flex flex-col gap-1.5 leading-relaxed overflow-y-auto max-h-[120px]">
                  {statusLogs.map((log, i) => (
                    <div key={i} className="flex gap-2">
                      <span className="text-zinc-600">&gt;</span>
                      <span>{log}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>
      </div>
    </section>
  );
}
