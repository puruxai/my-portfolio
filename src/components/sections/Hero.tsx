"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Sound } from "@/utils/sound";
import { ArrowRight, Download, Mail, Terminal, Sparkles, Cpu, ShieldCheck, Activity } from "lucide-react";
import { GitHub, LinkedIn } from "@/components/icons";
import * as THREE from "three";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const portraitCardRef = useRef<HTMLDivElement>(null);

  // Exact typing animation words requested by user
  const words = [
    "AI/ML Engineer",
    "Machine Learning Engineer",
    "Deep Learning Engineer",
    "Computer Vision Developer",
    "Generative AI Builder",
    "Data Science Enthusiast"
  ];
  const [currentWordIdx, setCurrentWordIdx] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  // 3D tilt on portrait card
  const handleMouseMovePortrait = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!portraitCardRef.current) return;
    const rect = portraitCardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    portraitCardRef.current.style.transform = `perspective(1000px) rotateY(${x * 0.05}deg) rotateX(${-y * 0.05}deg) scale3d(1.03, 1.03, 1.03)`;
  };

  const handleMouseLeavePortrait = () => {
    if (!portraitCardRef.current) return;
    portraitCardRef.current.style.transform = `perspective(1000px) rotateY(0deg) rotateX(0deg) scale3d(1, 1, 1)`;
  };

  // Typing effect loop
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullWord = words[currentWordIdx];

    const tick = () => {
      if (!isDeleting) {
        setCurrentText((prev) => fullWord.substring(0, prev.length + 1));
        setTypingSpeed(80);

        if (currentText === fullWord) {
          timer = setTimeout(() => {
            setIsDeleting(true);
            setTypingSpeed(40);
          }, 1800);
          return;
        }
      } else {
        setCurrentText((prev) => fullWord.substring(0, prev.length - 1));
        setTypingSpeed(30);

        if (currentText === "") {
          setIsDeleting(false);
          setCurrentWordIdx((prev) => (prev + 1) % words.length);
          setTypingSpeed(110);
        }
      }

      timer = setTimeout(tick, typingSpeed);
    };

    timer = setTimeout(tick, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIdx, typingSpeed]);

  // Three.js Neural Network & Particle Canvas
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
    const particleCount = 800;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 24;
      particlePositions[i + 1] = (Math.random() - 0.5) * 24;
      particlePositions[i + 2] = (Math.random() - 0.5) * 24;
    }

    particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.045,
      color: 0x00ff66,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    sceneGroup.add(particles);

    // 2. Orbital Glowing Holographic Rings
    const ringCount = 3;
    const rings: THREE.Line[] = [];
    for (let i = 0; i < ringCount; i++) {
      const radius = 2.4 + i * 0.7;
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

    // 3. Central AI Brain / Neural Core Nodes
    const nodeCount = 60;
    const nodeGeo = new THREE.BufferGeometry();
    const nodePositions: number[] = [];
    const nodeVelocities: { x: number; y: number; z: number }[] = [];

    for (let i = 0; i < nodeCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 1.5 + Math.random() * 0.3;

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
      size: 0.09,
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

      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      sceneGroup.rotation.y = targetX * 0.4;
      sceneGroup.rotation.x = -targetY * 0.25;

      particles.rotation.y += 0.0006;

      rings.forEach((ring, idx) => {
        ring.rotation.z += 0.003 * (idx + 1);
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
        if (currentDist > 1.8 || currentDist < 1.1) {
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

  const handleNav = (id: string) => {
    Sound.playClick();
    Sound.playSweep();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex flex-col items-center justify-center pt-28 pb-16 overflow-hidden select-none"
    >
      {/* 3D Holographic Canvas Background */}
      <div className="absolute inset-0 w-full h-full z-0 flex items-center justify-center opacity-70 pointer-events-none">
        <canvas ref={canvasRef} className="w-full h-full" />
      </div>

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-6xl px-6 md:px-12 flex flex-col lg:flex-row items-center justify-between gap-12">
        
        {/* Left Column: Hero Narrative */}
        <div className="w-full lg:w-1/2 flex flex-col gap-6 text-center lg:text-left">
          
          {/* Status Pill */}
          <div className="inline-flex self-center lg:self-start items-center gap-2 px-3.5 py-1.5 bg-primary/10 border border-primary/25 rounded-full font-mono text-[10px] text-primary tracking-widest uppercase shadow-[0_0_15px_rgba(0,255,102,0.25)]">
            <span className="w-2 h-2 bg-primary rounded-full animate-ping" />
            <span>AI/ML ENGINEERING STUDENT // BHUBANESWAR, INDIA</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
            Hi, I am <span className="bg-gradient-to-r from-primary via-emerald-400 to-accent bg-clip-text text-transparent text-glow-emerald">Purusottam Dash</span>
          </h1>

          {/* Typing Subtext */}
          <div className="h-10 flex items-center justify-center lg:justify-start font-mono text-lg sm:text-xl text-primary font-bold text-glow">
            <span>{currentText}</span>
            <span className="w-[3px] h-6 bg-primary ml-1 animate-pulse" />
          </div>

          {/* Profile Bio */}
          <p className="max-w-xl text-sm sm:text-base text-zinc-400 leading-relaxed font-sans">
            Computer Science (AI & ML) undergraduate at ITER, SOA University. Hands-on experience building custom YOLOv8 vision models, LSTM/GRU time-series forecasters, and production full-stack AI platforms.
          </p>

          {/* Action Buttons Grid (View Projects, Download Resume, Contact Me, GitHub, LinkedIn) */}
          <div className="flex flex-wrap gap-3 mt-2 justify-center lg:justify-start font-mono text-xs">
            
            <button
              onClick={() => handleNav("projects")}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-accent hover:from-primary hover:to-primary text-black font-bold uppercase tracking-widest px-6 py-3.5 rounded-md transition-all duration-300 shadow-[0_0_20px_rgba(0,255,102,0.35)] hover:shadow-[0_0_30px_rgba(0,255,102,0.7)] cursor-pointer"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                Sound.playClick();
                alert("Downloading Purusottam Dash Academic Resume Packet...");
              }}
              className="flex items-center justify-center gap-2 glass-panel border border-primary/20 hover:border-primary/50 text-white font-mono uppercase tracking-widest px-5 py-3.5 rounded-md transition-all duration-300 cursor-pointer"
            >
              <span>Download Resume</span>
              <Download className="w-4 h-4 text-primary" />
            </button>

            <button
              onClick={() => handleNav("contact")}
              className="flex items-center justify-center gap-2 glass-panel border border-primary/20 hover:border-primary/50 text-white font-mono uppercase tracking-widest px-5 py-3.5 rounded-md transition-all duration-300 cursor-pointer"
            >
              <span>Contact Me</span>
              <Mail className="w-4 h-4 text-primary" />
            </button>

            <a
              href="https://github.com/puruxai"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => Sound.playClick()}
              className="flex items-center justify-center gap-2 glass-panel border border-primary/20 hover:border-primary/50 text-white font-mono uppercase tracking-widest px-4 py-3.5 rounded-md transition-all duration-300 cursor-pointer"
            >
              <GitHub className="w-4 h-4 text-primary" />
              <span>GitHub</span>
            </a>

            <a
              href="https://www.linkedin.com/in/purusottam-dash-b51a3a329"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => Sound.playClick()}
              className="flex items-center justify-center gap-2 glass-panel border border-primary/20 hover:border-primary/50 text-white font-mono uppercase tracking-widest px-4 py-3.5 rounded-md transition-all duration-300 cursor-pointer"
            >
              <LinkedIn className="w-4 h-4 text-primary" />
              <span>LinkedIn</span>
            </a>

          </div>

          {/* Tech badges */}
          <div className="flex flex-wrap gap-2 pt-2 justify-center lg:justify-start font-mono text-[10px] text-zinc-500">
            <span className="px-2.5 py-1 rounded bg-zinc-900/80 border border-zinc-800 text-zinc-400">Python</span>
            <span className="px-2.5 py-1 rounded bg-zinc-900/80 border border-zinc-800 text-zinc-400">TensorFlow</span>
            <span className="px-2.5 py-1 rounded bg-zinc-900/80 border border-zinc-800 text-zinc-400">PyTorch</span>
            <span className="px-2.5 py-1 rounded bg-zinc-900/80 border border-zinc-800 text-zinc-400">YOLOv8</span>
            <span className="px-2.5 py-1 rounded bg-zinc-900/80 border border-zinc-800 text-zinc-400">FastAPI</span>
            <span className="px-2.5 py-1 rounded bg-zinc-900/80 border border-zinc-800 text-zinc-400">React</span>
          </div>

        </div>

        {/* Right Column: Professional Portrait in Holographic 3D Tilt Frame */}
        <div className="w-full lg:w-5/12 flex items-center justify-center">
          <div
            ref={portraitCardRef}
            onMouseMove={handleMouseMovePortrait}
            onMouseLeave={handleMouseLeavePortrait}
            className="w-full max-w-sm glass-panel rounded-2xl p-6 border border-primary/25 shadow-[0_0_50px_rgba(0,255,102,0.2)] flex flex-col gap-5 relative transition-transform duration-200 ease-out cursor-pointer group bg-black/60"
          >
            {/* Hologram scanline & animated laser beam */}
            <div className="absolute inset-0 hologram-scanline rounded-2xl pointer-events-none z-20" />
            <div className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent z-20 shadow-[0_0_15px_#00ff66] animate-[grid-move_4s_ease-in-out_infinite_alternate]" />

            {/* Professional Portrait Image Frame */}
            <div className="relative w-full h-72 rounded-xl border border-primary/30 bg-zinc-950 overflow-hidden flex items-center justify-center group-hover:border-primary/60 transition-colors">
              <Image
                src="/profile.jpg"
                alt="Purusottam Dash - AI/ML Engineer"
                fill
                priority
                className="object-cover object-center group-hover:scale-105 transition-transform duration-500 filter brightness-105 contrast-105"
              />

              {/* Hologram overlay vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

              {/* Live Status indicator */}
              <div className="absolute top-3 right-3 flex items-center gap-1.5 font-mono text-[8px] text-primary bg-black/80 border border-primary/30 px-2.5 py-1 rounded-full shadow-[0_0_10px_rgba(0,255,102,0.3)]">
                <Activity className="w-3 h-3 animate-ping" />
                <span>OPEN FOR INTERNSHIPS</span>
              </div>
            </div>

            {/* Bio Metadata Panel */}
            <div className="flex flex-col gap-2 font-mono text-[10px] text-zinc-400">
              <div className="flex justify-between border-b border-primary/10 pb-1.5">
                <span className="text-zinc-500">OPERATOR:</span>
                <span className="text-white font-bold">PURUSOTTAM DASH</span>
              </div>
              <div className="flex justify-between border-b border-primary/10 pb-1.5">
                <span className="text-zinc-500">DEGREE:</span>
                <span className="text-primary font-bold">B.TECH CSE (AI & ML)</span>
              </div>
              <div className="flex justify-between border-b border-primary/10 pb-1.5">
                <span className="text-zinc-500">LOCATION:</span>
                <span className="text-zinc-300">BHUBANESWAR, INDIA</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">INTERNSHIPS:</span>
                <span className="text-accent font-bold">INFOSYS & iNEUBYTES</span>
              </div>
            </div>

            {/* Card footer verification */}
            <div className="flex items-center justify-between font-mono text-[9px] text-zinc-500 border-t border-primary/10 pt-3">
              <span>HOLOGRAPHIC ID // 2024-2028</span>
              <ShieldCheck className="w-4 h-4 text-primary" />
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
