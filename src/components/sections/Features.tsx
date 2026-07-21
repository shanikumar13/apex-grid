"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Cpu, Globe, Lock } from "lucide-react";
import { soundManager } from "@/utils/sound";
import CardTilt from "../CardTilt";

const FEATURES = [
  {
    id: "01",
    title: "Autonomic Compute Pooling",
    icon: Cpu,
    description: "Autonomously allocates distributed datacenter assets and idle GPU clusters. Auto-scales from a single node to tens of thousands in milliseconds.",
    logs: [
      "ALLOC_ENGINE: ACTIVE",
      "GPU_GRID_OCCUPANCY: 94%",
      "SCALING_PATH: ACTIVE"
    ]
  },
  {
    id: "02",
    title: "Inference Latency Routing",
    icon: Globe,
    description: "Schedules network inference calls through our optical fiber paths, optimizing latency profiles down to absolute sub-millisecond ranges globally.",
    logs: [
      "ROUTING_SPEED: SUB_MS",
      "FIBER_SHIELD: NOMINAL",
      "SYNC_LAG: 0.08ms"
    ]
  },
  {
    id: "03",
    title: "Encrypted Security Guard",
    icon: Lock,
    description: "Protects node transactions with end-to-end hardware-level security, sandboxing agent states inside sandboxed clusters.",
    logs: [
      "SANDBOX: VERIFIED",
      "ENCRYPTION: SHIELDED",
      "IP_LOGS: SHUT_DOWN"
    ]
  }
];

export default function Features() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeCard, setActiveCard] = useState<number | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const cards = cardRefs.current.filter(Boolean);
    if (!cards.length) return;

    gsap.fromTo(
      cards,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 1.0,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          end: "bottom 60%",
          toggleActions: "play none none reverse",
        }
      }
    );
  }, []);

  const handleCardEnter = (index: number) => {
    setActiveCard(index);
    soundManager?.playTick();
  };

  const handleCardLeave = () => {
    setActiveCard(null);
  };

  const handleCardClick = () => {
    soundManager?.playClick();
  };

  return (
    <section
      ref={containerRef}
      id="features"
      className="relative min-h-screen w-full py-32 md:py-48 px-6 md:px-12 border-b border-border bg-background"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col gap-4 mb-24 font-mono">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            02 / Systems
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tight font-display text-white">
            Grid Architecture.
          </h2>
        </div>

        {/* Feature Cards Grid wrapped in 3D CardTilt */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {FEATURES.map((feature, i) => {
            const Icon = feature.icon;
            const isActive = activeCard === i;

            return (
              <CardTilt
                key={feature.id}
                className="w-full rounded border border-border"
              >
                <div
                  ref={(el) => { cardRefs.current[i] = el; }}
                  onMouseEnter={() => handleCardEnter(i)}
                  onMouseLeave={handleCardLeave}
                  onClick={handleCardClick}
                  data-cursor="view"
                  className={`relative overflow-hidden p-8 bg-zinc-950/40 backdrop-blur-sm shadow-xl transition-all duration-500 cursor-none h-full ${
                    isActive ? "border-primary shadow-primary-glow" : "border-transparent"
                  }`}
                >
                  {/* Dynamic glow backdrop spotlight */}
                  <div
                    className="absolute -top-12 -right-12 h-36 w-36 rounded-full bg-primary/5 blur-3xl transition-opacity duration-500"
                    style={{ opacity: isActive ? 1 : 0 }}
                  />

                  {/* Card Icon Header */}
                  <div className="flex items-center justify-between mb-8">
                    <div className={`flex h-12 w-12 items-center justify-center rounded border transition-all duration-500 ${
                      isActive ? "bg-primary border-primary text-background" : "bg-card-bg border-border text-primary"
                    }`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs text-muted select-none">
                      [MODULE_{feature.id}]
                    </span>
                  </div>

                  {/* Card Info */}
                  <h3 className="text-xl font-bold uppercase tracking-tight font-display mb-4 text-white">
                    {feature.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-muted mb-8">
                    {feature.description}
                  </p>

                  {/* Terminal log panel outputs */}
                  <div className="border-t border-border/80 pt-6 font-mono text-[9px] text-zinc-500 flex flex-col gap-1.5">
                    <div className="flex items-center gap-1.5 text-zinc-400 font-bold mb-1">
                      <span className={`h-1.5 w-1.5 rounded-full ${isActive ? "bg-primary animate-pulse" : "bg-zinc-755"}`} />
                      <span>SYS_MODULE_OUTPUT</span>
                    </div>
                    {feature.logs.map((log) => (
                      <div key={log} className={isActive ? "text-primary/95" : ""}>
                        &gt; {log}
                      </div>
                    ))}
                  </div>
                </div>
              </CardTilt>
            );
          })}
        </div>
      </div>
    </section>
  );
}
