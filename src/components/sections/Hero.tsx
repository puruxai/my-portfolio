"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Sound } from "@/utils/sound";
import { 
  ArrowRight, Download, Mail, Terminal, Sparkles, Cpu, ShieldCheck, Activity,
  Globe, Zap, Layers, Code, Play, CheckCircle2
} from "lucide-react";
import { GitHub, LinkedIn } from "@/components/icons";
import * as THREE from "three";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const portraitCardRef = useRef<HTMLDivElement>(null);
  const heroContainerRef = useRef<HTMLDivElement>(null);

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
  const [typingSpeed, setTypingSpeed] = useState(90);

  // Floating code snippets for 3D environment overlays
  const codeSnippets = [
    "import torch.nn as nn",
    "model = YOLOv8('fire_seg.pt')",
    "optimizer.zero_grad()",
    "loss.backward()",
    "AQI_pred = LSTM(x_val)",
    "FastAPI(title='SwipeX AI')"
  ];

  // Mouse Parallax movement tracking for photo & 3D camera
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!portraitCardRef.current || !heroContainerRef.current) return;
    const rect = heroContainerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);

    // Subtle realistic tilt & translate on photo frame
    portraitCardRef.current.style.transform = `perspective(1200px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translate3d(${x * 12}px, ${y * 12}px, 0px)`;
  };

  const handleMouseLeave = () => {
    if (!portraitCardRef.current) return;
    portraitCardRef.current.style.transform = `perspective(1200px) rotateY(0deg) rotateX(0deg) translate3d(0px, 0px, 0px)`;
  };

  // Typing effect loop
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullWord = words[currentWordIdx];

    const tick = () => {
      if (!isDeleting) {
        setCurrentText((prev) => fullWord.substring(0, prev.length + 1));
        setTypingSpeed(75);

        if (currentText === fullWord) {
          timer = setTimeout(() => {
            setIsDeleting(true);
            setTypingSpeed(35);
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

  // Three.js Full 3D AI Command Center Environment (Neural Mesh, Particles, Digital Grid, Floating Cubes, Light Rays)
  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const container = canvas.parentElement;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight || 800;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.5);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const sceneGroup = new THREE.Group();
    scene.add(sceneGroup);

    // 1. Digital Grid Floor
    const gridHelper = new THREE.GridHelper(30, 40, 0x00ff66, 0x10b981);
    gridHelper.position.y = -3.2;
    gridHelper.rotation.x = 0.05;
    (gridHelper.material as THREE.Material).transparent = true;
    (gridHelper.material as THREE.Material).opacity = 0.25;
    sceneGroup.add(gridHelper);

    // 2. Additive 3D Data Particle Cloud
    const particleCount = 900;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 28;
      particlePositions[i + 1] = (Math.random() - 0.5) * 28;
      particlePositions[i + 2] = (Math.random() - 0.5) * 28;
    }

    particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.05,
      color: 0x00ff66,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    sceneGroup.add(particles);

    // 3. Central Rotating 3D AI Wireframe Brain / Core
    const brainGeo = new THREE.IcosahedronGeometry(1.6, 2);
    const brainMat = new THREE.MeshBasicMaterial({
      color: 0x00ff66,
      wireframe: true,
      transparent: true,
      opacity: 0.2,
    });
    const brainMesh = new THREE.Mesh(brainGeo, brainMat);
    brainMesh.position.set(0, 0.2, -1);
    sceneGroup.add(brainMesh);

    // 4. Orbital Concentric Holographic Rings & Hexagonal Mesh
    const ringGroup = new THREE.Group();
    const ringCount = 4;
    const rings: THREE.Line[] = [];

    for (let i = 0; i < ringCount; i++) {
      const radius = 2.0 + i * 0.6;
      const ringGeo = new THREE.RingGeometry(radius, radius + 0.015, 64);
      const edges = new THREE.EdgesGeometry(ringGeo);
      const line = new THREE.LineSegments(
        edges,
        new THREE.LineBasicMaterial({
          color: i % 2 === 0 ? 0x00ff66 : 0x10b981,
          transparent: true,
          opacity: 0.35 - i * 0.06,
        })
      );
      line.rotation.x = Math.PI / 2 + (Math.random() - 0.5) * 0.5;
      line.rotation.y = (Math.random() - 0.5) * 0.5;
      ringGroup.add(line);
      rings.push(line);
    }
    ringGroup.position.set(0, 0, -1);
    sceneGroup.add(ringGroup);

    // 5. Floating Geometric Data Cubes
    const cubeCount = 12;
    const cubes: THREE.Mesh[] = [];
    const cubeGeo = new THREE.BoxGeometry(0.2, 0.2, 0.2);

    for (let i = 0; i < cubeCount; i++) {
      const cubeMat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0x00ff66 : 0x10b981,
        wireframe: true,
        transparent: true,
        opacity: 0.4,
      });
      const cube = new THREE.Mesh(cubeGeo, cubeMat);
      cube.position.set(
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 8
      );
      sceneGroup.add(cube);
      cubes.push(cube);
    }

    // 6. Neural Network Synaptic Nodes
    const nodeCount = 65;
    const nodeGeo = new THREE.BufferGeometry();
    const nodePositions: number[] = [];
    const nodeVelocities: { x: number; y: number; z: number }[] = [];

    for (let i = 0; i < nodeCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 1.6 + Math.random() * 0.4;

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi) - 1;

      nodePositions.push(x, y, z);
      nodeVelocities.push({
        x: (Math.random() - 0.5) * 0.003,
        y: (Math.random() - 0.5) * 0.003,
        z: (Math.random() - 0.5) * 0.003,
      });
    }

    nodeGeo.setAttribute("position", new THREE.Float32BufferAttribute(nodePositions, 3));
    const nodeMat = new THREE.PointsMaterial({
      size: 0.08,
      color: 0x00ff66,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
    });
    const neuralNodes = new THREE.Points(nodeGeo, nodeMat);
    sceneGroup.add(neuralNodes);

    const lineMat = new THREE.LineBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
    });

    let neuralLines = new THREE.LineSegments();
    sceneGroup.add(neuralLines);

    // Mouse movement camera inertia
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const onMouseMoveWindow = (e: MouseEvent) => {
      mouseX = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
      mouseY = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
    };

    window.addEventListener("mousemove", onMouseMoveWindow);

    const handleResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight || 800;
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

      sceneGroup.rotation.y = targetX * 0.35;
      sceneGroup.rotation.x = -targetY * 0.2;

      particles.rotation.y += 0.0008;
      brainMesh.rotation.y += 0.003;
      brainMesh.rotation.x += 0.001;

      rings.forEach((ring, idx) => {
        ring.rotation.z += 0.003 * (idx + 1);
        ring.rotation.x += 0.001 * (idx + 1);
      });

      cubes.forEach((cube) => {
        cube.rotation.x += 0.01;
        cube.rotation.y += 0.01;
      });

      const posAttr = neuralNodes.geometry.attributes.position as THREE.BufferAttribute;
      const positions = posAttr.array as Float32Array;
      const linePositions: number[] = [];

      for (let i = 0; i < nodeCount; i++) {
        const i3 = i * 3;
        positions[i3] += nodeVelocities[i].x;
        positions[i3 + 1] += nodeVelocities[i].y;
        positions[i3 + 2] += nodeVelocities[i].z;

        const currentDist = Math.sqrt(positions[i3] ** 2 + positions[i3 + 1] ** 2 + (positions[i3 + 2] + 1) ** 2);
        if (currentDist > 2.2 || currentDist < 1.1) {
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

          if (dist < 1.35) {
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
      window.removeEventListener("mousemove", onMouseMoveWindow);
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
      ref={heroContainerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      id="hero"
      className="relative w-full min-h-screen flex flex-col items-center justify-center pt-24 pb-16 overflow-hidden select-none"
    >
      {/* Real-Time 3D WebGL Canvas Background */}
      <div className="absolute inset-0 w-full h-full z-0 flex items-center justify-center opacity-80 pointer-events-none">
        <canvas ref={canvasRef} className="w-full h-full" />
      </div>

      {/* Floating Holographic Matrix Data Streams Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#02040a]/40 via-transparent to-[#02040a] pointer-events-none z-0" />
      <div className="absolute top-[10%] left-[5%] w-72 h-72 bg-primary/10 blur-[130px] rounded-full pointer-events-none z-0 animate-pulse" />
      <div className="absolute bottom-[10%] right-[5%] w-96 h-96 bg-accent/10 blur-[150px] rounded-full pointer-events-none z-0" />

      {/* Code Snippets Floating overlay cards */}
      <div className="hidden lg:block absolute left-8 top-1/3 z-10 font-mono text-[9px] text-primary/70 glass-panel p-3 rounded-lg border border-primary/20 bg-black/60 shadow-[0_0_20px_rgba(0,255,102,0.15)] animate-pulse">
        <div className="flex items-center gap-1.5 border-b border-primary/10 pb-1.5 mb-1.5 text-zinc-400">
          <Code className="w-3 h-3 text-primary" />
          <span>NEURAL_LAYER.py</span>
        </div>
        <pre className="text-[9px] leading-tight text-primary">
          {codeSnippets[0]}<br />
          {codeSnippets[1]}<br />
          {codeSnippets[2]}
        </pre>
      </div>

      <div className="hidden lg:block absolute right-8 bottom-1/3 z-10 font-mono text-[9px] text-primary/70 glass-panel p-3 rounded-lg border border-primary/20 bg-black/60 shadow-[0_0_20px_rgba(0,255,102,0.15)] animate-pulse">
        <div className="flex items-center gap-1.5 border-b border-primary/10 pb-1.5 mb-1.5 text-zinc-400">
          <Cpu className="w-3 h-3 text-accent" />
          <span>MODEL_EVAL.py</span>
        </div>
        <pre className="text-[9px] leading-tight text-accent">
          {codeSnippets[3]}<br />
          {codeSnippets[4]}<br />
          {codeSnippets[5]}
        </pre>
      </div>

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-6xl px-6 md:px-12 flex flex-col lg:flex-row items-center justify-between gap-12">
        
        {/* Left Column: Hero Narrative */}
        <div className="w-full lg:w-1/2 flex flex-col gap-6 text-center lg:text-left">
          
          {/* Status Badge */}
          <div className="inline-flex self-center lg:self-start items-center gap-2 px-3.5 py-1.5 bg-primary/10 border border-primary/25 rounded-full font-mono text-[10px] text-primary tracking-widest uppercase shadow-[0_0_15px_rgba(0,255,102,0.25)]">
            <span className="w-2 h-2 bg-primary rounded-full animate-ping" />
            <span>AI COMMAND CENTER // BHUBANESWAR, INDIA</span>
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
          <p className="max-w-xl text-sm sm:text-base text-zinc-300 leading-relaxed font-sans">
            Computer Science (AI & ML) undergraduate at ITER, SOA University. Hands-on experience building custom YOLOv8 vision models, LSTM/GRU time-series forecasters, and production full-stack AI platforms.
          </p>

          {/* Action Buttons Grid (View Projects, Download Resume, Contact Me, GitHub, LinkedIn) */}
          <div className="flex flex-wrap gap-3 mt-2 justify-center lg:justify-start font-mono text-xs">
            
            <button
              onClick={() => handleNav("projects")}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-accent hover:from-primary hover:to-primary text-black font-bold uppercase tracking-widest px-6 py-3.5 rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(0,255,102,0.4)] hover:shadow-[0_0_30px_rgba(0,255,102,0.8)] cursor-pointer"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                Sound.playClick();
                alert("Downloading Purusottam Dash Academic Resume Packet...");
              }}
              className="flex items-center justify-center gap-2 glass-panel border border-primary/25 hover:border-primary/60 text-white font-mono uppercase tracking-widest px-5 py-3.5 rounded-xl transition-all duration-300 cursor-pointer"
            >
              <span>Download Resume</span>
              <Download className="w-4 h-4 text-primary" />
            </button>

            <button
              onClick={() => handleNav("contact")}
              className="flex items-center justify-center gap-2 glass-panel border border-primary/25 hover:border-primary/60 text-white font-mono uppercase tracking-widest px-5 py-3.5 rounded-xl transition-all duration-300 cursor-pointer"
            >
              <span>Contact Me</span>
              <Mail className="w-4 h-4 text-primary" />
            </button>

            <a
              href="https://github.com/puruxai"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => Sound.playClick()}
              className="flex items-center justify-center gap-2 glass-panel border border-primary/25 hover:border-primary/60 text-white font-mono uppercase tracking-widest px-4 py-3.5 rounded-xl transition-all duration-300 cursor-pointer"
            >
              <GitHub className="w-4 h-4 text-primary" />
              <span>GitHub</span>
            </a>

            <a
              href="https://www.linkedin.com/in/purusottam-dash-b51a3a329"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => Sound.playClick()}
              className="flex items-center justify-center gap-2 glass-panel border border-primary/25 hover:border-primary/60 text-white font-mono uppercase tracking-widest px-4 py-3.5 rounded-xl transition-all duration-300 cursor-pointer"
            >
              <LinkedIn className="w-4 h-4 text-primary" />
              <span>LinkedIn</span>
            </a>

          </div>

          {/* Technical Chips */}
          <div className="flex flex-wrap gap-2 pt-2 justify-center lg:justify-start font-mono text-[10px] text-zinc-500">
            <span className="px-2.5 py-1 rounded bg-zinc-900/90 border border-zinc-800 text-zinc-400">Python</span>
            <span className="px-2.5 py-1 rounded bg-zinc-900/90 border border-zinc-800 text-zinc-400">TensorFlow</span>
            <span className="px-2.5 py-1 rounded bg-zinc-900/90 border border-zinc-800 text-zinc-400">PyTorch</span>
            <span className="px-2.5 py-1 rounded bg-zinc-900/90 border border-zinc-800 text-zinc-400">YOLOv8</span>
            <span className="px-2.5 py-1 rounded bg-zinc-900/90 border border-zinc-800 text-zinc-400">FastAPI</span>
            <span className="px-2.5 py-1 rounded bg-zinc-900/90 border border-zinc-800 text-zinc-400">React</span>
          </div>

        </div>

        {/* Right Column: Real Professional Portrait on Floating Circular Holographic Platform */}
        <div className="w-full lg:w-5/12 flex items-center justify-center">
          <div
            ref={portraitCardRef}
            className="w-full max-w-sm glass-panel rounded-2xl p-6 border border-primary/30 shadow-[0_0_60px_rgba(0,255,102,0.25)] flex flex-col gap-5 relative transition-transform duration-300 ease-out cursor-pointer group bg-black/70 backdrop-blur-xl animate-[float_6s_ease-in-out_infinite]"
          >
            {/* Holographic laser scanline beam */}
            <div className="absolute inset-0 hologram-scanline rounded-2xl pointer-events-none z-20 opacity-60" />
            <div className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent z-20 shadow-[0_0_18px_#00ff66] animate-[grid-move_3.5s_ease-in-out_infinite_alternate]" />

            {/* Realistic User Photo Cutout Display */}
            <div className="relative w-full h-80 rounded-xl border border-primary/35 bg-zinc-950 overflow-hidden flex items-center justify-center group-hover:border-primary/70 transition-colors shadow-[inner_0_0_30px_rgba(0,255,102,0.2)]">
              <Image
                src="/purusottam_photo.jpg"
                alt="Purusottam Dash - AI/ML Engineer"
                fill
                priority
                className="object-cover object-top group-hover:scale-105 transition-transform duration-500 filter brightness-105 contrast-105"
              />

              {/* Soft Green Rim Light Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/20 pointer-events-none" />
              <div className="absolute inset-0 border border-primary/30 rounded-xl pointer-events-none shadow-[inset_0_0_20px_rgba(0,255,102,0.25)]" />

              {/* Live Status indicator */}
              <div className="absolute top-3 right-3 flex items-center gap-1.5 font-mono text-[8px] text-primary bg-black/85 border border-primary/35 px-2.5 py-1 rounded-full shadow-[0_0_12px_rgba(0,255,102,0.35)] z-10">
                <Activity className="w-3 h-3 animate-ping text-primary" />
                <span>OPEN FOR INTERNSHIPS</span>
              </div>

              {/* Circular Holographic Platform Base Glow */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-48 h-8 rounded-full border border-primary/50 bg-primary/10 blur-[4px] shadow-[0_0_25px_#00ff66] pointer-events-none z-10 animate-pulse flex items-center justify-center font-mono text-[7px] text-primary">
                <span>CIRCULAR HOLOGRAPHIC PLATFORM</span>
              </div>
            </div>

            {/* Bio Metadata Telemetry Panel */}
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
                <span className="text-zinc-500">INSTITUTION:</span>
                <span className="text-zinc-300">ITER, SOA UNIVERSITY</span>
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
