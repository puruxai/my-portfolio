"use client";

import { useState, useEffect, useRef } from "react";
import { Sound } from "@/utils/sound";
import { MessageSquare, X, Send, Bot, Terminal, User } from "lucide-react";

interface Message {
  sender: "user" | "ai";
  text: string;
}

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { sender: "ai", text: "Neural Assistant loaded. Ask me anything about Purusottam Dash's engineering background or project stack." }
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

  const quickQuestions = [
    "Core Technical Stack?",
    "Internship Details?",
    "Recent ML Projects?",
    "Is he open to hiring?"
  ];

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    Sound.playClick();
    setMessages((prev) => [...prev, { sender: "user", text }]);
    setInputText("");
    setIsTyping(true);

    // Simulate AI response logic based on query matches
    setTimeout(() => {
      let reply = "";
      const lower = text.toLowerCase();

      if (lower.includes("stack") || lower.includes("skill") || lower.includes("languages")) {
        reply = "Purusottam Dash's primary stack is Python. He builds models using PyTorch, TensorFlow, Scikit-learn, OpenCV, and YOLO, combined with FastAPI and Next.js for web deployment pipelines.";
      } else if (lower.includes("intern") || lower.includes("experience") || lower.includes("work")) {
        reply = "He has completed three technical internships: AI/ML Project Scholar at Edunet Foundation, AI/ML Technical Intern at Infosys Springboard, and Machine Learning Intern at Unified Mentor.";
      } else if (lower.includes("project") || lower.includes("work")) {
        reply = "His major projects are: 1. SwipeX (AI Job Discovery), 2. FitSync (Health Dashboard), 3. Mining impurity Prediction, 4. Smart City Traffic detection (YOLO), and 5. Fire & Smoke Segmentation (YOLOv8-Seg).";
      } else if (lower.includes("hire") || lower.includes("job") || lower.includes("contact")) {
        reply = "Yes! Purusottam Dash is currently looking for AI/ML Engineering opportunities. You can use the Contact section at the bottom of the page or directly send an email via the form.";
      } else {
        reply = "Interesting query. Purusottam Dash is specialized in Computer Vision (YOLO segmentation), Machine Learning prediction pipelines, and developing semantic search architectures. Let me know if you want to inspect a specific project code!";
      }

      // Stream text effect
      setIsTyping(false);
      setMessages((prev) => [...prev, { sender: "ai", text: reply }]);
      Sound.playSuccess();
    }, 1200);
  };

  return (
    <>
      {/* Floating Toggle Icon (Bottom Left, opposite to HUD controls) */}
      <div className="fixed bottom-6 left-6 z-40">
        <button
          onClick={toggleOpen}
          className={`flex items-center justify-center w-12 h-12 rounded-full glass-panel glass-panel-hover border border-primary/20 text-primary transition-all duration-300 relative group ${
            isOpen ? "border-primary rotate-90 shadow-[0_0_15px_rgba(0,255,102,0.4)] text-accent" : ""
          }`}
          title="Open AI Assistant"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
          <span className="absolute left-14 bg-black/90 border border-primary/20 text-xs px-2.5 py-1 rounded text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
            {isOpen ? "Close Terminal" : "AI Assistant Console"}
          </span>
          {!isOpen && (
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full animate-ping" />
          )}
        </button>
      </div>

      {/* Interactive Holographic Chat Widget */}
      {isOpen && (
        <div 
          className="fixed bottom-20 left-6 w-[90%] max-w-sm h-[400px] glass-panel rounded-lg overflow-hidden border border-primary/20 shadow-[0_0_40px_rgba(0,255,102,0.15)] z-40 flex flex-col justify-between font-mono text-[10px]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header console bar */}
          <div className="flex items-center justify-between border-b border-primary/10 px-4 py-2.5 bg-black/40">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-primary" />
              <span className="text-white font-bold tracking-wider">NEURAL_ASSISTANT_V1</span>
            </div>
            <button onClick={toggleOpen} className="text-zinc-500 hover:text-primary transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3.5 bg-black/30">
            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-2.5 max-w-[85%] ${msg.sender === "user" ? "self-end flex-row-reverse" : "self-start"}`}>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 border ${
                  msg.sender === "user" ? "bg-zinc-800 border-zinc-700 text-zinc-300" : "bg-primary/10 border-primary/20 text-primary"
                }`}>
                  {msg.sender === "user" ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
                </div>
                <div className={`p-2.5 rounded leading-relaxed text-[10px] ${
                  msg.sender === "user" ? "bg-zinc-900 border border-zinc-800 text-zinc-300" : "bg-primary/5 border border-primary/10 text-primary"
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex gap-2.5 max-w-[85%] self-start">
                <div className="w-6 h-6 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary animate-pulse">
                  <Bot className="w-3.5 h-3.5" />
                </div>
                <div className="p-2.5 rounded bg-primary/5 border border-primary/10 text-primary animate-pulse">
                  Analyzing database...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions buttons list */}
          <div className="px-4 py-2 border-t border-primary/10 bg-black/40 flex flex-wrap gap-1.5 select-none">
            {quickQuestions.map((q) => (
              <button
                key={q}
                onClick={() => handleSendMessage(q)}
                disabled={isTyping}
                className="bg-zinc-900 border border-zinc-800 hover:border-primary/20 hover:text-primary text-[8px] font-mono px-2 py-1 rounded transition-all cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Footer input form */}
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputText);
            }}
            className="flex items-center border-t border-primary/10 px-4 py-2 bg-black/60"
          >
            <input
              type="text"
              placeholder="Ask a question..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              disabled={isTyping}
              className="w-full bg-transparent border-none text-foreground placeholder-zinc-600 focus:outline-none focus:ring-0 text-[10px] font-mono"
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
