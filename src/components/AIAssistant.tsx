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
    "What skills do you have?",
    "Tell me about your internships",
    "Show your certifications",
    "How can I contact you?",
    "Can I download your resume?"
  ];

  // Robust Intent Classification & Knowledge Retrieval System
  const processQuery = (rawQuery: string): { reply: string; hasResumeLink: boolean } => {
    const q = rawQuery.toLowerCase().trim();
    let hasResumeLink = false;

    // Detect matching intents
    const detectedIntents: string[] = [];

    const isAbout = q.includes("who is") || q.includes("purusottam") || q.includes("about") || q.includes("bio") || q.includes("yourself") || q.includes("background") || q.includes("objective");
    const isProjects = q.includes("project") || q.includes("projects") || q.includes("built") || q.includes("work") || q.includes("portfolio projects");
    const isSwipeX = q.includes("swipex");
    const isFitSync = q.includes("fitsync");
    const isAQI = q.includes("aqi") || q.includes("air quality");
    const isTraffic = q.includes("traffic");
    const isFire = q.includes("fire") || q.includes("smoke");
    const isSkills = q.includes("skill") || q.includes("skills") || q.includes("tech") || q.includes("technology") || q.includes("technologies") || q.includes("stack") || q.includes("programming") || q.includes("languages") || q.includes("tools");
    const isInternships = q.includes("intern") || q.includes("internship") || q.includes("internships") || q.includes("experience") || q.includes("infosys") || q.includes("ineubytes") || q.includes("upskill") || q.includes("whizzo");
    const isCertifications = q.includes("certif") || q.includes("certificate") || q.includes("certifications") || q.includes("credential") || q.includes("license");
    const isContact = q.includes("contact") || q.includes("reach") || q.includes("email") || q.includes("linkedin") || q.includes("github link") || q.includes("location") || q.includes("phone") || q.includes("hire");
    const isResume = q.includes("resume") || q.includes("cv") || q.includes("download");
    const isEducation = q.includes("education") || q.includes("degree") || q.includes("college") || q.includes("university") || q.includes("iter") || q.includes("soa") || q.includes("btech");

    if (isSwipeX) detectedIntents.push("swipex");
    if (isFitSync) detectedIntents.push("fitsync");
    if (isAQI) detectedIntents.push("aqi");
    if (isTraffic) detectedIntents.push("traffic");
    if (isFire) detectedIntents.push("fire");

    if (isAbout && !isProjects) detectedIntents.push("about");
    if (isProjects && !isSwipeX && !isFitSync && !isAQI && !isTraffic && !isFire) detectedIntents.push("projects");
    if (isSkills) detectedIntents.push("skills");
    if (isInternships) detectedIntents.push("internships");
    if (isCertifications) detectedIntents.push("certifications");
    if (isContact) detectedIntents.push("contact");
    if (isResume) detectedIntents.push("resume");
    if (isEducation && !isAbout) detectedIntents.push("education");

    // Multi-intent formatting if user asks multiple questions in one prompt
    if (detectedIntents.length > 1) {
      const sections: string[] = [];

      detectedIntents.forEach((intent, idx) => {
        if (intent === "about") {
          sections.push(`Section ${idx + 1}: About Me\nPurusottam Dash is a B.Tech Computer Science & Engineering (AI & ML) student at ITER, SOA University, Bhubaneswar. He specializes in Machine Learning, Deep Learning, Computer Vision, and full-stack AI applications.`);
        } else if (intent === "projects") {
          sections.push(`Section ${idx + 1}: Projects\nPurusottam has built 5 major AI systems: SwipeX (AI Job Discovery), FitSync (Enterprise Health PWA), Air Quality Forecast (LSTM/GRU), Smart City Traffic Detection (YOLO), and Fire & Smoke Segmentation (YOLOv8-Seg).`);
        } else if (intent === "skills") {
          sections.push(`Section ${idx + 1}: Skills\nCore languages: Python, SQL. Frameworks & ML: PyTorch, TensorFlow, Keras, YOLOv8, OpenCV, FastAPI, React.js, Docker.`);
        } else if (intent === "internships") {
          sections.push(`Section ${idx + 1}: Internships\nCurrently AI Intern at Infosys Springboard & iNeuBytes. Completed internships at upSkill Campus & Whizzo Infotech.`);
        } else if (intent === "certifications") {
          sections.push(`Section ${idx + 1}: Certifications\nHolds 35+ accredited certificates across Google, OpenAI, Anthropic, IBM, Oracle, Microsoft, and Infosys.`);
        } else if (intent === "contact") {
          sections.push(`Section ${idx + 1}: Contact Information\nEmail: purusottamdash0@gmail.com | LinkedIn: linkedin.com/in/purusottam-dash-b51a3a329 | GitHub: github.com/puruxai`);
        } else if (intent === "resume") {
          hasResumeLink = true;
          sections.push(`Section ${idx + 1}: Resume\nYou can download his official Academic Resume PDF below.`);
        }
      });

      return { reply: sections.join("\n\n"), hasResumeLink };
    }

    // Single intent precise responses
    if (detectedIntents.length === 1) {
      const intent = detectedIntents[0];

      if (intent === "about") {
        return {
          reply: `Purusottam Dash is an AI/ML Engineering student at Institute of Technical Education & Research (ITER), Siksha 'O' Anusandhan (SOA) University, Bhubaneswar (Sept 2024 – Sept 2028 Expected).\n\nBackground & Focus:\nHe specializes in building scalable deep learning models, computer vision pipelines, time-series forecasting, and full-stack AI web platforms.\n\nCurrent Internships:\nArtificial Intelligence Intern at Infosys Springboard and iNeuBytes.\n\nCareer Objective:\nSeeking an AI/ML or Data Science internship to build scalable, data-driven products.`,
          hasResumeLink: false
        };
      }

      if (intent === "projects") {
        return {
          reply: `Here are Purusottam Dash's major technical projects:\n\n1. SwipeX — AI-Powered Job Discovery Platform\n• Problem: Inefficient job hunting & manual resume screening.\n• Solution: Swipe-based matching with AI resume parsing & ATS scoring.\n• Tech: React.js, Vite, FastAPI, PostgreSQL/SQLite, JWT, Docker.\n• Features: Swipe interface, ATS score calculator, recruiter & applicant dashboards.\n\n2. FitSync — Enterprise Fitness & Health Platform\n• Problem: Offline usability & WCAG compliance in health apps.\n• Solution: WCAG 2.2 AA compliant PWA with offline sync & multi-LLM AI Coach.\n• Tech: React, TypeScript, Supabase, Gemini/Claude/OpenAI APIs, OpenTelemetry.\n• Features: Offline sync, AI diet/workout planner, reliability metrics.\n\n3. Air Quality Prediction Using Deep Learning\n• Problem: Atmospheric pollution forecasting.\n• Solution: Benchmarked LSTM, CNN-LSTM, Bidirectional LSTM & GRU models on CPCB data.\n• Tech: Python, TensorFlow/Keras, Pandas, NumPy, Streamlit.\n• Features: 30-day forecast dashboard evaluated via MAE, RMSE, and R².\n\n4. Smart Traffic Detection System\n• Problem: Urban traffic congestion monitoring.\n• Solution: YOLO object detection analyzing live vehicle count and traffic density.\n• Tech: YOLO, OpenCV, Python.\n\n5. Fire & Smoke Segmentation\n• Problem: Early industrial fire hazard detection.\n• Solution: Custom YOLOv8-Seg model trained for real-time pixel-wise fire & smoke segmentation.\n• Tech: YOLOv8-Seg, Roboflow, OpenCV, Python.`,
          hasResumeLink: false
        };
      }

      if (intent === "swipex") {
        return {
          reply: `SwipeX Details:\n• Purpose: AI-Powered Job Discovery & Career Assistance Platform\n• Problem: Slow traditional job portals and lack of instant ATS feedback.\n• Solution: Swipe-based job discovery with AI resume parsing & ATS recommendation engine.\n• Tech Stack: React.js, Vite, Tailwind CSS, FastAPI, SQLite/PostgreSQL, JWT, Docker.\n• Key Features: Dual applicant/recruiter dashboards, REST APIs, CI/CD automated deployments.`,
          hasResumeLink: false
        };
      }

      if (intent === "skills") {
        return {
          reply: `Here are Purusottam Dash's technical skills grouped by domain:\n\n• Programming Languages:\n  Python, SQL\n\n• AI / ML & Deep Learning:\n  TensorFlow, PyTorch, Keras, Scikit-learn, CNNs, RNNs/LSTM/GRU, Bidirectional LSTM, Autoencoders, GANs, Transformers\n\n• Computer Vision:\n  YOLOv8, YOLOv8-Seg, OpenCV, Roboflow, Image Segmentation, Object Detection Pipelines\n\n• Web Development & Deployment:\n  FastAPI, React.js, Vite, Tailwind CSS, Streamlit, RESTful APIs, JWT Auth, Docker, Vercel, Render\n\n• Databases:\n  SQLite, PostgreSQL, Supabase\n\n• Tools & Practices:\n  Git/GitHub, CI/CD (GitHub Actions), Jupyter, Google Colab, VS Code, Software Lifecycle`,
          hasResumeLink: false
        };
      }

      if (intent === "internships") {
        return {
          reply: `Here is Purusottam Dash's internship experience:\n\n1. Artificial Intelligence Intern — Infosys Springboard (Mar 2026 – Present)\n• Building and evaluating AI/ML models in Python covering data preprocessing, feature engineering, and performance optimization on real-world use cases.\n\n2. Artificial Intelligence Intern — iNeuBytes Technology & Services (Jul 2026 – Present)\n• Applying machine learning and deep learning concepts to practical problems including model evaluation and documentation.\n\n3. Data Science & ML Summer Intern — upSkill Campus (Jun 2026 – Jul 2026)\n• Completed hands-on training on real-world ML applications with weekly assessed project work.\n\n4. Python Development Intern — Whizzo Infotech (Sept 2024 – Nov 2024)\n• Strengthened core programming and problem-solving skills through applied Python modules.`,
          hasResumeLink: false
        };
      }

      if (intent === "certifications") {
        return {
          reply: `Here are Purusottam Dash's 35+ accredited certifications grouped by issuer:\n\n• Anthropic Academy:\n  - AI Fluency: Framework & Foundations\n\n• Google & OpenAI:\n  - Google AI Essentials & Applied AI Foundations\n\n• Infosys Springboard:\n  - Deep Learning for Developers\n  - Computer Vision 101\n\n• Forage Job Simulations:\n  - Deloitte Australia: Data Analytics\n  - Tata: GenAI Powered Data Analytics\n  - Walmart USA: Advanced Software Engineering\n\n• IBM, Oracle, Microsoft & Others:\n  - Cloud Infrastructure, AI Foundations, and Software Engineering Credentials`,
          hasResumeLink: false
        };
      }

      if (intent === "contact") {
        hasResumeLink = true;
        return {
          reply: `Here is how you can contact Purusottam Dash:\n\n• Email: purusottamdash0@gmail.com\n• LinkedIn: linkedin.com/in/purusottam-dash-b51a3a329\n• GitHub: github.com/puruxai\n• Location: Bhubaneswar, Odisha, India\n• Resume: Click the download button below to download the official Academic Resume PDF.`,
          hasResumeLink
        };
      }

      if (intent === "resume") {
        hasResumeLink = true;
        return {
          reply: `You can download Purusottam Dash's official Academic Resume PDF directly using the button below or via the navbar and hero section.`,
          hasResumeLink
        };
      }

      if (intent === "education") {
        return {
          reply: `Education Details:\n• Degree: B.Tech in Computer Science & Engineering (AI & ML)\n• Institution: Institute of Technical Education & Research (ITER), Siksha 'O' Anusandhan (SOA) University, Bhubaneswar\n• Timeline: Sept 2024 – Sept 2028 (Expected)`,
          hasResumeLink: false
        };
      }
    }

    // Exact Fallback as requested by user
    return {
      reply: "I'm sorry, I couldn't find that information in my portfolio. You can ask about Purusottam Dash's projects, skills, internships, certifications, education, contact info, or resume.",
      hasResumeLink: false
    };
  };

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    Sound.playClick();
    setMessages((prev) => [...prev, { sender: "user", text }]);
    setInputText("");
    setIsTyping(true);

    setTimeout(() => {
      const { reply, hasResumeLink } = processQuery(text);

      setIsTyping(false);
      setMessages((prev) => [...prev, { sender: "ai", text: reply, hasResumeLink }]);
      Sound.playSuccess();
    }, 700);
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
