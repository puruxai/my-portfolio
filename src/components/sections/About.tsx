"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Sound } from "@/utils/sound";
import { 
  Terminal, Sparkles, Cpu, Award, BookOpen, GraduationCap, Calendar, MapPin, CheckCircle2,
  Play, Pause, RotateCcw, Volume2, VolumeX, Radio, ShieldCheck, Activity, Brain
} from "lucide-react";

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  // Exact 200-word professional narrative using ONLY real portfolio data
  const sentences = [
    "Hi, I'm Purusottam Dash, a B.Tech Computer Science and Engineering (AI & ML) student at ITER, Siksha 'O' Anusandhan (SOA) University, Bhubaneswar.",
    "I specialize in building intelligent, scalable systems across machine learning, deep learning, computer vision, generative AI, and full-stack AI development.",
    "Currently, I serve as an Artificial Intelligence Intern at Infosys Springboard and iNeuBytes, where I engineer end-to-end ML lifecycles from data preprocessing to model deployment using Python, TensorFlow, PyTorch, and SQL.",
    "My technical portfolio includes production-ready solutions like SwipeX, an AI-powered job discovery platform built with FastAPI and React; FitSync, a WCAG-compliant enterprise fitness app; custom YOLOv8 computer vision models for fire and smoke segmentation; and air quality forecasting using LSTM and GRU architectures.",
    "Backed by 35+ accredited certifications from Google, OpenAI, Anthropic, IBM, Oracle, and Microsoft, I am driven to translate complex AI algorithms into high-impact, real-world products."
  ];

  // Female Voice Narration & Audio Sync state
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [activeSentenceIdx, setActiveSentenceIdx] = useState<number | null>(null);
  const [autoPlayed, setAutoPlayed] = useState(false);

  // Female Voice Narration Controller
  const playFemaleVoice = (startFromBeginning = false) => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;

    if (isMuted) return;

    if (!startFromBeginning && isSpeaking && !isPaused) {
      window.speechSynthesis.pause();
      setIsPaused(true);
      return;
    }

    if (!startFromBeginning && isPaused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
      return;
    }

    window.speechSynthesis.cancel();
    setIsSpeaking(true);
    setIsPaused(false);
    Sound.playClick();

    let sentenceIdx = startFromBeginning ? 0 : 0;

    const speakSentence = () => {
      if (sentenceIdx >= sentences.length) {
        setIsSpeaking(false);
        setIsPaused(false);
        setActiveSentenceIdx(null);
        Sound.playSuccess();
        return;
      }

      setActiveSentenceIdx(sentenceIdx);

      const utterance = new SpeechSynthesisUtterance(sentences[sentenceIdx]);
      
      // Dedicated Female AI Voice Selection
      const voices = window.speechSynthesis.getVoices();
      const femaleVoice = voices.find(
        (v) => v.lang.includes("en") && (
          v.name.includes("Female") || 
          v.name.includes("Zira") || 
          v.name.includes("Samantha") || 
          v.name.includes("Victoria") || 
          v.name.includes("Google US English") || 
          v.name.includes("Karen") ||
          v.name.includes("Siri")
        )
      ) || voices.find((v) => v.lang.includes("en"));

      if (femaleVoice) utterance.voice = femaleVoice;

      utterance.rate = 0.95;
      utterance.pitch = 1.05; // Natural female pitch

      utterance.onend = () => {
        sentenceIdx++;
        setTimeout(speakSentence, 300);
      };

      utterance.onerror = () => {
        setIsSpeaking(false);
        setIsPaused(false);
        setActiveSentenceIdx(null);
      };

      window.speechSynthesis.speak(utterance);
    };

    speakSentence();
  };

  const pauseVoice = () => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      if (isSpeaking && !isPaused) {
        window.speechSynthesis.pause();
        setIsPaused(true);
      }
    }
  };

  const replayVoice = () => {
    playFemaleVoice(true);
  };

  const toggleMute = () => {
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    if (nextMute && typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      setIsPaused(false);
      setActiveSentenceIdx(null);
    }
    Sound.playClick();
  };

  // Scroll observer auto-trigger (only once after user scroll interaction)
  useEffect(() => {
    if (autoPlayed) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !autoPlayed) {
            setAutoPlayed(true);
            // Delay voice slightly for smooth entrance
            setTimeout(() => {
              playFemaleVoice(true);
            }, 600);
          }
        });
      },
      { threshold: 0.4 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [autoPlayed]);

  // Mouse tilt movement for 3D card
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);

    cardRef.current.style.transform = `perspective(1000px) rotateY(${x * 4}deg) rotateX(${-y * 4}deg) translate3d(0px, 0px, 0px)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = `perspective(1000px) rotateY(0deg) rotateX(0deg) translate3d(0px, 0px, 0px)`;
  };

  return (
    <section ref={sectionRef} id="about" className="py-24 relative overflow-hidden select-none">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-primary/10 border border-primary/25 rounded-full font-mono text-[10px] text-primary uppercase tracking-widest shadow-[0_0_15px_rgba(0,255,102,0.2)]">
            <Brain className="w-3.5 h-3.5" />
            <span>EXECUTIVE SUMMARY // ABOUT ME</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Engineering <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Intelligence</span>
          </h2>
          <p className="max-w-xl text-xs sm:text-sm text-zinc-400 font-mono">
            // High-impact AI solutions, deep learning models, and computer vision pipelines
          </p>
        </div>

        {/* Main 3D Holographic About Panel */}
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="w-full glass-panel rounded-3xl p-8 sm:p-10 border border-primary/30 shadow-[0_0_50px_rgba(0,255,102,0.18)] bg-black/75 backdrop-blur-2xl relative transition-transform duration-300 ease-out flex flex-col gap-8 animate-[float_6s_ease-in-out_infinite]"
        >
          {/* Holographic Laser Scan Line */}
          <div className="absolute inset-0 hologram-scanline rounded-3xl pointer-events-none z-20 opacity-50" />
          <div className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent z-20 shadow-[0_0_20px_#00ff66] animate-[grid-move_3s_ease-in-out_infinite_alternate]" />

          {/* Panel Header & Female Voice Assistant HUD Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-primary/20 pb-5 font-mono text-xs z-10">
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border border-primary/40 bg-primary/10 flex items-center justify-center text-primary shadow-[0_0_12px_rgba(0,255,102,0.3)]">
                <Cpu className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-white font-bold tracking-wider text-sm">FEMALE AI VOICE ASSISTANT</span>
                <span className="text-[10px] text-primary flex items-center gap-1.5">
                  <Radio className="w-3 h-3 text-primary animate-ping" />
                  <span>{isSpeaking ? (isPaused ? "NARRATION PAUSED" : "SYNCHRONIZED VOICE ACTIVE") : "READY FOR SPEECH"}</span>
                </span>
              </div>
            </div>

            {/* Voice Controls: Play, Pause, Replay, Mute */}
            <div className="flex items-center gap-2">
              
              {/* Play / Pause Toggle */}
              <button
                onClick={() => playFemaleVoice(false)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl border font-mono text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  isSpeaking && !isPaused
                    ? "bg-primary text-black font-bold border-primary shadow-[0_0_15px_#00ff66]"
                    : "bg-primary/10 text-primary border-primary/30 hover:border-primary/60"
                }`}
                title={isSpeaking ? (isPaused ? "Resume Narration" : "Pause Narration") : "Play Narration"}
              >
                {isSpeaking && !isPaused ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isSpeaking ? (isPaused ? "Resume" : "Pause") : "Play Voice"}</span>
              </button>

              {/* Replay */}
              <button
                onClick={replayVoice}
                className="p-2 rounded-xl bg-zinc-900/90 border border-primary/25 text-zinc-300 hover:text-primary hover:border-primary/60 transition-colors cursor-pointer"
                title="Replay Narration from Start"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              {/* Mute / Unmute */}
              <button
                onClick={toggleMute}
                className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                  isMuted 
                    ? "bg-red-950/60 border-red-500/40 text-red-400" 
                    : "bg-zinc-900/90 border-primary/25 text-zinc-300 hover:text-primary hover:border-primary/60"
                }`}
                title={isMuted ? "Unmute Voice" : "Mute Voice"}
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>

            </div>

          </div>

          {/* About Narrative Text with Real-Time Sentence Highlighting */}
          <div className="flex flex-col gap-4 font-sans text-sm sm:text-base leading-relaxed z-10">
            {sentences.map((sentence, idx) => {
              const isActive = activeSentenceIdx === idx;
              return (
                <p
                  key={idx}
                  className={`transition-all duration-300 p-2 rounded-xl ${
                    isActive
                      ? "text-primary font-bold text-glow bg-primary/10 border-l-4 border-primary pl-4 shadow-[0_0_20px_rgba(0,255,102,0.25)]"
                      : "text-zinc-300 hover:text-white"
                  }`}
                >
                  {sentence}
                </p>
              );
            })}
          </div>

          {/* Education & Internship Telemetry Subgrid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-primary/15 pt-6 font-mono text-xs z-10">
            
            {/* ITER SOA Education Box */}
            <div className="glass-panel p-4 rounded-xl border border-primary/20 bg-black/60 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-primary font-bold">
                <GraduationCap className="w-4 h-4" />
                <span>EDUCATION</span>
              </div>
              <p className="text-white font-bold text-sm">B.Tech, CSE (AI & ML)</p>
              <p className="text-zinc-400 text-[11px]">Institute of Technical Education & Research (ITER), SOA University</p>
              <div className="flex justify-between items-center text-[10px] text-zinc-500 pt-1">
                <span>SEPT 2024 – SEPT 2028</span>
                <span className="text-primary">BHUBANESWAR, INDIA</span>
              </div>
            </div>

            {/* Active Internships Box */}
            <div className="glass-panel p-4 rounded-xl border border-primary/20 bg-black/60 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-accent font-bold">
                <Award className="w-4 h-4" />
                <span>ACTIVE INTERNSHIPS</span>
              </div>
              <p className="text-white font-bold text-sm">AI Intern — Infosys Springboard & iNEUBYTES</p>
              <p className="text-zinc-400 text-[11px]">ML Lifecycle, Computer Vision & Data Preprocessing</p>
              <div className="flex justify-between items-center text-[10px] text-zinc-500 pt-1">
                <span>35+ CERTIFICATIONS</span>
                <span className="text-accent font-bold">4 INTERNSHIPS</span>
              </div>
            </div>

          </div>

          {/* Footer Verification Badge */}
          <div className="flex flex-wrap items-center justify-between font-mono text-[10px] text-zinc-500 border-t border-primary/10 pt-4 z-10">
            <span className="flex items-center gap-2 text-zinc-400">
              <ShieldCheck className="w-4 h-4 text-primary" />
              <span>VERIFIED APPLICANT // PURUSOTTAM DASH</span>
            </span>
            <span className="text-primary">SYSTEM READY // 60 FPS</span>
          </div>

        </div>

      </div>
    </section>
  );
}
