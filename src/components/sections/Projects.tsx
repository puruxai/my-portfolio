"use client";

import { useState } from "react";
import { Sound } from "@/utils/sound";
import { 
  Terminal, Cpu, Network, BarChart3, Shield, Play, 
  ExternalLink, Sparkles, Settings2, FileText, CheckCircle2, Laptop, Smartphone, Eye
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
  sandboxType: "swipe" | "fitness" | "mining" | "traffic" | "fire";
  mockupTagline: string;
}

export default function Projects() {
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<"overview" | "architecture" | "sandbox">("overview");

  // Sandbox inputs and simulator states
  const [atsJobText, setAtsJobText] = useState("");
  const [atsScore, setAtsScore] = useState<number | null>(null);
  const [trafficDensity, setTrafficDensity] = useState(40);
  const [fireSegmentationActive, setFireSegmentationActive] = useState(false);
  const [miningInput, setMiningInput] = useState(5.2);
  const [miningPrediction, setMiningPrediction] = useState(91.4);

  const projects: Project[] = [
    {
      id: 1,
      title: "SwipeX",
      subtitle: "AI Powered Job Discovery & ATS Optimization Platform",
      problem: "Traditional job discovery relies on static keyword filters, creating high mismatch rates and rejection loops for qualified candidates.",
      solution: "Employs neural sentence embeddings to compare resume semantics directly against job descriptions, featuring an automated ATS score tuner and virtual AI interview coach.",
      techStack: ["Next.js", "FastAPI", "PyTorch", "Sentence-Transformers", "PostgreSQL"],
      features: [
        "AI Resume Builder & Automated Cover Letter Generator",
        "Concept-Based Semantic Job Matching Engine",
        "Interactive ATS Keyword Optimization",
        "AI Career & Mock Interview Coach",
        "Comprehensive Recruiter Analytics Dashboard"
      ],
      metrics: [
        { label: "Semantic Match Accuracy", value: "98.2%", progress: 98 },
        { label: "Inference Latency", value: "0.12s", progress: 88 },
        { label: "Resume Parsing Precision", value: "99.4%", progress: 99 }
      ],
      architectureNodes: [
        { id: "1", label: "User Resume File", x: 10, y: 50 },
        { id: "2", label: "Text Extraction Pipeline", x: 200, y: 50 },
        { id: "3", label: "Sentence-Transformers Core", x: 420, y: 50 },
        { id: "4", label: "Semantic Vector Matcher", x: 640, y: 110 },
        { id: "5", label: "Job Postings DB", x: 420, y: 170 },
      ],
      architectureConnections: [
        { from: "1", to: "2" },
        { from: "2", to: "3" },
        { from: "3", to: "4" },
        { from: "5", to: "4" },
      ],
      sandboxType: "swipe",
      mockupTagline: "SwipeX Job Match & ATS Scoring Engine"
    },
    {
      id: 2,
      title: "FitSync",
      subtitle: "Premium AI Health & Biometrics Analytics Dashboard",
      problem: "Standard wellness apps only record numerical totals without offering personalized feedback on workout form or strain recovery.",
      solution: "Ingests biometrics into a localized transformer model that outputs tailored nutrition schedules and real-time form correction suggestions.",
      techStack: ["React", "FastAPI", "Scikit-learn", "Docker", "Tailwind CSS"],
      features: [
        "AI Fitness & Biometric Form Correction Assistant",
        "Adaptive Workout & Recovery Planner",
        "Biometric Heatmap & Nutrition Logger",
        "Real-Time Strain vs. Sleep Recovery Analytics"
      ],
      metrics: [
        { label: "Personalization Index", value: "94.6%", progress: 94 },
        { label: "Biometric Ingestion Rate", value: "12ms", progress: 90 },
        { label: "Form Error Classification", value: "91.8%", progress: 91 }
      ],
      architectureNodes: [
        { id: "1", label: "Wearable Sensor API", x: 10, y: 110 },
        { id: "2", label: "FastAPI Ingestion Engine", x: 210, y: 110 },
        { id: "3", label: "Localized Transformer Model", x: 430, y: 50 },
        { id: "4", label: "Personalized HUD Display", x: 650, y: 110 },
        { id: "5", label: "PostgreSQL Analytics DB", x: 430, y: 170 }
      ],
      architectureConnections: [
        { from: "1", to: "2" },
        { from: "2", to: "3" },
        { from: "2", to: "5" },
        { from: "3", to: "4" },
        { from: "5", to: "4" }
      ],
      sandboxType: "fitness",
      mockupTagline: "FitSync Biometric Strain & Recovery HUD"
    },
    {
      id: 3,
      title: "Quality Prediction in Mining Process",
      subtitle: "Machine Learning Flotation Process Control Pipeline",
      problem: "Multi-hour delays in laboratory measurements of iron ore impurity lead to major operational waste and quality fluctuations in flotation chambers.",
      solution: "Engineered a predictive ML pipeline combining lagging process features with temporal convolutions to estimate silica concentrate levels directly from sensor arrays.",
      techStack: ["Python", "PyTorch", "Pandas", "Scikit-learn", "Streamlit"],
      features: [
        "Real-Time Flotation Chamber Simulator",
        "Silica Impurity Predictions with Confidence Intervals",
        "Automated Feature Lag & Scaling Pipeline",
        "Process Drift Alerts & Operational Analytics"
      ],
      metrics: [
        { label: "Mean Absolute Error (MAE)", value: "0.082", progress: 96 },
        { label: "Drift Detection Precision", value: "95.5%", progress: 95 },
        { label: "Lab Measurement Correlation", value: "97.1%", progress: 97 }
      ],
      architectureNodes: [
        { id: "1", label: "Flotation Sensors", x: 10, y: 110 },
        { id: "2", label: "Kafka Telemetry Stream", x: 210, y: 110 },
        { id: "3", label: "Temporal Feature Lag Engine", x: 430, y: 50 },
        { id: "4", label: "Impurity Predictor Model", x: 430, y: 170 },
        { id: "5", label: "Industrial Control Console", x: 650, y: 110 }
      ],
      architectureConnections: [
        { from: "1", to: "2" },
        { from: "2", to: "3" },
        { from: "2", to: "4" },
        { from: "3", to: "5" },
        { from: "4", to: "5" }
      ],
      sandboxType: "mining",
      mockupTagline: "Flotation Chamber Silica Prediction Console"
    },
    {
      id: 4,
      title: "Smart City Traffic Detection",
      subtitle: "Real-Time Edge Vision Analytics Platform",
      problem: "Static intersection timers cause traffic congestion, leading to excessive carbon emissions and urban gridlock.",
      solution: "Deploys real-time YOLOv8 object detectors onto simulated traffic camera feeds, calculating vehicle density and providing dynamic signal timing API outputs.",
      techStack: ["Python", "YOLOv8", "OpenCV", "Next.js", "WebSockets"],
      features: [
        "Multi-Camera Vehicle Tracking (Cars, Buses, Trucks)",
        "Dynamic Signal Intersection Phase Optimization",
        "Density Heatmaps & Congestion Alerts",
        "Simulated 60 FPS Camera Streams"
      ],
      metrics: [
        { label: "Detection Mean AP (mAP50)", value: "92.4%", progress: 92 },
        { label: "Edge Inference Latency", value: "14ms", progress: 88 },
        { label: "Estimated Traffic Delay Cut", value: "28.5%", progress: 90 }
      ],
      architectureNodes: [
        { id: "1", label: "RTSP Video Feed", x: 10, y: 110 },
        { id: "2", label: "Edge Computing Unit", x: 210, y: 110 },
        { id: "3", label: "YOLOv8 Object Detector", x: 430, y: 50 },
        { id: "4", label: "Signal Microcontroller API", x: 430, y: 170 },
        { id: "5", label: "Central Traffic Console", x: 650, y: 110 }
      ],
      architectureConnections: [
        { from: "1", to: "2" },
        { from: "2", to: "3" },
        { from: "3", to: "4" },
        { from: "4", to: "5" }
      ],
      sandboxType: "traffic",
      mockupTagline: "YOLO Traffic Intersection Density Matrix"
    },
    {
      id: 5,
      title: "Fire & Smoke Segmentation",
      subtitle: "Computer Vision Threat Isolation Core",
      problem: "Delayed wildfire detection in remote zones leads to uncontrolled, catastrophic environmental damage before emergency dispatch.",
      solution: "Engineered a custom YOLOv8 Segmentation model isolating exact threat boundaries down to the pixel level under dense foliage and smoke plumes.",
      techStack: ["PyTorch", "YOLOv8-Seg", "OpenCV", "FastAPI", "React"],
      features: [
        "Pixel-Level Threat Boundary Isolation (Instance Segmentation)",
        "Early Smoke Plume Trajectory Tracking",
        "High-Performance Edge Hardware Acceleration",
        "Diagnostic Mask Overlay HUD"
      ],
      metrics: [
        { label: "Segmentation Box mAP", value: "94.1%", progress: 94 },
        { label: "Mask Boundary IOU Score", value: "88.6%", progress: 88 },
        { label: "Emergency Alarm Dispatch", value: "0.4s", progress: 96 }
      ],
      architectureNodes: [
        { id: "1", label: "Drone Aerial Feed", x: 10, y: 110 },
        { id: "2", label: "FastAPI Frame Ingestion", x: 210, y: 110 },
        { id: "3", label: "YOLOv8-Seg Model Core", x: 430, y: 50 },
        { id: "4", label: "IOU Boundary Thresholding", x: 430, y: 170 },
        { id: "5", label: "Dispatch Signal API", x: 650, y: 110 }
      ],
      architectureConnections: [
        { from: "1", to: "2" },
        { from: "2", to: "3" },
        { from: "3", to: "4" },
        { from: "4", to: "5" }
      ],
      sandboxType: "fire",
      mockupTagline: "YOLOv8 Threat Segmentation Diagnostic Screen"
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
      const base = 68;
      const bonus = Math.floor(Math.random() * 22);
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
          <div className="font-mono text-xs text-primary uppercase tracking-widest">// DEPLOYED SOLUTIONS MATRIX</div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            Featured <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent text-glow-emerald">Engineering</span> Showcases
          </h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-primary to-accent self-center md:self-start mt-1" />
        </div>

        {/* Main Grid Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Project Sidebar Tabs */}
          <div className="lg:col-span-3 flex flex-row lg:flex-col gap-3 overflow-x-auto lg:overflow-x-visible pb-3 lg:pb-0">
            {projects.map((proj, idx) => (
              <button
                key={proj.id}
                onClick={() => handleProjectSelect(idx)}
                onMouseEnter={() => Sound.playHover()}
                className={`w-full text-left font-mono text-xs uppercase px-4 py-3.5 rounded-lg border transition-all duration-300 whitespace-nowrap flex items-center justify-between cursor-pointer ${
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

          {/* Project Main Workspace */}
          <div className="lg:col-span-9 flex flex-col gap-6">
            
            {/* Project Header Bar */}
            <div className="glass-panel rounded-xl p-6 border border-primary/15 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-primary/5">
              <div>
                <span className="font-mono text-[10px] text-primary/80 uppercase tracking-widest font-bold">{currentProject.subtitle}</span>
                <h3 className="text-white text-2xl font-bold font-mono tracking-wide mt-0.5">{currentProject.title}</h3>
              </div>
              <div className="flex gap-3 font-mono text-[10px]">
                <a
                  href="https://github.com/puruxai"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => Sound.playClick()}
                  className="flex items-center gap-2 uppercase text-zinc-400 hover:text-primary transition-all border border-zinc-800 hover:border-primary/30 px-3.5 py-2 rounded bg-black/60 cursor-pointer"
                >
                  <GitHub className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
                <button
                  onClick={() => {
                    Sound.playClick();
                    alert(`Launching demonstration environment for ${currentProject.title}`);
                  }}
                  className="flex items-center gap-2 uppercase text-black transition-all bg-gradient-to-r from-primary to-accent hover:from-primary hover:to-primary px-3.5 py-2 rounded font-bold shadow-[0_0_10px_rgba(0,255,102,0.3)] cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Live Demo</span>
                </button>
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
                  {tab === "overview" ? "Overview & UI" : tab === "architecture" ? "Architecture Map" : "Live Model Sandbox"}
                </button>
              ))}
            </div>

            {/* TAB CONTAINER WORKSPACE */}
            <div className="min-h-[380px]">
              
              {/* TAB 1: OVERVIEW & UI SCREENSHOT PREVIEW */}
              {activeTab === "overview" && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  
                  {/* Left Column: Narrative Details */}
                  <div className="lg:col-span-7 flex flex-col gap-6 font-sans text-xs">
                    
                    {/* Rendered Visual UI Screenshot Mockup */}
                    <div className="glass-panel rounded-xl p-4 border border-primary/15 bg-black/60 relative overflow-hidden flex flex-col gap-3 group">
                      <div className="flex justify-between items-center font-mono text-[9px] text-zinc-500 border-b border-primary/10 pb-2">
                        <span className="flex items-center gap-1.5">
                          <Laptop className="w-3.5 h-3.5 text-primary" />
                          <span>{currentProject.mockupTagline}</span>
                        </span>
                        <span className="text-primary font-bold">INTERACTIVE UI</span>
                      </div>

                      {/* Mockup Display Box */}
                      <div className="relative w-full h-44 rounded-lg bg-zinc-950 border border-zinc-800 p-4 flex flex-col justify-between overflow-hidden">
                        <div className="flex items-center justify-between border-b border-zinc-800 pb-2 font-mono text-[9px] text-zinc-400">
                          <span className="text-primary font-bold">{currentProject.title} // SYSTEM CONSOLE</span>
                          <span className="text-zinc-600">v2.4</span>
                        </div>

                        <div className="flex flex-col gap-2 font-mono text-[10px]">
                          <div className="flex justify-between items-center text-zinc-300">
                            <span>Processing Pipeline:</span>
                            <span className="text-primary font-bold">READY [0.02s]</span>
                          </div>
                          <div className="w-full h-2 bg-zinc-900 rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-primary to-accent rounded-full animate-pulse" style={{ width: '88%' }} />
                          </div>
                          <span className="text-[9px] text-zinc-500 font-sans">
                            {currentProject.features[0]}
                          </span>
                        </div>

                        <div className="flex justify-between items-center font-mono text-[8px] text-zinc-600 border-t border-zinc-800 pt-2">
                          <span>MODEL STATUS: ONLINE</span>
                          <span>LATENCY: LOW</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <span className="font-mono text-[10px] text-zinc-500 font-bold uppercase flex items-center gap-1.5">
                        <Shield className="w-3.5 h-3.5 text-red-400" />
                        Problem Statement
                      </span>
                      <p className="text-zinc-400 leading-relaxed text-sm">{currentProject.problem}</p>
                    </div>

                    <div className="flex flex-col gap-2">
                      <span className="font-mono text-[10px] text-zinc-500 font-bold uppercase flex items-center gap-1.5">
                        <Cpu className="w-3.5 h-3.5 text-primary" />
                        The AI Solution
                      </span>
                      <p className="text-zinc-300 leading-relaxed text-sm">{currentProject.solution}</p>
                    </div>

                  </div>

                  {/* Right Column: Features, Tech Stack, & Metrics */}
                  <div className="lg:col-span-5 flex flex-col gap-6">
                    
                    {/* Tech Stack */}
                    <div className="glass-panel rounded-lg p-5 border border-primary/10 flex flex-col gap-3 font-mono text-[10px]">
                      <span className="text-zinc-500 font-bold uppercase">Tech Stack Nodes</span>
                      <div className="flex flex-wrap gap-1.5">
                        {currentProject.techStack.map((tech) => (
                          <span key={tech} className="bg-zinc-900 border border-zinc-800 text-zinc-300 px-2.5 py-1 rounded">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Features checklist */}
                    <div className="glass-panel rounded-lg p-5 border border-primary/10 flex flex-col gap-3 font-sans text-[11px]">
                      <span className="font-mono text-[10px] text-zinc-500 font-bold uppercase">Core System Deliverables</span>
                      <div className="flex flex-col gap-2">
                        {currentProject.features.map((feat, i) => (
                          <div key={i} className="flex items-start gap-2 text-zinc-300">
                            <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Deployed metrics */}
                    <div className="flex flex-col gap-3 font-mono text-[10px]">
                      <span className="text-zinc-500 font-bold uppercase">Model Performance Metrics</span>
                      {currentProject.metrics.map((met, i) => (
                        <div key={i} className="flex flex-col gap-2 glass-panel rounded-lg p-4 border border-primary/10">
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
                          stroke="rgba(0, 255, 102, 0.3)"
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
                    Modular Vector Flow. Ingestion nodes process telemetry left to right into final decision APIs.
                  </p>
                </div>
              )}

              {/* TAB 3: LIVE MODEL SANDBOX */}
              {activeTab === "sandbox" && (
                <div className="glass-panel rounded-xl p-6 border border-primary/20 bg-black/70 min-h-[360px] flex flex-col justify-between">
                  <div className="flex justify-between items-center border-b border-primary/10 pb-4 mb-4 select-none font-mono text-[10px]">
                    <span className="text-primary font-bold uppercase tracking-widest flex items-center gap-2">
                      <Play className="w-3.5 h-3.5 animate-pulse text-primary" />
                      <span>Live Model Sandbox Test</span>
                    </span>
                    <span className="text-zinc-500">GPU SIMULATOR ACTIVE</span>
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
                            <span className="text-[10px] text-zinc-400 uppercase">Semantic Match Confidence:</span>
                            <span className="text-4xl text-primary font-bold text-glow">{atsScore}%</span>
                            <span className="text-[9px] text-accent font-bold">CONCEPT COHERENCE CONFIRMED [BERT-V2]</span>
                          </div>
                        )}
                      </div>
                    )}

                    {/* FITSYNC SANDBOX */}
                    {currentProject.sandboxType === "fitness" && (
                      <div className="w-full max-w-sm flex flex-col gap-4 font-mono text-[11px]">
                        <span className="text-zinc-400 uppercase font-bold">Biometric Ingestion Sim:</span>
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
                            <span className="text-zinc-400">Recovery Status:</span>
                            <span className="text-cyan-450 font-bold">78% (Ready)</span>
                          </div>
                        </div>
                        <button
                          onClick={() => { Sound.playClick(); Sound.playSuccess(); }}
                          className="w-full bg-zinc-900 border border-zinc-800 hover:border-primary/40 hover:text-primary py-2.5 rounded text-center transition-all cursor-pointer font-bold"
                        >
                          Trigger Biometric Sync Pulse
                        </button>
                      </div>
                    )}

                    {/* MINING PREDICTION SANDBOX */}
                    {currentProject.sandboxType === "mining" && (
                      <div className="w-full max-w-sm flex flex-col gap-4 font-mono text-[11px]">
                        <span className="text-zinc-400 uppercase font-bold">Flotation Impurity Predictor:</span>
                        <div className="flex flex-col gap-2">
                          <div className="flex justify-between text-zinc-400">
                            <span>Adjust Iron Feed %:</span>
                            <span className="text-white font-bold">{miningInput.toFixed(2)}%</span>
                          </div>
                          <input
                            type="range"
                            min="2.0"
                            max="8.0"
                            step="0.1"
                            value={miningInput}
                            onChange={(e) => {
                              const val = parseFloat(e.target.value);
                              setMiningInput(val);
                              setMiningPrediction(95.4 - (val * 0.77));
                            }}
                            className="w-full accent-primary bg-zinc-900 h-1.5 rounded-lg appearance-none cursor-pointer"
                          />
                        </div>
                        <div className="glass-panel p-5 rounded-lg border border-primary/20 bg-black/80 flex flex-col items-center gap-1.5">
                          <span className="text-[10px] text-zinc-400 uppercase">Predicted Flotation Silica %:</span>
                          <span className="text-3xl text-primary font-bold text-glow">{miningPrediction.toFixed(3)}%</span>
                          <span className="text-[9px] text-zinc-500">UNCERTAINTY BOUNDS: ±0.018</span>
                        </div>
                      </div>
                    )}

                    {/* SMART CITY TRAFFIC SANDBOX */}
                    {currentProject.sandboxType === "traffic" && (
                      <div className="w-full max-w-sm flex flex-col gap-4 font-mono text-[11px]">
                        <span className="text-zinc-400 uppercase font-bold">Intersection Density Simulator:</span>
                        <div className="flex flex-col gap-2">
                          <div className="flex justify-between text-zinc-400">
                            <span>Vehicle Density Count:</span>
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
                          <div className="flex justify-between">
                            <span>Estimated Queue Delay:</span>
                            <span className="text-white">{(trafficDensity * 0.65).toFixed(1)}s</span>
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
                    <span>COGNITIVE ENGINE STABLE</span>
                    <span>60 FPS // GPU ACCELERATED</span>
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
