"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, Terminal } from "lucide-react";
import Magnetic from "../Magnetic";
import { soundManager } from "@/utils/sound";

interface NodeItem {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  label: string;
}

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRefs = useRef<(HTMLDivElement | null)[]>([]);
  const svgRef = useRef<SVGSVGElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  
  const [nodes, setNodes] = useState<NodeItem[]>([]);
  const [activeLogs, setActiveLogs] = useState<string[]>([]);
  const [nodesCount, setNodesCount] = useState(0);
  const [latency, setLatency] = useState(0.00);

  const mouseCoords = useRef({ x: 0, y: 0, hover: false });

  // Numerical counters animation on mount
  useEffect(() => {
    let currentNodes = 0;
    const nodesInterval = setInterval(() => {
      currentNodes += 20;
      if (currentNodes >= 1240) {
        currentNodes = 1240;
        clearInterval(nodesInterval);
      }
      setNodesCount(currentNodes);
    }, 20);

    let currentLat = 0.00;
    const latInterval = setInterval(() => {
      currentLat += 0.003;
      if (currentLat >= 0.12) {
        currentLat = 0.12;
        clearInterval(latInterval);
      }
      setLatency(parseFloat(currentLat.toFixed(2)));
    }, 30);

    return () => {
      clearInterval(nodesInterval);
      clearInterval(latInterval);
    };
  }, []);

  // Generate logs ticker
  useEffect(() => {
    const logs = [
      "ESTABLISHING CONTEXT: APEX_CELL_A",
      "REALLOCATING COMPUTE CLUSTERS",
      "LATENCY OPTIMIZED AT 0.12ms",
      "SECURE SHIELD: INTEGRITY SECURED",
      "SYNC ENGINE ACTIVATED",
      "DISPATCHING AUTONOMIC SYSTEM AGENT"
    ];
    
    const interval = setInterval(() => {
      const log = `[${new Date().toLocaleTimeString("en-US", { hour12: false })}] ${
        logs[Math.floor(Math.random() * logs.length)]
      }`;
      setActiveLogs((prev) => [log, ...prev].slice(0, 5));
    }, 1800);

    return () => clearInterval(interval);
  }, []);

  // Initialize and animate SVG network graph nodes
  useEffect(() => {
    const width = 600;
    const height = 450;
    const initialNodes: NodeItem[] = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: Math.random() * (width - 100) + 50,
      y: Math.random() * (height - 100) + 50,
      vx: (Math.random() - 0.5) * 1.5,
      vy: (Math.random() - 0.5) * 1.5,
      label: `CELL_0${i + 1}`,
    }));
    setNodes(initialNodes);

    let animationFrameId: number;

    const animateNodes = () => {
      setNodes((prevNodes) =>
        prevNodes.map((node) => {
          let nx = node.x + node.vx;
          let ny = node.y + node.vy;
          let nvx = node.vx;
          let nvy = node.vy;

          if (nx < 20 || nx > width - 20) nvx = -nvx;
          if (ny < 20 || ny > height - 20) nvy = -nvy;

          if (mouseCoords.current.hover) {
            const dx = mouseCoords.current.x - nx;
            const dy = mouseCoords.current.y - ny;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 180) {
              nvx += (dx / dist) * 0.08;
              nvy += (dy / dist) * 0.08;
            }
          }

          nvx = Math.max(-2, Math.min(2, nvx * 0.98));
          nvy = Math.max(-2, Math.min(2, nvy * 0.98));

          return {
            ...node,
            x: nx,
            y: ny,
            vx: nvx,
            vy: nvy,
          };
        })
      );
      animationFrameId = requestAnimationFrame(animateNodes);
    };

    animationFrameId = requestAnimationFrame(animateNodes);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  // Parallax background grid shift and entry animation
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;
    const titles = titleRefs.current.filter(Boolean);
    const svg = svgRef.current;
    const info = infoRef.current;
    if (!container) return;

    // Apply scroll parallax shift to dotted bg grid
    gsap.to(container, {
      backgroundPositionY: "120px",
      ease: "none",
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: "bottom top",
        scrub: true,
      }
    });

    gsap.set(titles, { yPercent: 105, skewY: 5 });
    gsap.set(svg, { scale: 0.9, opacity: 0 });
    gsap.set(info, { opacity: 0, y: 40 });

    const tl = gsap.timeline({ delay: 0.8 });

    tl.to(titles, {
      yPercent: 0,
      skewY: 0,
      duration: 1.2,
      stagger: 0.15,
      ease: "power4.out",
    });

    tl.to(
      svg,
      {
        scale: 1,
        opacity: 0.95,
        duration: 1.2,
        ease: "power3.out",
      },
      "-=0.8"
    );

    tl.to(
      info,
      {
        opacity: 1,
        y: 0,
        duration: 1.0,
        ease: "power3.out",
      },
      "-=0.6"
    );
  }, []);

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    
    const x = ((e.clientX - rect.left) / rect.width) * 600;
    const y = ((e.clientY - rect.top) / rect.height) * 450;

    mouseCoords.current = { x, y, hover: true };
  };

  const handleMouseLeave = () => {
    mouseCoords.current.hover = false;
  };

  const handleNodeHover = () => {
    soundManager?.playTick();
  };

  const handleExploreClick = () => {
    soundManager?.playClick();
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden pt-36 pb-12 px-6 md:px-12 bg-background cyber-grid"
    >
      {/* Absolute sidebars containing dynamic counter tags */}
      <div className="absolute top-28 left-6 md:left-12 font-mono text-[9px] text-muted flex flex-col gap-1 select-none pointer-events-none z-10">
        <span>APEX_SYNAPSE_GRID</span>
        <span>SYS_LATENCY: [{latency.toFixed(2)}ms]</span>
        <span>ACTIVE_NODES: [{nodesCount}]</span>
      </div>

      <div className="flex flex-col flex-1 justify-center max-w-7xl mx-auto w-full gap-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column - Large Headings */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="overflow-hidden py-1">
              <div
                ref={(el) => { titleRefs.current[0] = el; }}
                className="text-[9vw] font-black leading-[0.85] uppercase tracking-tighter font-display text-white"
              >
                Autonomic
              </div>
            </div>
            <div className="overflow-hidden py-1">
              <div
                ref={(el) => { titleRefs.current[1] = el; }}
                className="text-[9vw] font-black leading-[0.85] uppercase tracking-tighter font-display text-primary italic"
              >
                AI Agent
              </div>
            </div>
            <div className="overflow-hidden py-1">
              <div
                ref={(el) => { titleRefs.current[2] = el; }}
                className="text-[9vw] font-black leading-[0.85] uppercase tracking-tighter font-display text-white"
              >
                Orchestra.
              </div>
            </div>
          </div>

          {/* Right Column - Interactive SVG nodes */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-center gap-6">
            <svg
              ref={svgRef}
              viewBox="0 0 600 450"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              data-cursor="explore"
              className="w-full max-w-[420px] aspect-[4/3] border border-border bg-black/40 backdrop-blur-sm rounded cursor-none shadow-2xl"
            >
              {nodes.map((nodeA) =>
                nodes.map((nodeB) => {
                  if (nodeA.id >= nodeB.id) return null;
                  const dx = nodeA.x - nodeB.x;
                  const dy = nodeA.y - nodeB.y;
                  const dist = Math.sqrt(dx * dx + dy * dy);
                  if (dist > 180) return null;

                  return (
                    <line
                      key={`${nodeA.id}-${nodeB.id}`}
                      x1={nodeA.x}
                      y1={nodeA.y}
                      x2={nodeB.x}
                      y2={nodeB.y}
                      stroke="#f59e0b"
                      strokeWidth={dist < 90 ? 1 : 0.4}
                      strokeOpacity={Math.max(0, 1 - dist / 180) * 0.3}
                    />
                  );
                })
              )}

              {mouseCoords.current.hover && (
                <circle
                  cx={mouseCoords.current.x}
                  cy={mouseCoords.current.y}
                  r="60"
                  fill="url(#amberGlow)"
                  opacity="0.3"
                  pointerEvents="none"
                />
              )}

              {nodes.map((node) => (
                <g key={node.id}>
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="5"
                    fill="#f59e0b"
                    className="hover:scale-150 transition-transform cursor-none"
                    onMouseEnter={handleNodeHover}
                  />
                  <text
                    x={node.x + 8}
                    y={node.y + 4}
                    fill="#71717a"
                    fontSize="7"
                    fontFamily="monospace"
                    fontWeight="bold"
                    className="pointer-events-none select-none"
                  >
                    {node.label}
                  </text>
                </g>
              ))}

              <defs>
                <radialGradient id="amberGlow">
                  <stop offset="0%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#000000" stopOpacity="0" />
                </radialGradient>
              </defs>
            </svg>

            {/* Real-time system logs console output */}
            <div className="w-full max-w-[420px] bg-black/60 border border-border p-4 rounded font-mono text-[9px] text-zinc-500 flex flex-col gap-1 min-h-[110px]">
              <div className="flex items-center gap-2 border-b border-border pb-2 mb-2 text-white">
                <Terminal className="h-3 w-3 text-primary animate-pulse" />
                <span className="font-bold tracking-wider">APEX_NODE_LOGGER_SHELL</span>
              </div>
              {activeLogs.map((log, index) => (
                <div
                  key={index}
                  className={`transition-all duration-300 ${
                    index === 0 ? "text-primary" : ""
                  }`}
                >
                  {log}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Hero bottom row */}
      <div
        ref={infoRef}
        className="mx-auto max-w-7xl w-full border-t border-border pt-8 mt-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-end text-xs font-mono uppercase tracking-widest text-muted"
      >
        <div className="md:col-span-3 flex flex-col gap-1">
          <span className="text-[10px] text-primary font-bold">Category</span>
          <span className="text-foreground font-sans font-semibold">Autonomic AI Orchestrator</span>
        </div>

        <div className="md:col-span-3 flex flex-col gap-1">
          <span className="text-[10px] text-primary font-bold">Status</span>
          <span className="text-foreground font-sans font-semibold">Nodes Online: {nodesCount}</span>
        </div>

        <div className="md:col-span-4 text-xs font-normal text-muted leading-relaxed uppercase tracking-normal">
          Deploying autonomous cognitive pipelines. Orchestrating secure node connections at microsecond intervals.
        </div>

        <div className="md:col-span-2 flex md:justify-end">
          <Magnetic speed={0.5} range={0.3}>
            <button
              onClick={handleExploreClick}
              data-cursor="link"
              className="flex h-12 items-center gap-2 border border-border px-6 rounded text-foreground hover:bg-primary hover:text-background hover:border-primary transition-all font-bold"
            >
              <span>Explore</span>
              <ArrowDown className="h-3.5 w-3.5 animate-bounce text-primary" />
            </button>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
