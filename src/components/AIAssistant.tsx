"use client";

import { useState, useEffect, useRef } from "react";
import { Sound } from "@/utils/sound";
import { MessageSquare, X, Send, Bot, Terminal, User, Sparkles, FileText, Download } from "lucide-react";

// Load category-based JSON knowledge bases dynamically
import aboutData from "@/data/knowledge/about.json";
import projectsData from "@/data/knowledge/projects.json";
import skillsData from "@/data/knowledge/skills.json";
import internshipsData from "@/data/knowledge/internships.json";
import certsData from "@/data/knowledge/certifications.json";
import contactData from "@/data/knowledge/contact.json";
import educationData from "@/data/knowledge/education.json";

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
      text: "Hello! I am ChatGPT Me, Purusottam Dash's AI Portfolio Assistant. Ask me anything about his projects, internships, technical skills, certifications, education, or resume!" 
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

  const suggestedQuestions = [
    "Tell me about Purusottam Dash",
    "Tell me about your projects",
    "Tell me about SwipeX",
    "What are your skills?",
    "Tell me about your internships",
    "Show certifications",
    "How can I contact you?",
    "Download Resume"
  ];

  // Dynamic Intent Classification & Isolated Knowledge Retriever
  const retrieveKnowledge = (rawQuery: string): { reply: string; hasResumeLink: boolean } => {
    const q = rawQuery.toLowerCase().trim();
    let hasResumeLink = false;
    const detectedIntents: string[] = [];
    const loadedDocs: string[] = [];

    // Category Keyword Checkers (Strict isolation to prevent 'about' collision in conversational phrases)
    const hasSwipeX = q.includes("swipex");
    const hasFitSync = q.includes("fitsync");
    const hasAQI = q.includes("aqi") || q.includes("air quality");
    const hasTraffic = q.includes("traffic");
    const hasFire = q.includes("fire") || q.includes("smoke");
    const hasProjects = q.includes("project") || q.includes("projects") || q.includes("built") || q.includes("work") || q.includes("portfolio projects");

    const hasSkills = q.includes("skill") || q.includes("skills") || q.includes("tech") || q.includes("technology") || q.includes("technologies") || q.includes("stack") || q.includes("programming") || q.includes("languages") || q.includes("tools");
    const hasInternships = q.includes("intern") || q.includes("internship") || q.includes("internships") || q.includes("experience") || q.includes("infosys") || q.includes("ineubytes") || q.includes("upskill") || q.includes("whizzo");
    const hasCertifications = q.includes("certif") || q.includes("certificate") || q.includes("certifications") || q.includes("credential") || q.includes("license");
    const hasContact = q.includes("contact") || q.includes("reach") || q.includes("email") || q.includes("linkedin") || q.includes("github link") || q.includes("location") || q.includes("phone") || q.includes("hire");
    const hasResume = q.includes("resume") || q.includes("cv") || q.includes("download");
    const hasEducation = q.includes("education") || q.includes("degree") || q.includes("college") || q.includes("university") || q.includes("iter") || q.includes("soa") || q.includes("btech");

    // Specific Project Intents
    if (hasSwipeX) { detectedIntents.push("swipex"); loadedDocs.push("projects.json (SwipeX)"); }
    if (hasFitSync) { detectedIntents.push("fitsync"); loadedDocs.push("projects.json (FitSync)"); }
    if (hasAQI) { detectedIntents.push("aqi"); loadedDocs.push("projects.json (AQI)"); }
    if (hasTraffic) { detectedIntents.push("traffic"); loadedDocs.push("projects.json (Traffic)"); }
    if (hasFire) { detectedIntents.push("fire"); loadedDocs.push("projects.json (Fire)"); }

    if (hasProjects && !hasSwipeX && !hasFitSync && !hasAQI && !hasTraffic && !hasFire) {
      detectedIntents.push("projects");
      loadedDocs.push("projects.json");
    }

    if (hasSkills) { detectedIntents.push("skills"); loadedDocs.push("skills.json"); }
    if (hasInternships) { detectedIntents.push("internships"); loadedDocs.push("internships.json"); }
    if (hasCertifications) { detectedIntents.push("certifications"); loadedDocs.push("certifications.json"); }
    if (hasContact) { detectedIntents.push("contact"); loadedDocs.push("contact.json"); }
    if (hasResume) { detectedIntents.push("resume"); loadedDocs.push("contact.json (Resume)"); }
    if (hasEducation) { detectedIntents.push("education"); loadedDocs.push("education.json"); }

    // Explicit 'About' Intent check ONLY if no specific category matched or if query explicitly asks about Purusottam / yourself
    const isExplicitAboutQuery = q.includes("who is") || q.includes("who are you") || q.includes("purusottam dash") || q.includes("tell me about yourself") || q.includes("about me") || q.includes("bio") || q.includes("background") || q.includes("summary") || q.includes("objective");

    if (isExplicitAboutQuery && (detectedIntents.length === 0 || q === "tell me about purusottam dash" || q === "who is purusottam dash")) {
      detectedIntents.unshift("about");
      loadedDocs.push("about.json", "education.json");
    }

    // Debug logging as requested
    console.log("[ChatGPT Me Debug] Intent detected:", detectedIntents);
    console.log("[ChatGPT Me Debug] Retrieved documents:", loadedDocs);
    console.log("[ChatGPT Me Debug] Prompt sent to model:", rawQuery);

    // Multi-Intent Handler (e.g., "Tell me about yourself and your projects")
    if (detectedIntents.length > 1) {
      const sections: string[] = [];

      detectedIntents.forEach((intent, idx) => {
        if (intent === "about") {
          sections.push(`Section ${idx + 1}: About Me\n${aboutData.name} — ${aboutData.role}\n${aboutData.summary}\nEducation: ${aboutData.degree} at ${aboutData.institution}\nCareer Objective: ${aboutData.objective}`);
        } else if (intent === "projects") {
          const pList = projectsData.projects.map((p, i) => `${i + 1}. ${p.name}: ${p.solution}`).join("\n");
          sections.push(`Section ${idx + 1}: Projects\n${pList}`);
        } else if (intent === "skills") {
          const sList = skillsData.groups.map(g => `• ${g.category}: ${g.items.join(", ")}`).join("\n");
          sections.push(`Section ${idx + 1}: Technical Skills\n${sList}`);
        } else if (intent === "internships") {
          const iList = internshipsData.internships.map((intern, i) => `${i + 1}. ${intern.role} at ${intern.company} (${intern.period})`).join("\n");
          sections.push(`Section ${idx + 1}: Internships\n${iList}`);
        } else if (intent === "certifications") {
          const cList = certsData.groupedByIssuer.map(c => `• ${c.issuer}: ${c.certs.join(", ")}`).join("\n");
          sections.push(`Section ${idx + 1}: Certifications\n${cList}`);
        } else if (intent === "contact") {
          sections.push(`Section ${idx + 1}: Contact Information\nEmail: ${contactData.email} | LinkedIn: ${contactData.linkedin} | GitHub: ${contactData.github}`);
        } else if (intent === "resume") {
          hasResumeLink = true;
          sections.push(`Section ${idx + 1}: Resume\nYou can download Purusottam Dash's official Academic Resume PDF below.`);
        }
      });

      const multiReply = sections.join("\n\n------------------------\n\n");
      console.log("[ChatGPT Me Debug] Model response:", multiReply);
      return { reply: multiReply, hasResumeLink };
    }

    // Single Intent Precise Response (Loads ONLY relevant category)
    if (detectedIntents.length === 1) {
      const intent = detectedIntents[0];

      if (intent === "about") {
        const reply = `Introduce Purusottam Dash:\n\n• Name: ${aboutData.name}\n• Role: ${aboutData.role}\n• Institution: ${aboutData.institution}\n• Timeline: ${aboutData.timeline}\n• Summary: ${aboutData.summary}\n• Career Objective: ${aboutData.objective}\n• Internships: AI Intern at Infosys Springboard & iNeuBytes`;
        console.log("[ChatGPT Me Debug] Model response:", reply);
        return { reply, hasResumeLink: false };
      }

      if (intent === "projects") {
        const pDetails = projectsData.projects.map((p, i) => (
          `${i + 1}. ${p.name} — ${p.tagline}\n   • Purpose: ${p.tagline}\n   • Problem: ${p.problem}\n   • Solution: ${p.solution}\n   • Tech Used: ${p.techStack.join(", ")}\n   • Key Features: ${p.features.join("; ")}`
        )).join("\n\n");

        const reply = `Here are Purusottam Dash's projects:\n\n${pDetails}`;
        console.log("[ChatGPT Me Debug] Model response:", reply);
        return { reply, hasResumeLink: false };
      }

      if (intent === "swipex") {
        const p = projectsData.projects[0];
        const reply = `Project Details — ${p.name}:\n\n• Tagline: ${p.tagline}\n• Problem: ${p.problem}\n• Solution: ${p.solution}\n• Tech Used: ${p.techStack.join(", ")}\n• Features: ${p.features.join("; ")}`;
        console.log("[ChatGPT Me Debug] Model response:", reply);
        return { reply, hasResumeLink: false };
      }

      if (intent === "fitsync") {
        const p = projectsData.projects[1];
        const reply = `Project Details — ${p.name}:\n\n• Tagline: ${p.tagline}\n• Problem: ${p.problem}\n• Solution: ${p.solution}\n• Tech Used: ${p.techStack.join(", ")}\n• Features: ${p.features.join("; ")}`;
        console.log("[ChatGPT Me Debug] Model response:", reply);
        return { reply, hasResumeLink: false };
      }

      if (intent === "aqi") {
        const p = projectsData.projects[2];
        const reply = `Project Details — ${p.name}:\n\n• Tagline: ${p.tagline}\n• Problem: ${p.problem}\n• Solution: ${p.solution}\n• Tech Used: ${p.techStack.join(", ")}\n• Features: ${p.features.join("; ")}`;
        console.log("[ChatGPT Me Debug] Model response:", reply);
        return { reply, hasResumeLink: false };
      }

      if (intent === "skills") {
        const sDetails = skillsData.groups.map((g) => (
          `• ${g.category}:\n  ${g.items.join(", ")}`
        )).join("\n\n");

        const reply = `Here are Purusottam Dash's technical skills grouped by category:\n\n${sDetails}`;
        console.log("[ChatGPT Me Debug] Model response:", reply);
        return { reply, hasResumeLink: false };
      }

      if (intent === "internships") {
        const iDetails = internshipsData.internships.map((intern, i) => (
          `${i + 1}. ${intern.role} — ${intern.company} (${intern.period})\n   • Key Highlights: ${intern.highlights.join(" ")}`
        )).join("\n\n");

        const reply = `Here is Purusottam Dash's internship experience:\n\n${iDetails}`;
        console.log("[ChatGPT Me Debug] Model response:", reply);
        return { reply, hasResumeLink: false };
      }

      if (intent === "certifications") {
        const cDetails = certsData.groupedByIssuer.map((c) => (
          `• ${c.issuer}:\n  - ${c.certs.join("\n  - ")}`
        )).join("\n\n");

        const reply = `Here are Purusottam Dash's certifications grouped by issuer:\n\n${cDetails}`;
        console.log("[ChatGPT Me Debug] Model response:", reply);
        return { reply, hasResumeLink: false };
      }

      if (intent === "contact") {
        hasResumeLink = true;
        const reply = `Here is Purusottam Dash's contact information:\n\n• Name: ${contactData.name}\n• Email: ${contactData.email}\n• Phone: ${contactData.phone}\n• Location: ${contactData.location}\n• LinkedIn: ${contactData.linkedin}\n• GitHub: ${contactData.github}\n• Resume PDF: Available via the download link below.`;
        console.log("[ChatGPT Me Debug] Model response:", reply);
        return { reply, hasResumeLink };
      }

      if (intent === "resume") {
        hasResumeLink = true;
        const reply = `You can download Purusottam Dash's official Academic Resume PDF directly using the download button below.`;
        console.log("[ChatGPT Me Debug] Model response:", reply);
        return { reply, hasResumeLink };
      }

      if (intent === "education") {
        const reply = `Education Background:\n\n• Degree: ${educationData.degree}\n• Institution: ${educationData.institution}\n• Timeline: ${educationData.timeline}\n• Location: ${educationData.location}\n• Core Coursework: ${educationData.keyCourses.join(", ")}`;
        console.log("[ChatGPT Me Debug] Model response:", reply);
        return { reply, hasResumeLink: false };
      }
    }

    // Exact fallback as required by user
    const fallbackReply = "I'm sorry, I couldn't find that information in my portfolio.";
    console.log("[ChatGPT Me Debug] Model response (Fallback):", fallbackReply);
    return { reply: fallbackReply, hasResumeLink: false };
  };

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    Sound.playClick();
    setMessages((prev) => [...prev, { sender: "user", text }]);
    setInputText("");
    setIsTyping(true);

    setTimeout(() => {
      const { reply, hasResumeLink } = retrieveKnowledge(text);

      setIsTyping(false);
      setMessages((prev) => [...prev, { sender: "ai", text: reply, hasResumeLink }]);
      Sound.playSuccess();
    }, 600);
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
          className="fixed bottom-20 left-6 w-[92%] max-w-md h-[480px] glass-panel rounded-2xl overflow-hidden border border-primary/30 shadow-[0_0_50px_rgba(0,255,102,0.2)] z-40 flex flex-col justify-between font-mono text-xs bg-black/90 backdrop-blur-2xl"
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
                  Analyzing portfolio knowledge...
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
