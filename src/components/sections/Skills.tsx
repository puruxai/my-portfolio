"use client";

import { useEffect, useRef, useState } from "react";
import { Sound } from "@/utils/sound";
import { Layers, Terminal, Wrench, Globe2, BarChart2, ShieldCheck, Activity } from "lucide-react";

interface SkillItem {
  name: string;
  category: "languages" | "ai" | "web" | "tools";
  level: number;
  desc: string;
}

export default function Skills() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [viewMode, setViewMode] = useState<"3d" | "radar" | "matrix">("3d");
  const [hoveredSkill, setHoveredSkill] = useState<SkillItem | null>(null);

  const skills: SkillItem[] = [
    { name: "Python", category: "languages", level: 98, desc: "Primary language for model training, scripts, and production pipelines." },
    { name: "Java", category: "languages", level: 85, desc: "Object-oriented software development and algorithmic logic." },
    { name: "SQL", category: "languages", level: 90, desc: "Relational queries, analytical aggregations, and feature extraction." },
    { name: "TensorFlow", category: "ai", level: 92, desc: "Keras neural layers, computation graph optimizations, and model serialization." },
    { name: "PyTorch", category: "ai", level: 96, desc: "Dynamic computational graphs, custom loss functions, and vision models." },
    { name: "Scikit-learn", category: "ai", level: 94, desc: "Classical regression, random forests, clustering, and cross-validation." },
    { name: "OpenCV", category: "ai", level: 95, desc: "Image filtering, bounding box computations, contour tracking, and video feeds." },
    { name: "YOLOv8", category: "ai", level: 96, desc: "Real-time object detection and instance boundary segmentation." },
    { name: "Pandas", category: "ai", level: 95, desc: "DataFrame transformations, feature scaling, and time-series resampling." },
    { name: "NumPy", category: "ai", level: 96, desc: "Vectorized linear algebra computations and matrix operations." },
    { name: "React", category: "web", level: 92, desc: "Client-side interactive state management and component lifecycle." },
    { name: "Next.js", category: "web", level: 90, desc: "Full-stack App Router, server-rendered UIs, and static site optimization." },
    { name: "Tailwind CSS", category: "web", level: 94, desc: "Custom glassmorphism design tokens, dark futuristic styling, and micro-interactions." },
    { name: "FastAPI", category: "web", level: 92, desc: "High-performance asynchronous REST microservices for ML model endpoints." },
    { name: "Git", category: "tools", level: 94, desc: "Distributed version control, branching models, and commit integrity." },
    { name: "GitHub", category: "tools", level: 95, desc: "Repository management, CI/CD actions, and collaboration workflows." },
    { name: "Docker", category: "tools", level: 88, desc: "Containerized environments for reproducible ML inference deployments." },
    { name: "VS Code", category: "tools", level: 98, desc: "Primary IDE environment with custom linting and AI copilot extensions." },
  ];

  // Radar Chart axes parameters
  const radarCategories = [
    { label: "Deep Learning", val: 96 },
    { label: "Computer Vision", val: 95 },
    { label: "NLP & GenAI", val: 92 },
    { label: "Data Pipeline", val: 94 },
    { label: "MLOps & Docker", val: 88 },
    { label: "Fullstack Web", val: 90 },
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
          case "web":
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

        c.font = `bold ${Math.round(10 + 6 * this.scale)}px monospace`;
        const textWidth = c.measureText(this.item.name).width;

        const isHovered =
          mousePos.x > this.cx - textWidth / 2 - 10 &&
          mousePos.x < this.cx + textWidth / 2 + 10 &&
          mousePos.y > this.cy - 12 &&
          mousePos.y < this.cy + 12 &&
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
          c.roundRect(this.cx - textWidth / 2 - 8, this.cy - 11, textWidth + 16, 22, 4);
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

    const onClick = () => {
      if (hoveredSkill) Sound.playClick();
    };

    canvas.addEventListener("mousemove", onMouseMove);
    canvas.addEventListener("mouseleave", onMouseLeave);
    canvas.addEventListener("click", onClick);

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
      canvas.removeEventListener("click", onClick);
    };
  }, [viewMode, hoveredSkill]);

  return (
    <section id="skills" className="relative w-full py-32 px-6 md:px-12 flex flex-col items-center justify-center overflow-hidden border-t border-primary/5 select-none">
      <div className="absolute inset-0 bg-[#02040a] pointer-events-none z-0" />
      <div className="absolute bottom-[20%] left-[-10%] w-[35%] h-[35%] bg-primary/5 blur-[120px] rounded-full pointer-events-none z-0" />

      <div className="relative z-10 w-full max-w-5xl flex flex-col gap-12">
        
        {/* Section Header & Mode Switcher */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="flex flex-col gap-4 text-left">
            <div className="font-mono text-xs text-primary uppercase tracking-widest">// NEURAL SKILLS SYSTEM</div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
              Skill <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent text-glow-emerald">Architecture</span> Matrix
            </h2>
            <div className="w-20 h-[2px] bg-gradient-to-r from-primary to-accent mt-1" />
          </div>

          {/* Mode Switcher buttons */}
          <div className="flex glass-panel rounded-lg p-1 border border-primary/15 font-mono text-xs">
            <button
              onClick={() => { Sound.playClick(); setViewMode("3d"); }}
              className={`px-4 py-2 rounded-md transition-all flex items-center gap-2 ${
                viewMode === "3d" ? "bg-primary text-black font-bold shadow-[0_0_10px_#00ff66]" : "text-zinc-400 hover:text-white"
              }`}
            >
              <Globe2 className="w-3.5 h-3.5" />
              <span>3D Sphere</span>
            </button>

            <button
              onClick={() => { Sound.playClick(); setViewMode("radar"); }}
              className={`px-4 py-2 rounded-md transition-all flex items-center gap-2 ${
                viewMode === "radar" ? "bg-primary text-black font-bold shadow-[0_0_10px_#00ff66]" : "text-zinc-400 hover:text-white"
              }`}
            >
              <BarChart2 className="w-3.5 h-3.5" />
              <span>Radar Vector</span>
            </button>

            <button
              onClick={() => { Sound.playClick(); setViewMode("matrix"); }}
              className={`px-4 py-2 rounded-md transition-all flex items-center gap-2 ${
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
          
          {/* Main Visualizer Panel */}
          <div className="lg:col-span-7 flex items-center justify-center min-h-[460px]">
            
            {/* MODE 1: 3D Tag Cloud Sphere */}
            {viewMode === "3d" && (
              <div className="relative flex items-center justify-center">
                <canvas ref={canvasRef} className="max-w-full w-[450px] h-[450px] rounded-full cursor-grab active:cursor-grabbing" />
              </div>
            )}

            {/* MODE 2: Radar Chart Vector */}
            {viewMode === "radar" && (
              <div className="glass-panel rounded-lg p-6 border border-primary/10 w-full max-w-md flex flex-col items-center justify-center relative min-h-[420px] bg-black/40">
                <span className="absolute top-4 left-4 font-mono text-[9px] text-zinc-500 uppercase">// COGNITIVE_CAPABILITY_RADAR.svg</span>
                
                <svg className="w-72 h-72 overflow-visible" viewBox="0 0 200 200">
                  <defs>
                    <radialGradient id="radarGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#00ff66" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#10b981" stopOpacity="0.05" />
                    </radialGradient>
                  </defs>

                  {/* Concentric radar web rings */}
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

                  {/* Axis lines */}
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

                  {/* Value Polygon */}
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
              <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
                {skills.slice(0, 8).map((sk, i) => (
                  <div
                    key={i}
                    onMouseEnter={() => { Sound.playHover(); setHoveredSkill(sk); }}
                    className="glass-panel glass-panel-hover rounded-lg p-3.5 border border-primary/10 flex flex-col gap-2 cursor-pointer"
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
            
            {/* Category legend */}
            <div className="glass-panel rounded-lg p-5 border border-primary/10 flex flex-col gap-3">
              <span className="text-white font-bold tracking-wider text-[10px] uppercase border-b border-primary/10 pb-2">
                // SYSTEM DOMAIN MAPPING
              </span>
              <div className="grid grid-cols-2 gap-2 text-[10px]">
                <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-primary" /><span className="text-zinc-400">Languages (Python, Java...)</span></div>
                <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#10b981]" /><span className="text-zinc-400">AI / ML Frameworks</span></div>
                <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#38bdf8]" /><span className="text-zinc-400">Web & Rest APIs</span></div>
                <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#a78bfa]" /><span className="text-zinc-400">Tools & MLOps</span></div>
              </div>
            </div>

            {/* Hover Inspector Box */}
            <div className="glass-panel rounded-lg p-6 border border-primary/20 min-h-[160px] flex flex-col justify-center gap-3 relative overflow-hidden bg-primary/5">
              {hoveredSkill ? (
                <>
                  <div className="flex justify-between items-center border-b border-primary/10 pb-2">
                    <span className="text-primary font-bold text-sm tracking-wider uppercase text-glow flex items-center gap-2">
                      <Terminal className="w-4 h-4" />
                      {hoveredSkill.name}
                    </span>
                    <span className="bg-primary/10 border border-primary/20 text-primary text-[10px] px-2 py-0.5 rounded font-bold">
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
                  <span>Hover or click on any tag / node to inspect technical parameters.</span>
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
