"use client";

import { useState, useEffect } from "react";
import { Sound } from "@/utils/sound";
import { Volume2, VolumeX, Keyboard, Radio, UserCheck } from "lucide-react";

interface HUDProps {
  onOpenCommandPalette: () => void;
}

export default function HUD({ onOpenCommandPalette }: HUDProps) {
  const [scrollPercent, setScrollPercent] = useState(0);
  const [isMuted, setIsMuted] = useState(true); // Start muted by default to respect browser policies
  const [speechActive, setSpeechActive] = useState(false);

  useEffect(() => {
    // Initial sync of mute state from localstorage (if exists)
    const storedMute = localStorage.getItem("portfolio_muted");
    if (storedMute === "false") {
      // User previously unmuted, we can try to unmute.
      setIsMuted(false);
      Sound.setMute(false);
    } else {
      Sound.setMute(true);
    }

    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollPercent((window.scrollY / docHeight) * 100);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleSound = () => {
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    Sound.setMute(nextMute);
    
    // Play a click confirmation on the newly active sound context
    if (!nextMute) {
      setTimeout(() => {
        Sound.playClick();
      }, 50);
    }
  };

  const triggerVoiceIntro = () => {
    if (!window.speechSynthesis) {
      alert("Text to speech not supported in this browser.");
      return;
    }
    
    if (speechActive) {
      window.speechSynthesis.cancel();
      setSpeechActive(false);
      return;
    }

    setSpeechActive(true);
    Sound.playClick();

    const text = "Hello, and welcome. I am Purusottam Dash, an AI and Machine Learning Engineering Student passionate about building intelligent systems that solve real-world problems through Artificial Intelligence. My expertise includes Machine Learning, Deep Learning, Computer Vision, Generative AI, Python, TensorFlow, PyTorch, FastAPI, and modern AI development. This portfolio showcases my projects, internships, certifications, technical skills, and continuous learning journey. Thank you for visiting my portfolio. I hope you enjoy exploring my work.";
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Select professional male AI voice if available
    const voices = window.speechSynthesis.getVoices();
    const maleVoice = voices.find(
      (v) => v.lang.includes("en") && (v.name.includes("David") || v.name.includes("Male") || v.name.includes("Google") || v.name.includes("Natural"))
    ) || voices.find((v) => v.lang.includes("en"));

    if (maleVoice) utterance.voice = maleVoice;
    
    utterance.rate = 0.95;
    utterance.pitch = 0.95;

    utterance.onend = () => {
      setSpeechActive(false);
    };

    utterance.onerror = () => {
      setSpeechActive(false);
    };

    window.speechSynthesis.speak(utterance);
  };

  // Sync speech state if voices change
  useEffect(() => {
    if (window.speechSynthesis) {
      const handleVoices = () => {
        // Just trigger voice loading
        window.speechSynthesis.getVoices();
      };
      window.speechSynthesis.addEventListener("voiceschanged", handleVoices);
      return () => window.speechSynthesis?.removeEventListener("voiceschanged", handleVoices);
    }
  }, []);

  return (
    <>
      {/* Top scroll progress indicator */}
      <div className="fixed top-0 left-0 w-full h-[2px] bg-zinc-900 z-50">
        <div
          className="h-full bg-gradient-to-r from-primary to-accent shadow-[0_0_8px_#00ff66]"
          style={{ width: `${scrollPercent}%` }}
        />
      </div>

      {/* Floating System HUD Controls */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-40">
        {/* Voice Intro Button */}
        <button
          onClick={triggerVoiceIntro}
          className={`flex items-center justify-center w-12 h-12 rounded-full glass-panel glass-panel-hover border border-primary/20 text-primary transition-all duration-300 relative group ${
            speechActive ? "animate-pulse border-primary shadow-[0_0_10px_rgba(0,255,102,0.4)] text-accent" : ""
          }`}
          title="Voice AI Assistant Intro"
        >
          <UserCheck className="w-5 h-5" />
          <span className="absolute right-14 bg-black/90 border border-primary/20 text-xs px-2.5 py-1 rounded text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
            {speechActive ? "Stop Voice Intro" : "AI Voice Intro"}
          </span>
          {speechActive && (
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full animate-ping" />
          )}
        </button>

        {/* Ambient Synthesizer Hum Toggle */}
        <button
          onClick={toggleSound}
          className={`flex items-center justify-center w-12 h-12 rounded-full glass-panel glass-panel-hover border border-primary/20 text-primary transition-all duration-300 relative group ${
            !isMuted ? "border-primary shadow-[0_0_10px_rgba(0,255,102,0.3)]" : "opacity-60"
          }`}
          title="Toggle Synthesizer Soundscape"
        >
          {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          <span className="absolute right-14 bg-black/90 border border-primary/20 text-xs px-2.5 py-1 rounded text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
            {isMuted ? "Enable Ambient Hum" : "Mute Soundscape"}
          </span>
          {!isMuted && (
            <span className="absolute bottom-1 right-2 flex gap-[2px] items-end h-2 w-3">
              <span className="w-[2px] bg-primary rounded-full animate-pulse h-full" style={{ animationDelay: '0.1s' }} />
              <span className="w-[2px] bg-primary rounded-full animate-pulse h-1/2" style={{ animationDelay: '0.3s' }} />
              <span className="w-[2px] bg-primary rounded-full animate-pulse h-3/4" style={{ animationDelay: '0.5s' }} />
            </span>
          )}
        </button>

        {/* Command Palette Trigger */}
        <button
          onClick={onOpenCommandPalette}
          className="flex items-center justify-center w-12 h-12 rounded-full glass-panel glass-panel-hover border border-primary/20 text-primary transition-all duration-300 relative group"
          title="Open Console Console (Ctrl+K)"
        >
          <Keyboard className="w-5 h-5" />
          <span className="absolute right-14 bg-black/90 border border-primary/20 text-xs px-2.5 py-1 rounded text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
            Command Center (Ctrl+K)
          </span>
        </button>
      </div>

      {/* Floating Status Display (Top Left HUD) */}
      <div className="fixed top-6 left-6 z-40 hidden md:flex items-center gap-4 text-xs font-mono tracking-widest text-primary/60">
        <Radio className="w-3.5 h-3.5 text-primary animate-ping" />
        <div className="flex flex-col">
          <span className="text-[10px] text-zinc-500 font-bold uppercase">SYSTEM STATS</span>
          <span className="text-[11px] text-primary/80 font-bold">CORE ONLINE // 60 FPS</span>
        </div>
      </div>
    </>
  );
}
