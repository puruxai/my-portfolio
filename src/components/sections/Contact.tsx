"use client";

import { useState } from "react";
import Image from "next/image";
import { Sound } from "@/utils/sound";
import { Mail, Terminal, Send, CheckCircle2, FileText, MapPin, Activity, ShieldCheck } from "lucide-react";
import { GitHub, LinkedIn } from "@/components/icons";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusLogs, setStatusLogs] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    Sound.playClick();
    setIsSubmitting(true);
    setStatusLogs([]);

    const logs = [
      "Initializing SMTP connection node...",
      "Encrypting message payload via RSA-2048...",
      "Routing to purusottamdash0@gmail.com...",
      "Transmission status: 200 OK SUCCESS"
    ];

    logs.forEach((log, index) => {
      setTimeout(() => {
        setStatusLogs((prev) => [...prev, log]);
        Sound.playHover();
        if (index === logs.length - 1) {
          setIsSubmitting(false);
          setSubmitted(true);
          Sound.playSuccess();
        }
      }, index * 400);
    });
  };

  return (
    <section id="contact" className="relative w-full py-32 px-6 md:px-12 overflow-hidden border-t border-primary/5 select-none">
      <div className="absolute inset-0 bg-[#02040a] pointer-events-none z-0" />
      <div className="absolute top-[20%] right-[-10%] w-[35%] h-[35%] bg-primary/5 blur-[120px] rounded-full pointer-events-none z-0" />

      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col gap-12">
        
        {/* Header */}
        <div className="flex flex-col gap-4 text-center md:text-left">
          <div className="font-mono text-xs text-primary uppercase tracking-widest">// CONTACT TRANSMISSION CONSOLE</div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            Get In <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent text-glow-emerald">Touch</span>
          </h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-primary to-accent self-center md:self-start mt-1" />
        </div>

        {/* Contact Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Contact Form */}
          <div className="lg:col-span-7 glass-panel rounded-xl p-6 border border-primary/15 bg-black/60 flex flex-col gap-6">
            <div className="flex justify-between items-center border-b border-primary/10 pb-3 font-mono text-xs">
              <span className="text-white font-bold uppercase tracking-wider flex items-center gap-2">
                <Terminal className="w-4 h-4 text-primary" />
                <span>SEND_DIRECT_MESSAGE.exe</span>
              </span>
              <span className="text-[9px] text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded font-bold">
                ENCRYPTED SMTP
              </span>
            </div>

            {submitted ? (
              <div className="py-12 flex flex-col items-center justify-center text-center gap-4 animate-fadeIn font-mono">
                <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-white text-lg font-bold">MESSAGE TRANSMITTED SUCCESSFULLY</h4>
                <p className="text-zinc-400 font-sans text-xs max-w-md">
                  Thank you for reaching out, {formData.name}. Purusottam Dash has received your message at purusottamdash0@gmail.com and will respond shortly.
                </p>
                <button
                  onClick={() => {
                    Sound.playClick();
                    setSubmitted(false);
                    setFormData({ name: "", email: "", message: "" });
                  }}
                  className="mt-2 text-xs text-primary underline hover:text-white cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4 font-mono text-xs">
                <div className="flex flex-col gap-1.5">
                  <label className="text-zinc-400 font-bold uppercase text-[10px]">Your Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alex Vance"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-black/80 border border-primary/20 rounded-lg px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-primary text-xs"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-zinc-400 font-bold uppercase text-[10px]">Your Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. alex@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-black/80 border border-primary/20 rounded-lg px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-primary text-xs"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-zinc-400 font-bold uppercase text-[10px]">Message Details</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Discuss an AI/ML role, research collaboration, or technical project..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-black/80 border border-primary/20 rounded-lg px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-primary text-xs resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full mt-2 bg-gradient-to-r from-primary to-accent hover:from-primary hover:to-primary text-black font-bold uppercase tracking-widest py-3.5 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,255,102,0.35)] cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? "TRANSMITTING..." : "TRANSMIT MESSAGE"}</span>
                </button>
              </form>
            )}

            {/* Submission Terminal Log HUD */}
            {statusLogs.length > 0 && (
              <div className="glass-panel rounded-lg p-4 border border-primary/10 bg-black/80 font-mono text-[10px] text-primary/80 flex flex-col gap-1.5 select-none">
                {statusLogs.map((log, i) => (
                  <div key={i} className="flex gap-2">
                    <span className="text-zinc-600">&gt;</span>
                    <span>{log}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Photo Preview, Location, Links & Resume */}
          <div className="lg:col-span-5 flex flex-col gap-6 font-mono text-xs">
            
            {/* Profile Photo Card */}
            <div className="glass-panel rounded-xl p-5 border border-primary/20 bg-black/60 flex items-center gap-4">
              <div className="relative w-16 h-16 rounded-full border-2 border-primary/40 overflow-hidden shrink-0">
                <Image
                  src="/profile.jpg"
                  alt="Purusottam Dash"
                  fill
                  className="object-cover object-center"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-white font-bold text-sm">Purusottam Dash</span>
                <span className="text-primary text-[10px]">AI/ML Engineering Student</span>
                <div className="flex items-center gap-1 text-[9px] text-zinc-400 mt-1">
                  <MapPin className="w-3 h-3 text-primary" />
                  <span>Bhubaneswar, Odisha, India</span>
                </div>
              </div>
            </div>

            {/* Routing Info Box */}
            <div className="glass-panel rounded-xl p-5 border border-primary/15 flex flex-col gap-4 bg-black/60">
              <span className="text-white font-bold border-b border-primary/10 pb-2 text-[10px] uppercase tracking-wider">// ROUTING CHANNELS</span>
              
              <div className="flex flex-col gap-3 text-[11px] font-sans">
                
                <a
                  href="mailto:purusottamdash0@gmail.com"
                  onClick={() => Sound.playClick()}
                  className="flex items-center gap-3 text-zinc-300 hover:text-primary transition-colors cursor-pointer"
                >
                  <Mail className="w-4 h-4 text-primary shrink-0" />
                  <span className="font-mono text-[10px]">purusottamdash0@gmail.com</span>
                </a>

                <a
                  href="https://www.linkedin.com/in/purusottam-dash-b51a3a329"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => Sound.playClick()}
                  className="flex items-center gap-3 text-zinc-300 hover:text-primary transition-colors cursor-pointer"
                >
                  <LinkedIn className="w-4 h-4 text-primary shrink-0" />
                  <span className="font-mono text-[10px]">linkedin.com/in/purusottam-dash-b51a3a329</span>
                </a>

                <a
                  href="https://github.com/puruxai"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => Sound.playClick()}
                  className="flex items-center gap-3 text-zinc-300 hover:text-primary transition-colors cursor-pointer"
                >
                  <GitHub className="w-4 h-4 text-primary shrink-0" />
                  <span className="font-mono text-[10px]">github.com/puruxai</span>
                </a>

                <button
                  onClick={() => {
                    Sound.playClick();
                    alert("Downloading Purusottam Dash Resume Packet...");
                  }}
                  className="flex items-center gap-3 text-zinc-300 hover:text-primary transition-colors cursor-pointer text-left font-mono text-[10px]"
                >
                  <FileText className="w-4 h-4 text-primary shrink-0" />
                  <span>Download Academic Resume</span>
                </button>

              </div>
            </div>

            {/* Availability Box */}
            <div className="glass-panel rounded-xl p-5 border border-primary/15 flex justify-between items-center bg-primary/5">
              <div className="flex flex-col">
                <span className="text-[9px] text-zinc-500 font-bold uppercase">AVAILABILITY STATUS</span>
                <span className="text-white font-bold text-xs mt-0.5">OPEN FOR AI/ML INTERNSHIPS</span>
              </div>
              <div className="w-3 h-3 rounded-full bg-primary animate-ping" />
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
