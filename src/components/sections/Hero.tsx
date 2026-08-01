"use client";

import { useEffect, useRef, useState } from "react";
import { Sound } from "@/utils/sound";
import { ArrowRight, Download, Mail, Terminal, Sparkles, Cpu, ShieldCheck, Activity } from "lucide-react";
import * as THREE from "three";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const portraitCardRef = useRef<HTMLDivElement>(null);

  // Typing animation state
  const words = [
    "AI/ML Engineer",
    "Machine Learning Specialist",
    "Deep Learning Architect",
    "Computer Vision Developer",
    "Generative AI Builder"
  ];
  const [currentWordIdx, setCurrentWordIdx] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  // Hologram mouse tilt tracking
  const handleMouseMovePortrait = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!portraitCardRef.current) return;
    const rect = portraitCardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    portraitCardRef.current.style.transform = `perspective(1000px) rotateY(${x * 0.04}deg) rotateX(${-y * 0.04}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeavePortrait = () => {
    if (!portraitCardRef.current) return;
    portraitCardRef.current.style.transform = `perspective(1000px) rotateY(0deg) rotateX(0deg) scale3d(1, 1, 1)`;
  };

  // Typewriting effect loop
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullWord = words[currentWordIdx];

    const tick = () => {
      if (!isDeleting) {
        setCurrentText((prev) => fullWord.substring(0, prev.length + 1));
        setTypingSpeed(90);

        if (currentText === fullWord) {
          timer = setTimeout(() => {
            setIsDeleting(true);
            setTypingSpeed(40);
          }, 2000);
          return;
        }
      } else {
        setCurrentText((prev) => fullWord.substring(0, prev.length - 1));
        setTypingSpeed(30);

        if (currentText === "") {
          setIsDeleting(false);
          setCurrentWordIdx((prev) => (prev + 1) % words.length);
          setTypingSpeed(120);
        }
      }

      timer = setTimeout(tick, typingSpeed);
    };

    timer = setTimeout(tick, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIdx, typingSpeed]);

  // Three.js 3D Neural Network & Orbital Hologram loop
  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const container = canvas.parentElement;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight || 700;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.z = 7;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const sceneGroup = new THREE.Group();
    scene.add(sceneGroup);

    // 1. Particle Cloud
    const particleCount = 700;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 22;
      particlePositions[i + 1] = (Math.random() - 0.5) * 22;
      particlePositions[i + 2] = (Math.random() - 0.5) * 22;
    }

    particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.045,
      color: 0x00ff66,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    sceneGroup.add(particles);

    // 2. Orbital Glowing Rings
    const ringCount = 3;
    const rings: THREE.Line[] = [];
    for (let i = 0; i < ringCount; i++) {
      const radius = 2.2 + i * 0.7;
      const ringGeo = new THREE.RingGeometry(radius, radius + 0.015, 64);
      const edges = new THREE.EdgesGeometry(ringGeo);
      const line = new THREE.LineSegments(
        edges,
        new THREE.LineBasicMaterial({
          color: i === 0 ? 0x00ff66 : 0x10b981,
          transparent: true,
          opacity: 0.35 - i * 0.08,
        })
      );
      line.rotation.x = Math.random() * Math.PI;
      line.rotation.y = Math.random() * Math.PI;
      sceneGroup.add(line);
      rings.push(line);
    }

    // 3. Central AI Brain / Neural Core
    const nodeCount = 55;
    const nodeGeo = new THREE.BufferGeometry();
    const nodePositions: number[] = [];
    const nodeVelocities: { x: number; y: number; z: number }[] = [];

    for (let i = 0; i < nodeCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 1.4 + Math.random() * 0.3;

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      nodePositions.push(x, y, z);
      nodeVelocities.push({
        x: (Math.random() - 0.5) * 0.004,
        y: (Math.random() - 0.5) * 0.004,
        z: (Math.random() - 0.5) * 0.004,
      });
    }

    nodeGeo.setAttribute("position", new THREE.Float32BufferAttribute(nodePositions, 3));
    const nodeMat = new THREE.PointsMaterial({
      size: 0.1,
      color: 0x00ff66,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
    });
    const neuralNodes = new THREE.Points(nodeGeo, nodeMat);
    sceneGroup.add(neuralNodes);

    const lineMat = new THREE.LineBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.18,
      blending: THREE.AdditiveBlending,
    });

    let neuralLines = new THREE.LineSegments();
    sceneGroup.add(neuralLines);

    // Mouse movement interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
      mouseY = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
    };

    window.addEventListener("mousemove", onMouseMove);

    const handleResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight || 700;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    const clock = new THREE.Clock();
    let animId: number;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      sceneGroup.rotation.y = targetX * 0.4;
      sceneGroup.rotation.x = -targetY * 0.25;

      particles.rotation.y += 0.0006;

      rings.forEach((ring, idx) => {
        ring.rotation.z += 0.004 * (idx + 1);
        ring.rotation.x += 0.002 * (idx + 1);
      });

      const posAttr = neuralNodes.geometry.attributes.position as THREE.BufferAttribute;
      const positions = posAttr.array as Float32Array;
      const linePositions: number[] = [];

      for (let i = 0; i < nodeCount; i++) {
        const i3 = i * 3;
        positions[i3] += nodeVelocities[i].x;
        positions[i3 + 1] += nodeVelocities[i].y;
        positions[i3 + 2] += nodeVelocities[i].z;

        const currentDist = Math.sqrt(positions[i3] ** 2 + positions[i3 + 1] ** 2 + positions[i3 + 2] ** 2);
        if (currentDist > 1.7 || currentDist < 1.1) {
          nodeVelocities[i].x *= -1;
          nodeVelocities[i].y *= -1;
          nodeVelocities[i].z *= -1;
        }

        for (let j = i + 1; j < nodeCount; j++) {
          const j3 = j * 3;
          const dist = Math.sqrt(
            (positions[i3] - positions[j3]) ** 2 +
            (positions[i3 + 1] - positions[j3 + 1]) ** 2 +
            (positions[i3 + 2] - positions[j3 + 2]) ** 2
          );

          if (dist < 1.25) {
            linePositions.push(positions[i3], positions[i3 + 1], positions[i3 + 2]);
            linePositions.push(positions[j3], positions[j3 + 1], positions[j3 + 2]);
          }
        }
      }

      posAttr.needsUpdate = true;

      sceneGroup.remove(neuralLines);
      const lineGeo = new THREE.BufferGeometry();
      lineGeo.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
      neuralLines = new THREE.LineSegments(lineGeo, lineMat);
      sceneGroup.add(neuralLines);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
    };
  }, []);

  const handleExplore = () => {
    Sound.playClick();
    Sound.playSweep();
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex flex-col items-center justify-center pt-28 pb-16 overflow-hidden select-none"
    >
      {/* 3D Holographic Canvas Background */}
      <div className="absolute inset-0 w-full h-full z-0 flex items-center justify-center opacity-65 pointer-events-none">
        <canvas ref={canvasRef} className="w-full h-full" />
      </div>

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-6xl px-6 md:px-12 flex flex-col lg:flex-row items-center justify-between gap-12">
        
        {/* Left Column: Hero Narrative */}
        <div className="w-full lg:w-1/2 flex flex-col gap-6 text-center lg:text-left">
          
          {/* Status Pill */}
          <div className="inline-flex self-center lg:self-start items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/25 rounded-full font-mono text-[10px] text-primary tracking-widest uppercase shadow-[0_0_15px_rgba(0,255,102,0.2)]">
            <span className="w-2 h-2 bg-primary rounded-full animate-ping" />
            SYSTEM CORE // ACTIVE OPERATOR
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
            Hi, I am <span className="bg-gradient-to-r from-primary via-emerald-400 to-accent bg-clip-text text-transparent text-glow-emerald">Purusottam Dash</span>
          </h1>

          {/* Typing Subtext */}
          <div className="h-10 flex items-center justify-center lg:justify-start font-mono text-lg sm:text-xl text-primary font-bold text-glow">
            <span>{currentText}</span>
            <span className="w-[3px] h-6 bg-primary ml-1 animate-pulse" />
          </div>

          {/* Description */}
          <p className="max-w-xl text-sm sm:text-base text-zinc-400 leading-relaxed font-sans">
            Building next-generation neural architectures, computer vision pipelines (YOLOv8), and production ML systems that transform complex high-dimensional data into autonomous decision engines.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-2 justify-center lg:justify-start font-mono text-xs">
            <button
              onClick={handleExplore}
              className="flex items-center justify-center gap-2.5 bg-gradient-to-r from-primary to-accent hover:from-primary hover:to-primary text-black font-bold uppercase tracking-widest px-7 py-4 rounded-md transition-all duration-300 shadow-[0_0_20px_rgba(0,255,102,0.35)] hover:shadow-[0_0_30px_rgba(0,255,102,0.7)] cursor-pointer"
            >
              <span>Explore Portfolio</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                Sound.playClick();
                alert("Downloading academic resume packet...");
              }}
              className="flex items-center justify-center gap-2.5 glass-panel border border-primary/20 hover:border-primary/50 text-white font-mono uppercase tracking-widest px-6 py-4 rounded-md transition-all duration-300 cursor-pointer"
            >
              <span>Download Resume</span>
              <Download className="w-4 h-4 text-primary" />
            </button>

            <button
              onClick={() => {
                Sound.playClick();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="flex items-center justify-center gap-2.5 glass-panel border border-primary/20 hover:border-primary/50 text-white font-mono uppercase tracking-widest px-6 py-4 rounded-md transition-all duration-300 cursor-pointer"
            >
              <span>Let's Connect</span>
              <Mail className="w-4 h-4 text-primary" />
            </button>
          </div>

          {/* Quick Technical Badges */}
          <div className="flex flex-wrap gap-2 pt-2 justify-center lg:justify-start font-mono text-[10px] text-zinc-500">
            <span className="px-2.5 py-1 rounded bg-zinc-900/80 border border-zinc-800 text-zinc-400">PyTorch</span>
            <span className="px-2.5 py-1 rounded bg-zinc-900/80 border border-zinc-800 text-zinc-400">TensorFlow</span>
            <span className="px-2.5 py-1 rounded bg-zinc-900/80 border border-zinc-800 text-zinc-400">YOLOv8</span>
            <span className="px-2.5 py-1 rounded bg-zinc-900/80 border border-zinc-800 text-zinc-400">FastAPI</span>
            <span className="px-2.5 py-1 rounded bg-zinc-900/80 border border-zinc-800 text-zinc-400">Next.js</span>
          </div>

        </div>

        {/* Right Column: Floating 3D Holographic Portrait Card */}
        <div className="w-full lg:w-5/12 flex items-center justify-center">
          <div
            ref={portraitCardRef}
            onMouseMove={handleMouseMovePortrait}
            onMouseLeave={handleMouseLeavePortrait}
            className="w-full max-w-sm glass-panel rounded-2xl p-6 border border-primary/20 shadow-[0_0_50px_rgba(0,255,102,0.15)] flex flex-col gap-6 relative transition-transform duration-200 ease-out cursor-pointer group"
          >
            {/* Scanline laser animation overlay */}
            <div className="absolute inset-0 hologram-scanline rounded-2xl pointer-events-none z-20" />
            
            {/* Animated Laser Scanning Line */}
            <div className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent z-20 shadow-[0_0_15px_#00ff66] animate-[grid-move_4s_ease-in-out_infinite_alternate]" />

            {/* Holographic Avatar Header */}
            <div className="relative w-full h-64 rounded-xl border border-primary/25 bg-black/60 overflow-hidden flex flex-col items-center justify-center gap-3 group-hover:border-primary/50 transition-colors">
              
              {/* Sci-fi wireframe mesh circle representing 3D Portrait */}
              <div className="relative w-32 h-32 rounded-full border-2 border-dashed border-primary/40 flex items-center justify-center animate-[spin_20s_linear_infinite]">
                <div className="w-24 h-24 rounded-full border border-accent/60 flex items-center justify-center animate-[spin_10s_linear_infinite_reverse]">
                  <Cpu className="w-10 h-10 text-primary animate-pulse" />
                </div>
              </div>

              {/* Hologram details */}
              <div className="flex flex-col items-center text-center font-mono">
                <span className="text-white text-xs font-bold tracking-widest uppercase">PURUSOTTAM DASH</span>
                <span className="text-primary text-[9px] tracking-wider">AI/ML ENGINEER // ID-2026</span>
              </div>

              {/* Holographic matrix badge */}
              <div className="absolute top-3 right-3 flex items-center gap-1 font-mono text-[8px] text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded">
                <Activity className="w-3 h-3 animate-ping" />
                <span>ONLINE</span>
              </div>
            </div>

            {/* Diagnostics details */}
            <div className="flex flex-col gap-2 font-mono text-[10px] text-zinc-400">
              <div className="flex justify-between border-b border-primary/10 pb-1.5">
                <span className="text-zinc-500">NEURAL MESH:</span>
                <span className="text-primary font-bold">OPTIMIZED (60 FPS)</span>
              </div>
              <div className="flex justify-between border-b border-primary/10 pb-1.5">
                <span className="text-zinc-500">DOMAINS:</span>
                <span className="text-white">CV / DEEP LEARNING / NLP</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">STATUS:</span>
                <span className="text-accent font-bold">READY FOR RECRUITMENT</span>
              </div>
            </div>

            {/* Card footer */}
            <div className="flex items-center justify-between font-mono text-[9px] text-zinc-500 border-t border-primary/10 pt-3">
              <span>HOLOGRAPHIC VERIFICATION</span>
              <ShieldCheck className="w-4 h-4 text-primary" />
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
