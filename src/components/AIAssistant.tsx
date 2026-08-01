"use client";

import { useState, useEffect, useRef } from "react";
import { Sound } from "@/utils/sound";
import { MessageSquare, X, Send, Bot, Terminal, User, Sparkles, FileText, Download } from "lucide-react";

interface Message {
  sender: "user" | "ai";
  text: string;
  hasResumeLink?: boolean;
}

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { 
      sender: "ai", 
      text: "Hello! I am ChatGPT Me, Purusottam Dash's AI Portfolio Assistant. Ask me anything about his projects, internships, technical skills, certifications, or resume!" 
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const toggleOpen = () => {
    Sound.playClick();
    Sound.playSweep();
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  // User requested suggested questions
  const suggestedQuestions = [
    "Who is Purusottam Dash?",
    "Tell me about your projects.",
    "Tell me about SwipeX.",
    "What AI technologies do you know?",
    "Show your internships.",
    "Show your certifications.",
    "How can I contact you?",
    "Can I download your resume?"
  ];

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    Sound.playClick();
    setMessages((prev) => [...prev, { sender: "user", text }]);
    setInputText("");
    setIsTyping(true);

    setTimeout(() => {
      let reply = "";
      let hasResumeLink = false;
      const q = text.toLowerCase();

      if (q.includes("who is") || q.includes("purusottam") || q.includes("about")) {
        reply = "Purusottam Dash is an AI/ML Engineering student at ITER, Siksha 'O' Anusandhan (SOA) University, Bhubaneswar (Sept 2024 – Sept 2028). He specializes in Machine Learning, Deep Learning, Computer Vision (YOLOv8), Time-Series Forecasters (LSTM/GRU), and Full-Stack AI development.";
      } else if (q.includes("swipex")) {
        reply = "SwipeX is an AI-Powered Job Discovery & Career Assistance Platform built with React, Vite, FastAPI, PostgreSQL/SQLite, JWT, and Docker. It features swipe-based job matching, AI resume parsing, ATS scoring, and recruiter analytics.";
      } else if (q.includes("project")) {
        reply = "Purusottam's top projects are:\n1. SwipeX — AI Job Discovery Platform\n2. FitSync — Enterprise Fitness & Health PWA\n3. Air Quality Prediction — LSTM, CNN-LSTM & GRU forecast model\n4. Smart City Traffic Detection — YOLO object detection\n5. Fire & Smoke Segmentation — Custom YOLOv8-Seg model";
      } else if (q.includes("tech") || q.includes("skill") || q.includes("know")) {
        reply = "Purusottam's tech stack includes Python, SQL, TensorFlow, Keras, PyTorch, Scikit-learn, YOLOv8, OpenCV, FastAPI, React.js, Vite, Tailwind CSS, Docker, Streamlit, Git/GitHub, and CI/CD pipelines.";
      } else if (q.includes("intern")) {
        reply = "Purusottam has completed 4 internships:\n1. Infosys Springboard — AI Intern (Mar 2026 – Present)\n2. iNeuBytes — AI Intern (Jul 2026 – Present)\n3. upSkill Campus — Data Science & ML Summer Intern (Jun 2026 – Jul 2026)\n4. Whizzo Infotech — Python Developer Intern (Sept 2024 – Nov 2024)";
      } else if (q.includes("certif")) {
        reply = "He holds 35+ accredited certifications across top global platforms, including Anthropic AI Fluency, Google AI Essentials, OpenAI Applied AI, Infosys Deep Learning & Computer Vision 101, Deloitte Data Analytics, Tata GenAI Analytics, and Walmart Software Engineering.";
      } else if (q.includes("contact") || q.includes("reach") || q.includes("email")) {
        reply = "You can contact Purusottam directly via email at purusottamdash0@gmail.com, or connect on LinkedIn (linkedin.com/in/purusottam-dash-b51a3a329) and GitHub (github.com/puruxai). He is located in Bhubaneswar, Odisha, India.";
      } else if (q.includes("resume") || q.includes("cv") || q.includes("download")) {
        reply = "Yes! You can download Purusottam Dash's official Academic Resume PDF directly below or using the 'Download Resume' buttons in the navbar and hero section.";
        hasResumeLink = true;
      } else {
        reply = "Purusottam Dash is a dedicated AI/ML engineer skilled in Python, PyTorch, TensorFlow, YOLOv8 computer vision, and FastAPI AI web services. Feel free to ask about his projects, certifications, internships, or contact details!";
      }

      setIsTyping(false);
      setMessages((prev) => [...prev, { sender: "ai", text: reply, hasResumeLink }]);
      Sound.playSuccess();
    }, 900);
  };

  return (
    <>
      {/* Floating ChatGPT Me Trigger Button */}
      <div className="fixed bottom-6 left-6 z-40">
        <button
          onClick={toggleOpen}
          className={`flex items-center gap-2.5 px-4 py-3 rounded-full glass-panel glass-panel-hover border border-primary/30 text-primary transition-all duration-300 relative group bg-black/80 shadow-[0_0_20px_rgba(0,255,102,0.25)] ${
            isOpen ? "border-primary shadow-[0_0_30px_rgba(0,255,102,0.5)] text-accent" : ""
          }`}
          title="ChatGPT Me - AI Assistant"
        >
          <Bot className="w-5 h-5 text-primary group-hover:rotate-12 transition-transform duration-300" />
          <span className="font-mono text-xs font-bold tracking-wider text-white">
            ChatGPT <span className="text-primary font-bold text-glow">Me</span>
          </span>
          <span className="w-2 h-2 bg-primary rounded-full animate-ping" />
        </button>
      </div>

      {/* Holographic Chat Console Modal */}
      {isOpen && (
        <div 
          className="fixed bottom-20 left-6 w-[92%] max-w-md h-[460px] glass-panel rounded-2xl overflow-hidden border border-primary/30 shadow-[0_0_50px_rgba(0,255,102,0.2)] z-40 flex flex-col justify-between font-mono text-xs bg-black/90 backdrop-blur-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header bar */}
          <div className="flex items-center justify-between border-b border-primary/20 px-4 py-3 bg-black/60 z-10">
            <div className="flex items-center gap-2">
              <Bot className="w-4 h-4 text-primary" />
              <span className="text-white font-bold tracking-wider text-xs">ChatGPT Me // Purusottam AI Knowledge</span>
            </div>
            <button onClick={toggleOpen} className="text-zinc-500 hover:text-primary transition-colors cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3.5 bg-black/40">
            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-2.5 max-w-[88%] ${msg.sender === "user" ? "self-end flex-row-reverse" : "self-start"}`}>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 border ${
                  msg.sender === "user" ? "bg-zinc-800 border-zinc-700 text-zinc-300" : "bg-primary/10 border-primary/30 text-primary"
                }`}>
                  {msg.sender === "user" ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
                </div>
                <div className={`p-3 rounded-xl leading-relaxed text-xs whitespace-pre-line ${
                  msg.sender === "user" ? "bg-zinc-900 border border-zinc-800 text-zinc-200" : "bg-primary/10 border border-primary/20 text-primary/95"
                }`}>
                  {msg.text}
                  {msg.hasResumeLink && (
                    <div className="mt-3 pt-2 border-t border-primary/20">
                      <a
                        href="/assets/resume/Purusottam_Dash_Resume.pdf"
                        download="Purusottam_Dash_Resume.pdf"
                        onClick={() => Sound.playClick()}
                        className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary text-black font-bold rounded-lg text-[10px] uppercase tracking-widest hover:brightness-110 transition-all cursor-pointer shadow-[0_0_12px_#00ff66]"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download PDF Resume</span>
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex gap-2.5 max-w-[85%] self-start">
                <div className="w-6 h-6 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary animate-pulse">
                  <Bot className="w-3.5 h-3.5" />
                </div>
                <div className="p-3 rounded-xl bg-primary/5 border border-primary/10 text-primary animate-pulse">
                  Thinking...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Questions Grid */}
          <div className="px-3 py-2 border-t border-primary/15 bg-black/60 flex flex-wrap gap-1.5 select-none max-h-28 overflow-y-auto">
            {suggestedQuestions.map((q) => (
              <button
                key={q}
                onClick={() => handleSendMessage(q)}
                disabled={isTyping}
                className="bg-zinc-900/90 border border-zinc-800 hover:border-primary/40 hover:text-primary text-[9px] font-mono px-2.5 py-1 rounded-lg transition-all cursor-pointer text-zinc-400"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputText);
            }}
            className="flex items-center border-t border-primary/15 px-4 py-2.5 bg-black/80"
          >
            <input
              type="text"
              placeholder="Ask ChatGPT Me anything..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              disabled={isTyping}
              className="w-full bg-transparent border-none text-white placeholder-zinc-500 focus:outline-none focus:ring-0 text-xs font-mono"
            />
            <button
              type="submit"
              disabled={isTyping || !inputText.trim()}
              className="text-primary disabled:text-zinc-600 hover:text-accent transition-colors ml-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}
    </>
  );
}
