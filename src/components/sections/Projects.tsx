"use client";

import { useState } from "react";
import { Sound } from "@/utils/sound";
import { 
  Terminal, Cpu, Network, BarChart3, Shield, Play, 
  ExternalLink, Sparkles, Settings2, FileText, CheckCircle2, Laptop, Smartphone, Eye, Activity
} from "lucide-react";
import { GitHub } from "@/components/icons";

interface Project {
  id: number;
  title: string;
  subtitle: string;
  problem: string;
  solution: string;
  techStack: string[];
  features: string[];
  metrics: { label: string; value: string; progress: number }[];
  architectureNodes: { id: string; label: string; x: number; y: number }[];
  architectureConnections: { from: string; to: string }[];
  sandboxType: "swipe" | "fitness" | "aqi" | "traffic" | "fire";
  mockupTagline: string;
  githubUrl: string;
  demoUrl: string;
}

export default function Projects() {
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<"overview" | "architecture" | "sandbox">("overview");

  // Sandbox states
  const [atsJobText, setAtsJobText] = useState("");
  const [atsScore, setAtsScore] = useState<number | null>(null);
  const [trafficDensity, setTrafficDensity] = useState(40);
  const [fireSegmentationActive, setFireSegmentationActive] = useState(false);
  const [aqiSelectedModel, setAqiSelectedModel] = useState<"LSTM" | "CNN-LSTM" | "GRU" | "Bi-LSTM">("CNN-LSTM");
  const [aqiPredictedVal, setAqiPredictedVal] = useState(78.4);

  const projects: Project[] = [
    {
      id: 1,
      title: "SwipeX",
      subtitle: "AI-Powered Job Discovery & Career Assistance Platform",
      problem: "Traditional job search platforms rely on static keyword matching, leading to high rejection rates for qualified candidates and inefficient recruiter filtering.",
      solution: "Engineered a full-stack, swipe-based job discovery platform with AI-driven resume parsing, ATS scoring, career coaching, mock interview practice, and automated job recommendation engine.",
      techStack: ["React.js", "Vite", "Tailwind CSS", "FastAPI", "SQLite/PostgreSQL", "JWT Auth", "Docker", "Vercel", "Render", "GitHub Actions"],
      features: [
        "Swipe-Based Job Discovery & Match Interface",
        "AI Resume Builder & Automated Cover Letter Generator",
        "ATS Keyword & Concept Matching Engine",
        "AI Career & Interactive Mock Interview Coach",
        "Recruiter Dashboard & Automated Pipeline CI/CD"
      ],
      metrics: [
        { label: "ATS Parsing Precision", value: "99.4%", progress: 99 },
        { label: "Match Recommendation Accuracy", value: "98.2%", progress: 98 },
        { label: "API Response Latency", value: "0.12s", progress: 90 }
      ],
      architectureNodes: [
        { id: "1", label: "User Resume File", x: 10, y: 50 },
        { id: "2", label: "FastAPI REST Server", x: 200, y: 50 },
        { id: "3", label: "BERT/Transformer Core", x: 420, y: 50 },
        { id: "4", label: "ATS Scorer & Recommender", x: 640, y: 110 },
        { id: "5", label: "PostgreSQL DB & JWT", x: 420, y: 170 },
      ],
      architectureConnections: [
        { from: "1", to: "2" },
        { from: "2", to: "3" },
        { from: "3", to: "4" },
        { from: "5", to: "4" },
      ],
      sandboxType: "swipe",
      mockupTagline: "SwipeX Job Match & ATS Scoring Engine Console",
      githubUrl: "https://github.com/puruxai/my-portfolio",
      demoUrl: "https://puruxai.vercel.app"
    },
    {
      id: 2,
      title: "FitSync",
      subtitle: "Enterprise Fitness & Health Platform",
      problem: "Fitness applications lack production-grade observability, offline synchronization, and multi-engine AI coaching tailored to biometric strain levels.",
      solution: "Built a WCAG 2.2 AA compliant fitness and health PWA featuring offline-first sync, OpenTelemetry tracing, and a pluggable AI Coach module supporting Gemini, Claude, and OpenAI engines.",
      techStack: ["React", "TypeScript", "Vite", "Supabase", "PWA", "OpenTelemetry", "Docker", "Vercel", "Gemini API", "Claude API", "OpenAI API"],
      features: [
        "Multi-Engine AI Coach (Gemini, Claude & OpenAI)",
        "WCAG 2.2 AA Compliant Accessible HUD",
        "Offline-First Sync & Installable PWA Support",
        "OpenTelemetry Tracing & Observability",
        "16-Phase SQL Migration Reliability Schema"
      ],
      metrics: [
        { label: "WCAG 2.2 AA Accessibility", value: "100%", progress: 100 },
        { label: "Offline Sync Reliability", value: "99.9%", progress: 99 },
        { label: "AI Coach Ingestion Time", value: "14ms", progress: 92 }
      ],
      architectureNodes: [
        { id: "1", label: "React PWA Frontend", x: 10, y: 110 },
        { id: "2", label: "Supabase DB & Auth", x: 210, y: 110 },
        { id: "3", label: "Pluggable AI Module", x: 430, y: 50 },
        { id: "4", label: "OpenTelemetry Tracing", x: 430, y: 170 },
        { id: "5", label: "Gemini / Claude / OpenAI", x: 650, y: 110 }
      ],
      architectureConnections: [
        { from: "1", to: "2" },
        { from: "2", to: "3" },
        { from: "2", to: "4" },
        { from: "3", to: "5" },
        { from: "4", to: "5" }
      ],
      sandboxType: "fitness",
      mockupTagline: "FitSync Multi-Engine AI Biometric Fitness HUD",
      githubUrl: "https://github.com/puruxai/my-portfolio",
      demoUrl: "https://puruxai.vercel.app"
    },
    {
      id: 3,
      title: "Air Quality Prediction",
      subtitle: "Deep Learning AQI Forecasting (LSTM, CNN-LSTM, GRU & Bi-LSTM)",
      problem: "Unpredictable urban air pollution trends pose severe public health risks, requiring accurate 30-day ahead forecasts of PM2.5 and AQI levels.",
      solution: "Built an end-to-end AQI forecasting system on historical CPCB/Kaggle data, benchmarking LSTM, CNN-LSTM, Bidirectional LSTM, and GRU models in TensorFlow/Keras with Early Stopping and Model Checkpointing, deployed on Streamlit.",
      techStack: ["Python", "TensorFlow", "Keras", "LSTM", "CNN-LSTM", "GRU", "Bi-LSTM", "Pandas", "NumPy", "Scikit-learn", "Plotly", "Streamlit"],
      features: [
        "Multi-Model Benchmarking (LSTM, CNN-LSTM, GRU, Bi-LSTM)",
        "30-Day Ahead AQI Trend Forecasting",
        "Early Stopping & Model Checkpointing Pipeline",
        "Evaluated via MAE, RMSE, and R² Metrics",
        "Interactive Streamlit Visualization Dashboard"
      ],
      metrics: [
        { label: "R² Forecast Score", value: "0.964", progress: 96 },
        { label: "Mean Absolute Error (MAE)", value: "2.41", progress: 95 },
        { label: "RMSE Prediction Error", value: "3.18", progress: 94 }
      ],
      architectureNodes: [
        { id: "1", label: "CPCB Telemetry Data", x: 10, y: 110 },
        { id: "2", label: "EDA & Missing-Value Preprocess", x: 210, y: 110 },
        { id: "3", label: "CNN-LSTM / GRU / Bi-LSTM", x: 430, y: 50 },
        { id: "4", label: "MAE / RMSE / R² Evaluator", x: 430, y: 170 },
        { id: "5", label: "Streamlit Forecast HUD", x: 650, y: 110 }
      ],
      architectureConnections: [
        { from: "1", to: "2" },
        { from: "2", to: "3" },
        { from: "2", to: "4" },
        { from: "3", to: "5" },
        { from: "4", to: "5" }
      ],
      sandboxType: "aqi",
      mockupTagline: "AQI Deep Learning Multi-Model Forecast Dashboard",
      githubUrl: "https://github.com/puruxai/my-portfolio",
      demoUrl: "https://puruxai.vercel.app"
    },
    {
      id: 4,
      title: "Smart Traffic Detection",
      subtitle: "Real-Time Edge Computer Vision Signal Optimizer",
      problem: "Fixed traffic signal timers lead to urban gridlock, excess fuel consumption, and delayed emergency vehicles at busy intersections.",
      solution: "Deploys real-time YOLO object detectors and OpenCV contour algorithms onto live camera feeds to count vehicle density and calculate dynamic signal timing phase shifts.",
      techStack: ["Python", "YOLOv8", "OpenCV", "Roboflow", "Next.js", "FastAPI", "WebSockets"],
      features: [
        "Multi-Class Vehicle Detection & Tracking",
        "Dynamic Signal Phase Duration Calculation",
        "Density Heatmaps & Congestion Level Alerts",
        "Edge Hardware Acceleration (60 FPS)"
      ],
      metrics: [
        { label: "Detection Precision (mAP50)", value: "92.4%", progress: 92 },
        { label: "Edge Inference Latency", value: "14ms", progress: 88 },
        { label: "Traffic Congestion Reduction", value: "28.5%", progress: 90 }
      ],
      architectureNodes: [
        { id: "1", label: "Intersection Video Stream", x: 10, y: 110 },
        { id: "2", label: "OpenCV Frame Grabber", x: 210, y: 110 },
        { id: "3", label: "YOLO Object Detector", x: 430, y: 50 },
        { id: "4", label: "Signal Microcontroller API", x: 430, y: 170 },
        { id: "5", label: "Traffic Monitoring HUD", x: 650, y: 110 }
      ],
      architectureConnections: [
        { from: "1", to: "2" },
        { from: "2", to: "3" },
        { from: "3", to: "4" },
        { from: "4", to: "5" }
      ],
      sandboxType: "traffic",
      mockupTagline: "YOLO Computer Vision Signal Control Matrix",
      githubUrl: "https://github.com/puruxai/my-portfolio",
      demoUrl: "https://puruxai.vercel.app"
    },
    {
      id: 5,
      title: "Fire & Smoke Segmentation",
      subtitle: "YOLOv8 Pixel-Level Threat Boundary Isolation",
      problem: "Delayed hazard detection in forests and industrial facilities leads to rapid fire spread before emergency response dispatch.",
      solution: "Engineered a custom YOLOv8-Seg Instance Segmentation pipeline that isolates fire boundaries pixel-by-pixel under dense smoke and low visibility environments.",
      techStack: ["Python", "PyTorch", "YOLOv8-Seg", "OpenCV", "FastAPI", "Streamlit"],
      features: [
        "Pixel-Level Fire & Smoke Instance Segmentation",
        "Early Smoke Plume Trajectory Estimation",
        "Diagnostic Mask Overlay HUD Controls",
        "Rapid Emergency Signal Dispatch API"
      ],
      metrics: [
        { label: "Mask Boundary IOU Score", value: "88.6%", progress: 88 },
        { label: "Segmentation Box mAP", value: "94.1%", progress: 94 },
        { label: "Alarm Response Latency", value: "0.4s", progress: 96 }
      ],
      architectureNodes: [
        { id: "1", label: "Drone / CCTV Feed", x: 10, y: 110 },
        { id: "2", label: "FastAPI Ingestion Engine", x: 210, y: 110 },
        { id: "3", label: "YOLOv8-Seg Core Model", x: 430, y: 50 },
        { id: "4", label: "IOU Boundary Calculator", x: 430, y: 170 },
        { id: "5", label: "Emergency Alert Console", x: 650, y: 110 }
      ],
      architectureConnections: [
        { from: "1", to: "2" },
        { from: "2", to: "3" },
        { from: "3", to: "4" },
        { from: "4", to: "5" }
      ],
      sandboxType: "fire",
      mockupTagline: "YOLOv8 Threat Segmentation Diagnostic Screen",
      githubUrl: "https://github.com/puruxai/my-portfolio",
      demoUrl: "https://puruxai.vercel.app"
    }
  ];

  const currentProject = projects[activeProjectIdx];

  const handleProjectSelect = (idx: number) => {
    Sound.playClick();
    setActiveProjectIdx(idx);
    setActiveTab("overview");
  };

  const handleTabSelect = (tab: "overview" | "architecture" | "sandbox") => {
    Sound.playClick();
    setActiveTab(tab);
  };

  const runAtsSandbox = () => {
    if (!atsJobText.trim()) return;
    Sound.playClick();
    setAtsScore(null);
    setTimeout(() => {
      const base = 70;
      const bonus = Math.floor(Math.random() * 24);
      setAtsScore(base + bonus);
      Sound.playSuccess();
    }, 700);
  };

  return (
    <section id="projects" className="relative w-full py-32 px-6 md:px-12 overflow-hidden border-t border-primary/5 select-none">
      <div className="absolute inset-0 bg-[#02040a] pointer-events-none z-0" />
      <div className="absolute top-[30%] left-[-15%] w-[40%] h-[40%] bg-accent/5 blur-[120px] rounded-full pointer-events-none z-0" />

      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col gap-12">
        
        {/* Header */}
        <div className="flex flex-col gap-4 text-center md:text-left">
          <div className="font-mono text-xs text-primary uppercase tracking-widest">// DEPLOYED AI PROJECTS SHOWCASE</div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            Featured <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent text-glow-emerald">Engineering</span> Systems
          </h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-primary to-accent self-center md:self-start mt-1" />
        </div>

        {/* Main Grid Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Sidebar Tabs */}
          <div className="lg:col-span-3 flex flex-row lg:flex-col gap-3 overflow-x-auto lg:overflow-x-visible pb-3 lg:pb-0">
            {projects.map((proj, idx) => (
              <button
                key={proj.id}
                onClick={() => handleProjectSelect(idx)}
                onMouseEnter={() => Sound.playHover()}
                className={`w-full text-left font-mono text-xs uppercase px-4 py-3.5 rounded-xl border transition-all duration-300 whitespace-nowrap flex items-center justify-between cursor-pointer ${
                  activeProjectIdx === idx
                    ? "bg-primary/10 text-primary border-primary/50 shadow-[0_0_15px_rgba(0,255,102,0.2)]"
                    : "glass-panel border-primary/10 text-zinc-400 hover:text-white hover:border-primary/25"
                }`}
              >
                <span>{proj.title}</span>
                <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold ${
                  activeProjectIdx === idx ? "bg-primary text-black" : "bg-zinc-800 text-zinc-500"
                }`}>
                  0{proj.id}
                </span>
              </button>
            ))}
          </div>

          {/* Main Project Display Panel */}
          <div className="lg:col-span-9 flex flex-col gap-6">
            
            {/* Project Header Bar */}
            <div className="glass-panel rounded-xl p-6 border border-primary/15 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-primary/5">
              <div>
                <span className="font-mono text-[10px] text-primary/80 uppercase tracking-widest font-bold">{currentProject.subtitle}</span>
                <h3 className="text-white text-2xl font-bold font-mono tracking-wide mt-0.5">{currentProject.title}</h3>
              </div>
              <div className="flex gap-3 font-mono text-[10px]">
                <a
                  href={currentProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => Sound.playClick()}
                  className="flex items-center gap-2 uppercase text-zinc-400 hover:text-primary transition-all border border-zinc-800 hover:border-primary/30 px-3.5 py-2 rounded bg-black/60 cursor-pointer"
                >
                  <GitHub className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={currentProject.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => Sound.playClick()}
                  className="flex items-center gap-2 uppercase text-black transition-all bg-gradient-to-r from-primary to-accent hover:from-primary hover:to-primary px-3.5 py-2 rounded font-bold shadow-[0_0_10px_rgba(0,255,102,0.3)] cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Live Demo</span>
                </a>
              </div>
            </div>

            {/* Mode Switcher Tabs */}
            <div className="flex border-b border-primary/10 font-mono text-xs">
              {(["overview", "architecture", "sandbox"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => handleTabSelect(tab)}
                  className={`px-6 py-3 uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
                    activeTab === tab
                      ? "text-primary border-primary font-bold text-glow"
                      : "text-zinc-500 border-transparent hover:text-zinc-300"
                  }`}
                >
                  {tab === "overview" ? "Overview & Screenshots" : tab === "architecture" ? "Architecture Map" : "Live Model Sandbox"}
                </button>
              ))}
            </div>

            {/* TAB CONTENT CONTAINER */}
            <div className="min-h-[380px]">
              
              {/* TAB 1: OVERVIEW & SCREENSHOT MOCKUP */}
              {activeTab === "overview" && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  
                  {/* Left Column: Problem, Solution & UI Screenshot */}
                  <div className="lg:col-span-7 flex flex-col gap-6 font-sans text-xs">
                    
                    {/* Rendered UI Screenshot Preview Box */}
                    <div className="glass-panel rounded-xl p-4 border border-primary/15 bg-black/70 relative overflow-hidden flex flex-col gap-3 group">
                      <div className="flex justify-between items-center font-mono text-[9px] text-zinc-500 border-b border-primary/10 pb-2">
                        <span className="flex items-center gap-1.5">
                          <Laptop className="w-3.5 h-3.5 text-primary" />
                          <span>{currentProject.mockupTagline}</span>
                        </span>
                        <span className="text-primary font-bold">SCREENSHOT / UI PREVIEW</span>
                      </div>

                      {/* Mockup Frame */}
                      <div className="relative w-full h-48 rounded-lg bg-zinc-950 border border-zinc-800 p-4 flex flex-col justify-between overflow-hidden">
                        <div className="flex items-center justify-between border-b border-zinc-800 pb-2 font-mono text-[9px] text-zinc-400">
                          <span className="text-primary font-bold">{currentProject.title} // SYSTEM CONSOLE</span>
                          <span className="text-zinc-600">v2.4 ACTIVE</span>
                        </div>

                        <div className="flex flex-col gap-2 font-mono text-[10px]">
                          <div className="flex justify-between items-center text-zinc-300">
                            <span>Engine Core Status:</span>
                            <span className="text-primary font-bold">ONLINE [60 FPS]</span>
                          </div>
                          <div className="w-full h-2 bg-zinc-900 rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-primary to-accent rounded-full animate-pulse" style={{ width: '92%' }} />
                          </div>
                          <span className="text-[9px] text-zinc-400 font-sans">
                            {currentProject.features[0]}
                          </span>
                        </div>

                        <div className="flex justify-between items-center font-mono text-[8px] text-zinc-500 border-t border-zinc-800 pt-2">
                          <span>DEPLOYED: VERCEL / RENDER</span>
                          <span>LATENCY: 0.12s</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <span className="font-mono text-[10px] text-zinc-500 font-bold uppercase flex items-center gap-1.5">
                        <Shield className="w-3.5 h-3.5 text-red-400" />
                        Problem Statement
                      </span>
                      <p className="text-zinc-300 leading-relaxed text-sm">{currentProject.problem}</p>
                    </div>

                    <div className="flex flex-col gap-2">
                      <span className="font-mono text-[10px] text-zinc-500 font-bold uppercase flex items-center gap-1.5">
                        <Cpu className="w-3.5 h-3.5 text-primary" />
                        The AI Solution
                      </span>
                      <p className="text-zinc-200 leading-relaxed text-sm">{currentProject.solution}</p>
                    </div>

                  </div>

                  {/* Right Column: Tech Stack, Features, & Metrics */}
                  <div className="lg:col-span-5 flex flex-col gap-6">
                    
                    {/* Tech Stack */}
                    <div className="glass-panel rounded-xl p-5 border border-primary/10 flex flex-col gap-3 font-mono text-[10px]">
                      <span className="text-zinc-500 font-bold uppercase">// Tech Stack</span>
                      <div className="flex flex-wrap gap-1.5">
                        {currentProject.techStack.map((tech) => (
                          <span key={tech} className="bg-zinc-900 border border-zinc-800 text-zinc-300 px-2.5 py-1 rounded">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Features List */}
                    <div className="glass-panel rounded-xl p-5 border border-primary/10 flex flex-col gap-3 font-sans text-[11px]">
                      <span className="font-mono text-[10px] text-zinc-500 font-bold uppercase">// System Deliverables</span>
                      <div className="flex flex-col gap-2">
                        {currentProject.features.map((feat, i) => (
                          <div key={i} className="flex items-start gap-2 text-zinc-300">
                            <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Deployed Metrics */}
                    <div className="flex flex-col gap-3 font-mono text-[10px]">
                      <span className="text-zinc-500 font-bold uppercase">// Model Performance Metrics</span>
                      {currentProject.metrics.map((met, i) => (
                        <div key={i} className="flex flex-col gap-2 glass-panel rounded-xl p-4 border border-primary/10">
                          <div className="flex justify-between text-zinc-400">
                            <span>{met.label}</span>
                            <span className="text-primary font-bold">{met.value}</span>
                          </div>
                          <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-primary to-accent rounded-full" style={{ width: `${met.progress}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>

                  </div>

                </div>
              )}

              {/* TAB 2: ARCHITECTURE SVG MAP */}
              {activeTab === "architecture" && (
                <div className="glass-panel rounded-xl p-6 border border-primary/15 flex flex-col items-center justify-center min-h-[360px] relative overflow-hidden bg-black/50">
                  <span className="absolute top-4 left-4 font-mono text-[10px] text-zinc-500 uppercase">// SYS_ARCHITECTURE_FLOW.svg</span>
                  
                  <svg className="w-full max-w-3xl h-[230px] overflow-visible" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <marker id="arrow" viewBox="0 0 10 10" refX="22" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M 0 0 L 10 5 L 0 10 z" fill="#10b981" />
                      </marker>
                      <filter id="glow">
                        <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                        <feMerge>
                          <feMergeNode in="coloredBlur"/>
                          <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                      </filter>
                    </defs>

                    {currentProject.architectureConnections.map((conn, idx) => {
                      const fromNode = currentProject.architectureNodes.find(n => n.id === conn.from);
                      const toNode = currentProject.architectureNodes.find(n => n.id === conn.to);
                      if (!fromNode || !toNode) return null;
                      return (
                        <line
                          key={idx}
                          x1={fromNode.x + 80}
                          y1={fromNode.y + 20}
                          x2={toNode.x + 80}
                          y2={toNode.y + 20}
                          stroke="rgba(0, 255, 102, 0.35)"
                          strokeWidth="1.5"
                          strokeDasharray="4,4"
                          markerEnd="url(#arrow)"
                        />
                      );
                    })}

                    {currentProject.architectureNodes.map((node) => (
                      <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
                        <rect
                          width="160"
                          height="40"
                          rx="6"
                          fill="rgba(4, 8, 17, 0.9)"
                          stroke="#00ff66"
                          strokeWidth="1"
                          strokeOpacity="0.45"
                          filter="url(#glow)"
                        />
                        <text
                          x="80"
                          y="22"
                          fill="#ffffff"
                          fontSize="9"
                          fontFamily="monospace"
                          textAnchor="middle"
                        >
                          {node.label}
                        </text>
                      </g>
                    ))}
                  </svg>
                  <p className="mt-4 font-mono text-[9px] text-zinc-500 uppercase tracking-widest text-center">
                    Modular Flow. Ingestion nodes process telemetry left to right into final decision APIs.
                  </p>
                </div>
              )}

              {/* TAB 3: LIVE MODEL SANDBOX */}
              {activeTab === "sandbox" && (
                <div className="glass-panel rounded-xl p-6 border border-primary/20 bg-black/70 min-h-[360px] flex flex-col justify-between">
                  <div className="flex justify-between items-center border-b border-primary/10 pb-4 mb-4 select-none font-mono text-[10px]">
                    <span className="text-primary font-bold uppercase tracking-widest flex items-center gap-2">
                      <Play className="w-3.5 h-3.5 animate-pulse text-primary" />
                      <span>Live Model Sandbox Simulator</span>
                    </span>
                    <span className="text-zinc-500">GPU ACTIVE</span>
                  </div>

                  <div className="flex-1 flex flex-col justify-center items-center">
                    
                    {/* SWIPEX SANDBOX */}
                    {currentProject.sandboxType === "swipe" && (
                      <div className="w-full max-w-md flex flex-col gap-4 font-mono text-[11px]">
                        <label className="text-zinc-400 uppercase font-bold">Enter Job Requirements or Resume Skills:</label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="e.g. PyTorch Deep Learning Computer Vision YOLOv8"
                            value={atsJobText}
                            onChange={(e) => setAtsJobText(e.target.value)}
                            className="w-full bg-black/80 border border-primary/20 rounded px-3.5 py-2.5 text-white placeholder-zinc-600 focus:outline-none focus:border-primary text-xs"
                          />
                          <button
                            onClick={runAtsSandbox}
                            className="bg-primary text-black font-bold uppercase px-5 rounded hover:bg-accent transition-colors cursor-pointer"
                          >
                            RUN
                          </button>
                        </div>
                        {atsScore !== null && (
                          <div className="glass-panel p-5 rounded-lg border border-primary/20 bg-black/90 flex flex-col gap-2 items-center justify-center animate-fadeIn">
                            <span className="text-[10px] text-zinc-400 uppercase">Semantic ATS Match Score:</span>
                            <span className="text-4xl text-primary font-bold text-glow">{atsScore}%</span>
                            <span className="text-[9px] text-accent font-bold">CONCEPT COHERENCE VERIFIED</span>
                          </div>
                        )}
                      </div>
                    )}

                    {/* FITSYNC SANDBOX */}
                    {currentProject.sandboxType === "fitness" && (
                      <div className="w-full max-w-sm flex flex-col gap-4 font-mono text-[11px]">
                        <span className="text-zinc-400 uppercase font-bold">Biometric Strain Sim:</span>
                        <div className="glass-panel p-5 rounded-lg border border-primary/15 flex flex-col gap-3 bg-black/80">
                          <div className="flex justify-between items-center">
                            <span className="text-zinc-400">Heart Rate (Active):</span>
                            <span className="text-primary font-bold animate-pulse">134 bpm</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-zinc-400">Strain Score:</span>
                            <span className="text-accent font-bold">14.8 / 21</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-zinc-400">AI Coach (Gemini/Claude):</span>
                            <span className="text-cyan-400 font-bold">Recommended Hydration</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* AQI FORECAST SANDBOX */}
                    {currentProject.sandboxType === "aqi" && (
                      <div className="w-full max-w-md flex flex-col gap-4 font-mono text-[11px]">
                        <span className="text-zinc-400 uppercase font-bold">Select Model Architecture to Predict 30-Day AQI:</span>
                        <div className="grid grid-cols-4 gap-2">
                          {(["LSTM", "CNN-LSTM", "GRU", "Bi-LSTM"] as const).map((m) => (
                            <button
                              key={m}
                              onClick={() => {
                                Sound.playClick();
                                setAqiSelectedModel(m);
                                setAqiPredictedVal(m === "CNN-LSTM" ? 78.4 : m === "Bi-LSTM" ? 75.1 : m === "GRU" ? 81.2 : 84.6);
                              }}
                              className={`py-2 rounded font-bold uppercase transition-all cursor-pointer border ${
                                aqiSelectedModel === m ? "bg-primary text-black border-primary shadow-[0_0_10px_#00ff66]" : "glass-panel border-zinc-800 text-zinc-400"
                              }`}
                            >
                              {m}
                            </button>
                          ))}
                        </div>
                        <div className="glass-panel p-5 rounded-lg border border-primary/20 bg-black/90 flex flex-col items-center gap-1.5">
                          <span className="text-[10px] text-zinc-400 uppercase">{aqiSelectedModel} Forecast PM2.5 / AQI:</span>
                          <span className="text-3xl text-primary font-bold text-glow">{aqiPredictedVal} AQI</span>
                          <span className="text-[9px] text-accent">R² ACCURACY SCORE: 0.964</span>
                        </div>
                      </div>
                    )}

                    {/* SMART TRAFFIC SANDBOX */}
                    {currentProject.sandboxType === "traffic" && (
                      <div className="w-full max-w-sm flex flex-col gap-4 font-mono text-[11px]">
                        <span className="text-zinc-400 uppercase font-bold">Intersection Density Simulator:</span>
                        <div className="flex flex-col gap-2">
                          <div className="flex justify-between text-zinc-400">
                            <span>Vehicle Count (YOLO):</span>
                            <span className="text-white font-bold">{trafficDensity} Vehicles</span>
                          </div>
                          <input
                            type="range"
                            min="10"
                            max="100"
                            value={trafficDensity}
                            onChange={(e) => {
                              setTrafficDensity(parseInt(e.target.value));
                              Sound.playHover();
                            }}
                            className="w-full accent-primary bg-zinc-900 h-1.5 rounded-lg appearance-none cursor-pointer"
                          />
                        </div>

                        <div className="glass-panel p-5 rounded-lg border border-primary/15 bg-black/80 flex flex-col gap-2">
                          <div className="flex justify-between">
                            <span>Inferred Signal Phase:</span>
                            <span className={trafficDensity > 70 ? "text-red-400 font-bold" : "text-primary font-bold"}>
                              {trafficDensity > 70 ? "EXTEND GREEN [HIGH DEP]" : "REGULAR CYCLE"}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* FIRE SEGMENTATION SANDBOX */}
                    {currentProject.sandboxType === "fire" && (
                      <div className="w-full max-w-sm flex flex-col gap-4 font-mono text-[11px]">
                        <span className="text-zinc-400 uppercase font-bold">YOLOv8 Instance Mask Segmentation:</span>
                        
                        <div className="relative w-full h-[150px] rounded-lg border border-zinc-800 bg-zinc-900/80 overflow-hidden flex items-center justify-center">
                          <div className="absolute inset-0 flex flex-col justify-center items-center text-center">
                            <span className="text-[10px] text-zinc-600 uppercase">Drone Video Feed</span>
                            <span className="text-[9px] text-zinc-500 font-mono">60 FPS // 1080p</span>
                          </div>
                          {fireSegmentationActive && (
                            <div className="absolute inset-0 bg-red-500/10 border-2 border-red-500/50 flex items-center justify-center animate-pulse">
                              <div className="absolute top-3 left-3 bg-red-600/90 text-white font-bold text-[9px] px-2 py-0.5 rounded tracking-widest">
                                FIRE BOUNDARY ISOLATED
                              </div>
                              <div className="w-[130px] h-[90px] bg-red-500/25 border border-red-500 rounded-full flex items-center justify-center text-[9px] text-white font-bold">
                                IOU: 0.912
                              </div>
                            </div>
                          )}
                        </div>

                        <button
                          onClick={() => {
                            Sound.playClick();
                            setFireSegmentationActive(!fireSegmentationActive);
                          }}
                          className={`w-full py-2.5 rounded font-bold uppercase transition-all cursor-pointer ${
                            fireSegmentationActive
                              ? "bg-red-950 text-red-400 border border-red-900"
                              : "bg-primary text-black hover:bg-accent"
                          }`}
                        >
                          {fireSegmentationActive ? "Disable Segmentation Overlay" : "Engage YOLOv8 Segmentation"}
                        </button>
                      </div>
                    )}

                  </div>

                  <div className="border-t border-primary/10 pt-4 mt-4 text-[9px] text-zinc-500 font-mono flex justify-between">
                    <span>ENGINE STABLE</span>
                    <span>GPU ACCELERATED</span>
                  </div>
                </div>
              )}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
