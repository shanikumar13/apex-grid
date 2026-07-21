"use client";

import { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import { soundManager } from "@/utils/sound";

const SYSTEM_LOGS = [
  "GRID_INIT: ESTABLISHING NODES",
  "SECURE_LAYER: ENCRYPTING TUNNEL",
  "SYNAPSE: INDEXING AI_WEIGHTS",
  "CLUSTER_BOOT: SPINNING COMPUTE",
  "LATENCY_CHECK: SUB_MS ACTIVE",
  "APEX: GRID ONLINE"
];

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [logIndex, setLogIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    // Fast numerical counter
    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 8) + 2;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
      }
      setProgress(current);
      setLogIndex(Math.floor((current / 100) * (SYSTEM_LOGS.length - 1)));
      soundManager?.playTick();
    }, 45);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress < 100) return;

    const container = containerRef.current;
    const text = textRef.current;
    const path = pathRef.current;
    if (!container || !text || !path) return;

    const width = window.innerWidth;
    const height = window.innerHeight;

    const initialCurvePath = `M0 0 L${width} 0 L${width} ${height} Q${width/2} ${height} 0 ${height} Z`;
    const targetCurvePath = `M0 0 L${width} 0 L${width} ${height} Q${width/2} ${height - 150} 0 ${height} Z`;
    const finalCurvePath = `M0 0 L${width} 0 L${width} 0 Q${width/2} 0 0 0 Z`;

    gsap.set(path, { attr: { d: initialCurvePath } });

    const tl = gsap.timeline({
      delay: 0.2,
      onComplete: () => {
        onComplete();
        soundManager?.playChime();
      }
    });

    tl.to(text, {
      opacity: 0,
      y: -30,
      duration: 0.4,
      ease: "power3.inOut"
    });

    tl.to(path, {
      attr: { d: targetCurvePath },
      duration: 0.4,
      ease: "power2.in"
    });

    tl.to(path, {
      attr: { d: finalCurvePath },
      duration: 0.5,
      ease: "power4.out"
    });

    tl.to(container, {
      yPercent: -100,
      duration: 0.7,
      ease: "power4.out"
    }, "-=0.5");

  }, [progress, onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-zinc-950 select-none font-mono"
    >
      {/* Curved slide SVG */}
      <svg className="absolute top-0 left-0 w-full h-[calc(100%+300px)] pointer-events-none z-0">
        <path
          ref={pathRef}
          className="fill-zinc-900"
        />
      </svg>

      <div ref={textRef} className="relative z-10 flex flex-col items-start gap-4 px-8 max-w-sm w-full">
        {/* Monospace System status logs */}
        <div className="flex flex-col gap-1 text-[10px] text-zinc-500 min-h-[40px]">
          <span className="text-amber-500 animate-pulse">&gt; {SYSTEM_LOGS[logIndex]}</span>
          <span>SYS_STATUS: LOADING_KERNEL</span>
        </div>

        {/* Dynamic percentage display */}
        <div className="text-3xl font-bold tracking-wider text-white border-t border-white/10 pt-4 w-full flex justify-between">
          <span>APEX_GRID</span>
          <span className="text-amber-500">[{String(progress).padStart(3, "0")}%]</span>
        </div>

        {/* Cyber Progress Tracker bar */}
        <div className="h-[1px] w-full bg-white/5 overflow-hidden">
          <div
            className="h-full bg-amber-500 transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
