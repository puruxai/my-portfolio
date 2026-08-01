"use client";

import { useEffect, useState, useRef } from "react";
import { Sound } from "@/utils/sound";

export default function CustomCursor() {
  const [mounted, setMounted] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);

    const mousePos = { x: 0, y: 0 };
    const ringPos = { x: 0, y: 0 };

    const onMouseMove = (e: MouseEvent) => {
      mousePos.x = e.clientX;
      mousePos.y = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mousePos.x}px, ${mousePos.y}px)`;
      }
    };

    const onMouseDown = () => {
      setClicked(true);
      Sound.playClick();
    };

    const onMouseUp = () => {
      setClicked(false);
    };

    // Interpolate the ring position for smooth lag effect
    let animationFrameId: number;
    const updateRing = () => {
      const ease = 0.15; // smooth lag factor
      ringPos.x += (mousePos.x - ringPos.x) * ease;
      ringPos.y += (mousePos.y - ringPos.y) * ease;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringPos.x}px, ${ringPos.y}px)`;
      }

      animationFrameId = requestAnimationFrame(updateRing);
    };

    // Attach class to HTML element to hide default cursor
    document.documentElement.classList.add("custom-cursor-active");

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);

    // Watch for hovered links, buttons, and custom triggers
    const onMouseOverTargets = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target &&
        (target.tagName === "A" ||
          target.tagName === "BUTTON" ||
          target.closest("button") ||
          target.closest("a") ||
          target.getAttribute("role") === "button" ||
          target.classList.contains("interactive-element"))
      ) {
        setHovered(true);
        // Play hover sound with debouncing or on entry
        if (target !== window.lastHoveredTarget) {
          Sound.playHover();
          window.lastHoveredTarget = target;
        }
      } else {
        setHovered(false);
        window.lastHoveredTarget = null;
      }
    };

    window.addEventListener("mouseover", onMouseOverTargets);
    updateRing();

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("mouseover", onMouseOverTargets);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  if (!mounted) return null;

  return (
    <>
      {/* Outer glowing ring */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 w-8 h-8 -mt-4 -ml-4 rounded-full pointer-events-none z-50 transition-all duration-150 ease-out border ${
          hovered
            ? "border-primary bg-primary/10 w-12 h-12 -mt-6 -ml-6 shadow-[0_0_15px_rgba(0,255,102,0.4)]"
            : "border-primary/40 bg-transparent shadow-[0_0_5px_rgba(0,255,102,0.1)]"
        } ${clicked ? "scale-90 opacity-80" : "scale-100 opacity-100"}`}
        style={{
          transform: "translate(-100px, -100px)",
        }}
      />
      {/* Inner precise dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 w-2.5 h-2.5 -mt-1.25 -ml-1.25 bg-primary rounded-full pointer-events-none z-50 shadow-[0_0_8px_rgba(0,255,102,0.8)] ${
          hovered ? "scale-50 bg-accent shadow-[0_0_8px_rgba(16,185,129,0.8)]" : ""
        }`}
        style={{
          transform: "translate(-100px, -100px)",
        }}
      />
    </>
  );
}

// Global declaration to track last hovered target
declare global {
  interface Window {
    lastHoveredTarget: HTMLElement | null;
  }
}
