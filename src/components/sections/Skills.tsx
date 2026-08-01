"use client";

import { useEffect, useRef, useState } from "react";
import { Sound } from "@/utils/sound";
import { Layers, Terminal, Wrench, Globe2, BarChart2, ShieldCheck, Activity } from "lucide-react";

interface SkillItem {
  name: string;
  category: "languages" | "ai" | "data" | "deployment";
  level: number;
  desc: string;
}

export default function Skills() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [viewMode, setViewMode] = useState<"3d" | "radar" | "matrix">("3d");
  const [hoveredSkill, setHoveredSkill] = useState<SkillItem | null>(null);

  const skills: SkillItem[] = [
    // Languages
    { name: "Python", category: "languages", level: 98, desc: "Primary engineering language for neural network models, feature engineering, and scripts." },
    { name: "SQL", category: "languages", level: 92, desc: "Relational database queries, 16-phase migration schemas, and analytics aggregations." },
    { name: "Java", category: "languages", level: 85, desc: "Object-oriented programming, data structures, and core software engineering." },

    // AI & Deep Learning
    { name: "TensorFlow", category: "ai", level: 94, desc: "Keras layers, Early Stopping, Model Checkpointing, and time-series model compilation." },
    { name: "PyTorch", category: "ai", level: 96, desc: "Dynamic computational graphs, custom loss functions, and vision model pipelines." },
    { name: "Scikit-learn", category: "ai", level: 95, desc: "Random forests, regression, classification evaluation metrics, and cross-validation." },
    { name: "YOLOv8", category: "ai", level: 96, desc: "Real-time object detection and YOLOv8-Seg pixel-level instance boundary segmentation." },
    { name: "OpenCV", category: "ai", level: 95, desc: "Image filtering, bounding boxes, video frame processing, and contour tracking." },
    { name: "Keras", category: "ai", level: 92, desc: "Sequential neural network layers, dense activations, and optimization callbacks." },
    { name: "Transformers", category: "ai", level: 94, desc: "Sentence-transformers embeddings, BERT semantic matching, and LLM fine-tuning." },
    { name: "GAN", category: "ai", level: 88, desc: "Generative Adversarial Networks for synthetic data generation and latent sampling." },
    { name: "Autoencoder", category: "ai", level: 90, desc: "Dimensionality reduction, latent space representation, and feature compression." },
    { name: "Attention", category: "ai", level: 92, desc: "Self-attention mechanisms, multi-head attention weights, and transformer models." },
    { name: "LSTM", category: "ai", level: 95, desc: "Long Short-Term Memory networks for 30-day ahead AQI time-series forecasting." },
    { name: "GRU", category: "ai", level: 93, desc: "Gated Recurrent Units for sequential temporal trend prediction." },
    { name: "CNN", category: "ai", level: 96, desc: "Convolutional neural feature maps, pooling layers, and spatial image classification." },

    // Data
    { name: "Pandas", category: "data", level: 96, desc: "DataFrames, missing-value handling, feature engineering, and time-series resampling." },
    { name: "NumPy", category: "data", level: 96, desc: "Vectorized array computations, linear algebra operations, and matrix scaling." },
    { name: "Plotly", category: "data", level: 92, desc: "Interactive data visualization charts and 3D AQI forecast dashboards." },
    { name: "Matplotlib", category: "data", level: 94, desc: "Exploratory data analysis plots, loss curve tracking, and residual evaluation." },
    { name: "EDA", category: "data", level: 95, desc: "Exploratory data analysis, outlier detection, distribution profiling, and correlations." },

    // Deployment & Web
    { name: "React", category: "deployment", level: 94, desc: "Component architecture, interactive state management, and responsive UIs." },
    { name: "Vite", category: "deployment", level: 92, desc: "Fast frontend module bundling and PWA asset optimization." },
    { name: "Tailwind", category: "deployment", level: 95, desc: "Glassmorphism styling, dark futuristic theme tokens, and dynamic animations." },
    { name: "FastAPI", category: "deployment", level: 94, desc: "High-performance asynchronous REST microservices for ML model endpoints." },
    { name: "Supabase", category: "deployment", level: 90, desc: "Postgres database backend, real-time subscriptions, and authentication." },
    { name: "Docker", category: "deployment", level: 88, desc: "Containerized environments for reproducible ML inference deployments." },
    { name: "JWT", category: "deployment", level: 90, desc: "JSON Web Tokens authentication for REST API security." },
    { name: "SQLite", category: "deployment", level: 90, desc: "Lightweight transactional database storage for local applications." },
    { name: "PostgreSQL", category: "deployment", level: 92, desc: "Production relational database management and complex SQL schemas." },
    { name: "GitHub Actions", category: "deployment", level: 92, desc: "Automated CI/CD workflows, build verification, and deployment pipelines." },
    { name: "Render", category: "deployment", level: 90, desc: "Cloud deployment platform for FastAPI microservices and Docker containers." },
    { name: "Vercel", category: "deployment", level: 94, desc: "Global edge deployment for Next.js and React frontend applications." }
  ];

  const radarCategories = [
    { label: "Deep Learning", val: 96 },
    { label: "Computer Vision", val: 95 },
    { label: "GenAI & LLMs", val: 94 },
    { label: "Data Science", val: 96 },
    { label: "Deployment & DevOps", val: 92 },
    { label: "Languages & SQL", val: 95 },
  ];

  // 3D Tag Cloud Sphere logic
  useEffect(() => {
    if (viewMode !== "3d" || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = 460;
    const height = 460;
    canvas.width = width;
    canvas.height = height;

    const radius = 175;

    class Tag {
      item: SkillItem;
      x: number = 0;
      y: number = 0;
      z: number = 0;
      cx: number = 0;
      cy: number = 0;
      scale: number = 1;
      opacity: number = 1;
      color: string;

      constructor(item: SkillItem, phi: number, theta: number) {
        this.item = item;
        this.x = radius * Math.sin(phi) * Math.cos(theta);
        this.y = radius * Math.sin(phi) * Math.sin(theta);
        this.z = radius * Math.cos(phi);

        switch (item.category) {
          case "languages":
            this.color = "#00ff66";
            break;
          case "ai":
            this.color = "#10b981";
            break;
          case "data":
            this.color = "#38bdf8";
            break;
          default:
            this.color = "#a78bfa";
            break;
        }
      }

      rotateX(angle: number) {
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        const y1 = this.y * cos - this.z * sin;
        const z1 = this.z * cos + this.y * sin;
        this.y = y1;
        this.z = z1;
      }

      rotateY(angle: number) {
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        const x1 = this.x * cos - this.z * sin;
        const z1 = this.z * cos + this.x * sin;
        this.x = x1;
        this.z = z1;
      }

      draw(c: CanvasRenderingContext2D, mousePos: { x: number; y: number }, activeSkillCallback: (item: SkillItem | null) => void) {
        const fov = 350;
        this.scale = fov / (fov + this.z);
        this.opacity = (radius * 1.5 - this.z) / (radius * 2);

        this.cx = width / 2 + this.x * this.scale;
        this.cy = height / 2 + this.y * this.scale;

        c.font = `bold ${Math.round(9 + 5 * this.scale)}px monospace`;
        const textWidth = c.measureText(this.item.name).width;

        const isHovered =
          mousePos.x > this.cx - textWidth / 2 - 8 &&
          mousePos.x < this.cx + textWidth / 2 + 8 &&
          mousePos.y > this.cy - 10 &&
          mousePos.y < this.cy + 10 &&
          this.z < 80;

        if (isHovered) {
          activeSkillCallback(this.item);
          c.fillStyle = "#ffffff";
          c.shadowBlur = 15;
          c.shadowColor = "#00ff66";
        } else {
          c.fillStyle = this.color;
          c.shadowBlur = 0;
        }

        c.globalAlpha = Math.max(0.15, this.opacity);
        c.textAlign = "center";
        c.textBaseline = "middle";

        if (isHovered) {
          c.strokeStyle = "rgba(0,255,102,0.4)";
          c.fillStyle = "rgba(2, 4, 10, 0.9)";
          c.lineWidth = 1;
          c.beginPath();
          c.roundRect(this.cx - textWidth / 2 - 6, this.cy - 10, textWidth + 12, 20, 4);
          c.fill();
          c.stroke();
          c.fillStyle = "#00ff66";
        }

        c.fillText(this.item.name, this.cx, this.cy);
        c.globalAlpha = 1.0;
        c.shadowBlur = 0;
      }
    }

    const tags: Tag[] = [];
    const count = skills.length;
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;
      tags.push(new Tag(skills[i], phi, theta));
    }

    let rx = 0.002;
    let ry = 0.003;

    const mousePos = { x: -100, y: -100 };

    const onMouseMove = (e: MouseEvent) => {
      const cRect = canvas.getBoundingClientRect();
      mousePos.x = e.clientX - cRect.left;
      mousePos.y = e.clientY - cRect.top;
      ry = (mousePos.x - width / 2) * 0.00004;
      rx = -(mousePos.y - height / 2) * 0.00004;
    };

    const onMouseLeave = () => {
      mousePos.x = -100;
      mousePos.y = -100;
      ry = 0.003;
      rx = 0.002;
    };

    canvas.addEventListener("mousemove", onMouseMove);
    canvas.addEventListener("mouseleave", onMouseLeave);

    let activeSkill: SkillItem | null = null;
    const activeSkillCallback = (item: SkillItem | null) => {
      activeSkill = item;
    };

    let animId: number;
    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      tags.sort((a, b) => b.z - a.z);

      activeSkill = null;

      tags.forEach((tag) => {
        tag.rotateX(rx);
        tag.rotateY(ry);
        tag.draw(ctx, mousePos, activeSkillCallback);
      });

      if (activeSkill !== hoveredSkill) {
        setHoveredSkill(activeSkill);
        if (activeSkill) Sound.playHover();
      }

      animId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      cancelAnimationFrame(animId);
      canvas.removeEventListener("mousemove", onMouseMove);
      canvas.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [viewMode, hoveredSkill]);

  return (
    <section id="skills" className="relative w-full py-32 px-6 md:px-12 flex flex-col items-center justify-center overflow-hidden border-t border-primary/5 select-none">
      <div className="absolute inset-0 bg-[#02040a] pointer-events-none z-0" />
      <div className="absolute bottom-[20%] left-[-10%] w-[35%] h-[35%] bg-primary/5 blur-[120px] rounded-full pointer-events-none z-0" />

      <div className="relative z-10 w-full max-w-6xl flex flex-col gap-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="flex flex-col gap-4 text-left">
            <div className="font-mono text-xs text-primary uppercase tracking-widest">// SKILL CATEGORIZATION MATRIX</div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
              Technical <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent text-glow-emerald">Capability</span> Systems
            </h2>
            <div className="w-20 h-[2px] bg-gradient-to-r from-primary to-accent mt-1" />
          </div>

          {/* Mode Switcher */}
          <div className="flex glass-panel rounded-lg p-1 border border-primary/15 font-mono text-xs">
            <button
              onClick={() => { Sound.playClick(); setViewMode("3d"); }}
              className={`px-4 py-2 rounded-md transition-all flex items-center gap-2 cursor-pointer ${
                viewMode === "3d" ? "bg-primary text-black font-bold shadow-[0_0_10px_#00ff66]" : "text-zinc-400 hover:text-white"
              }`}
            >
              <Globe2 className="w-3.5 h-3.5" />
              <span>3D Sphere</span>
            </button>

            <button
              onClick={() => { Sound.playClick(); setViewMode("radar"); }}
              className={`px-4 py-2 rounded-md transition-all flex items-center gap-2 cursor-pointer ${
                viewMode === "radar" ? "bg-primary text-black font-bold shadow-[0_0_10px_#00ff66]" : "text-zinc-400 hover:text-white"
              }`}
            >
              <BarChart2 className="w-3.5 h-3.5" />
              <span>Radar Vector</span>
            </button>

            <button
              onClick={() => { Sound.playClick(); setViewMode("matrix"); }}
              className={`px-4 py-2 rounded-md transition-all flex items-center gap-2 cursor-pointer ${
                viewMode === "matrix" ? "bg-primary text-black font-bold shadow-[0_0_10px_#00ff66]" : "text-zinc-400 hover:text-white"
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Matrix Grid</span>
            </button>
          </div>
        </div>

        {/* WORKSPACE AREA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Visualizer Panel */}
          <div className="lg:col-span-7 flex items-center justify-center min-h-[460px]">
            
            {/* MODE 1: 3D Tag Sphere */}
            {viewMode === "3d" && (
              <div className="relative flex items-center justify-center">
                <canvas ref={canvasRef} className="max-w-full w-[450px] h-[450px] rounded-full cursor-grab active:cursor-grabbing" />
              </div>
            )}

            {/* MODE 2: Radar Chart Vector */}
            {viewMode === "radar" && (
              <div className="glass-panel rounded-xl p-6 border border-primary/10 w-full max-w-md flex flex-col items-center justify-center relative min-h-[420px] bg-black/40">
                <span className="absolute top-4 left-4 font-mono text-[9px] text-zinc-500 uppercase">// VECTOR_CAPABILITY_RADAR.svg</span>
                
                <svg className="w-72 h-72 overflow-visible" viewBox="0 0 200 200">
                  <defs>
                    <radialGradient id="radarGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#00ff66" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#10b981" stopOpacity="0.05" />
                    </radialGradient>
                  </defs>

                  {[0.2, 0.4, 0.6, 0.8, 1.0].map((r, i) => (
                    <polygon
                      key={i}
                      points={radarCategories.map((_, idx) => {
                        const angle = (Math.PI * 2 * idx) / radarCategories.length - Math.PI / 2;
                        const x = 100 + Math.cos(angle) * 80 * r;
                        const y = 100 + Math.sin(angle) * 80 * r;
                        return `${x},${y}`;
                      }).join(" ")}
                      fill="none"
                      stroke="rgba(0,255,102,0.15)"
                      strokeWidth="1"
                    />
                  ))}

                  {radarCategories.map((cat, idx) => {
                    const angle = (Math.PI * 2 * idx) / radarCategories.length - Math.PI / 2;
                    const x = 100 + Math.cos(angle) * 80;
                    const y = 100 + Math.sin(angle) * 80;
                    return (
                      <g key={idx}>
                        <line x1="100" y1="100" x2={x} y2={y} stroke="rgba(0,255,102,0.2)" strokeWidth="1" />
                        <text
                          x={100 + Math.cos(angle) * 95}
                          y={100 + Math.sin(angle) * 95}
                          fill="#ffffff"
                          fontSize="7"
                          fontFamily="monospace"
                          textAnchor="middle"
                          dominantBaseline="middle"
                        >
                          {cat.label}
                        </text>
                      </g>
                    );
                  })}

                  <polygon
                    points={radarCategories.map((cat, idx) => {
                      const angle = (Math.PI * 2 * idx) / radarCategories.length - Math.PI / 2;
                      const r = (cat.val / 100) * 80;
                      const x = 100 + Math.cos(angle) * r;
                      const y = 100 + Math.sin(angle) * r;
                      return `${x},${y}`;
                    }).join(" ")}
                    fill="url(#radarGlow)"
                    stroke="#00ff66"
                    strokeWidth="2"
                  />
                </svg>

                <div className="mt-4 font-mono text-[9px] text-zinc-500 uppercase tracking-widest text-center">
                  Vector domain proficiency scores (scale 0-100%).
                </div>
              </div>
            )}

            {/* MODE 3: Matrix Grid */}
            {viewMode === "matrix" && (
              <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs max-h-[460px] overflow-y-auto pr-2">
                {skills.map((sk, i) => (
                  <div
                    key={i}
                    onMouseEnter={() => { Sound.playHover(); setHoveredSkill(sk); }}
                    className="glass-panel glass-panel-hover rounded-xl p-3.5 border border-primary/10 flex flex-col gap-2 cursor-pointer bg-black/50"
                  >
                    <div className="flex justify-between items-center text-white font-bold text-[11px]">
                      <span>{sk.name}</span>
                      <span className="text-primary">{sk.level}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-primary to-accent rounded-full" style={{ width: `${sk.level}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>

          {/* Right Column: Skill Inspector Card */}
          <div className="lg:col-span-5 flex flex-col gap-6 font-mono text-xs">
            
            <div className="glass-panel rounded-xl p-5 border border-primary/10 flex flex-col gap-3 bg-black/60">
              <span className="text-white font-bold tracking-wider text-[10px] uppercase border-b border-primary/10 pb-2">
                // SYSTEM CATEGORY MAPPING
              </span>
              <div className="grid grid-cols-2 gap-2.5 text-[10px]">
                <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-primary" /><span className="text-zinc-300">Languages (Python, SQL, Java)</span></div>
                <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#10b981]" /><span className="text-zinc-300">AI & Deep Learning</span></div>
                <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#38bdf8]" /><span className="text-zinc-300">Data Analytics & EDA</span></div>
                <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#a78bfa]" /><span className="text-zinc-300">Deployment & DevOps</span></div>
              </div>
            </div>

            {/* Inspector Box */}
            <div className="glass-panel rounded-xl p-6 border border-primary/20 min-h-[170px] flex flex-col justify-center gap-3 relative overflow-hidden bg-primary/5">
              {hoveredSkill ? (
                <>
                  <div className="flex justify-between items-center border-b border-primary/10 pb-2">
                    <span className="text-primary font-bold text-sm tracking-wider uppercase text-glow flex items-center gap-2">
                      <Terminal className="w-4 h-4" />
                      {hoveredSkill.name}
                    </span>
                    <span className="bg-primary/10 border border-primary/20 text-primary text-[10px] px-2.5 py-0.5 rounded font-bold">
                      {hoveredSkill.level}% PROFICIENCY
                    </span>
                  </div>
                  <p className="text-zinc-300 font-sans leading-relaxed text-[11px]">
                    {hoveredSkill.desc}
                  </p>
                  <div className="flex justify-between font-mono text-[9px] text-zinc-500 pt-1">
                    <span>CATEGORY: {hoveredSkill.category.toUpperCase()}</span>
                    <span>NODE INTEGRITY: ACTIVE</span>
                  </div>
                </>
              ) : (
                <div className="text-zinc-500 font-sans text-center flex flex-col items-center gap-2 py-4">
                  <Wrench className="w-5 h-5 text-zinc-600 animate-bounce" />
                  <span>Hover or click on any tag or node to inspect technical parameters.</span>
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
