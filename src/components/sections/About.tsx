"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Cpu, Terminal, Network, ShieldAlert } from "lucide-react";
import { soundManager } from "@/utils/sound";
import Magnetic from "../Magnetic";

const MANIFESTO_TEXT =
  "APEX GRID establishes the global cognitive substrate. By pooling idle datacenter capacity and connecting distributed node pipelines, we orchestrate autonomous AI clusters capable of auto-scaling, self-healing, and low-latency task execution. We remove middle layer servers. No configuration files. Just raw autonomic compute dispatched to secure grids.";

const MILESTONES = [
  {
    id: "01",
    label: "KERNEL_INIT",
    icon: Cpu,
    config: `cluster:
  id: "apex_node_omega"
  datacenter: "eu-central"
  nodes: 1240
  encryption: "aes-gcm-256"
  latency: "sub-millisecond"
  
agents:
  pool: "autonomic-v3"
  memory: "episodic-vector"
  autoscaling:
    min: 10
    max: 15000
    metric: "inference_load"`
  },
  {
    id: "02",
    label: "SYNAPSE_SYNC",
    icon: Network,
    config: `database:
  provider: "vector-native"
  embedding_dims: 1536
  indexing: "hnsw"
  distance_metric: "cosine"

synapse:
  dispatch_rate: "450k/sec"
  active_nodes: 980
  weight_sync: "autonomic"`
  },
  {
    id: "03",
    label: "GRID_HANDSHAKE",
    icon: Terminal,
    config: `networking:
  protocol: "apex-tunnel"
  ip_ranges:
    - "10.66.179.0/24"
    - "172.16.8.0/24"
  handshake_timeout: "45ms"
  keep_alive: true

health_check:
  interval: "1s"
  failure_threshold: 2`
  },
  {
    id: "04",
    label: "CONTROL_DISPATCH",
    icon: ShieldAlert,
    config: `rules:
  sandbox_integrity: true
  agent_max_lifetime: "120s"
  memory_limit: "512MB"
  network_access: "restricted"

telemetry:
  prometheus: true
  grafana: true
  realtime_stream: true`
  }
];

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const codePanelRef = useRef<HTMLDivElement>(null);
  
  const [activeMilestone, setActiveMilestone] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;
    const textEl = textRef.current;
    const codePanel = codePanelRef.current;
    if (!container || !textEl || !codePanel) return;

    const words = textEl.querySelectorAll(".reveal-word");

    gsap.fromTo(
      words,
      { opacity: 0.15 },
      {
        opacity: 1,
        stagger: 0.08,
        ease: "none",
        scrollTrigger: {
          trigger: textEl,
          start: "top 75%",
          end: "bottom 45%",
          scrub: true,
        },
      }
    );

    gsap.fromTo(
      codePanel,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: codePanel,
          start: "top 85%",
          end: "bottom 60%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  const handleWordHover = () => {
    soundManager?.playTick();
  };

  const handleMilestoneClick = (index: number) => {
    soundManager?.playClick();
    setActiveMilestone(index);
    if (index === 3) {
      setTimeout(() => soundManager?.playChime(), 100);
    }
  };

  return (
    <section
      ref={containerRef}
      id="about"
      className="relative min-h-screen w-full flex flex-col justify-center py-24 md:py-36 px-6 md:px-12 border-b border-border bg-background"
    >
      <div className="mx-auto max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        {/* Left Column - Section Header */}
        <div className="lg:col-span-3 flex flex-col gap-4 font-mono">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            01 / Manifest
          </div>
          <h2 className="text-3xl font-extrabold uppercase tracking-tight font-display text-white">
            Autonomy <br />
            Grid.
          </h2>

          {/* Interactive Milestones Timeline */}
          <div className="flex flex-col gap-4 mt-8 border-l border-white/10 pl-4 py-2">
            {MILESTONES.map((milestone, idx) => {
              const Icon = milestone.icon;
              const isActive = activeMilestone === idx;

              return (
                <button
                  key={milestone.id}
                  onClick={() => handleMilestoneClick(idx)}
                  className={`flex items-center gap-3 text-left transition-colors duration-300 ${
                    isActive ? "text-primary font-bold" : "text-zinc-500 hover:text-zinc-300"
                  } cursor-none group`}
                >
                  <Icon className={`h-4 w-4 transition-transform group-hover:scale-110 ${isActive ? "text-primary" : "text-zinc-500"}`} />
                  <span className="text-[10px] uppercase tracking-wider font-mono">
                    {milestone.id} // {milestone.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Center Column - Text Reveal */}
        <div className="lg:col-span-6">
          <p
            ref={textRef}
            className="text-2xl md:text-4xl font-display font-medium leading-relaxed tracking-tight text-foreground select-none"
          >
            {MANIFESTO_TEXT.split(" ").map((word, i) => (
              <span
                key={i}
                onMouseEnter={handleWordHover}
                className="reveal-word inline-block mr-2.5 md:mr-3.5 transition-colors cursor-none hover:text-primary"
              >
                {word}
              </span>
            ))}
          </p>
        </div>

        {/* Right Column - System Code Panel updating dynamically */}
        <div className="lg:col-span-3 w-full" ref={codePanelRef}>
          <div className="relative overflow-hidden rounded border border-border bg-black/40 p-6 backdrop-blur-sm shadow-xl font-mono text-[9px] text-zinc-500 min-h-[260px]">
            <div className="absolute top-0 right-0 h-24 w-24 -mr-6 -mt-6 rounded-full bg-amber-500/5 blur-xl" />
            
            <div className="flex items-center justify-between border-b border-border pb-3 mb-4 text-white">
              <span>{MILESTONES[activeMilestone].label.toLowerCase()}.yaml</span>
              <span className="text-[8px] px-1 bg-primary/20 text-primary border border-primary/30">V1.0</span>
            </div>

            <pre className="overflow-x-auto leading-relaxed select-none">
              <code className="text-zinc-400">{MILESTONES[activeMilestone].config}</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
