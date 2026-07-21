"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import Magnetic from "../Magnetic";
import { soundManager } from "@/utils/sound";

const DEPLOYMENTS = [
  {
    id: "01",
    name: "Omni Mind Clusters",
    desc: "Decentralized LLM orchestrator dispatching agents across 450 datacenter nodes.",
    image: "/project1.jpg",
  },
  {
    id: "02",
    name: "Khepri Automations",
    desc: "Autonomic logistics pipeline utilizing self-governing cognitive agents.",
    image: "/project2.jpg",
  },
  {
    id: "03",
    name: "Loom Synaptic Routing",
    desc: "Inference routing pipelines optimizing visual rendering engine loads.",
    image: "/project3.jpg",
  },
  {
    id: "04",
    name: "Elysian Optical Edge",
    desc: "High-frequency secure transaction computing grids built on optical networks.",
    image: "/project4.jpg",
  },
];

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    // Horizontal Scroll Trigger logic
    const sectionsCount = DEPLOYMENTS.length;
    const scrollWidth = track.scrollWidth - window.innerWidth + 100;

    gsap.fromTo(
      track,
      { x: 0 },
      {
        x: -scrollWidth,
        ease: "none",
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: `+=${scrollWidth}`,
          scrub: true,
          pin: true,
          anticipatePin: 1,
        },
      }
    );

    // Parallax zoom on the case study images
    const images = track.querySelectorAll(".project-image");
    images.forEach((img) => {
      gsap.fromTo(
        img,
        { scale: 1.12 },
        {
          scale: 1.0,
          ease: "none",
          scrollTrigger: {
            trigger: img.closest(".project-card"),
            start: "left right",
            end: "right left",
            scrub: true,
            containerAnimation: gsap.getById("horizontalScroll") || undefined, // checks if nested scroll exists, otherwise defaults to local container trigger
          },
        }
      );
    });
  }, []);

  const handleCardEnter = () => {
    soundManager?.playTick();
  };

  const handleCardClick = () => {
    soundManager?.playClick();
  };

  return (
    <div ref={containerRef} className="relative bg-background">
      <section
        id="projects"
        className="relative h-screen w-full flex items-center overflow-hidden"
      >
        {/* Monospace section tag */}
        <div className="absolute top-28 left-6 md:left-12 font-mono text-[9px] text-muted z-10 select-none">
          <span>03 / DEPLOYMENTS</span>
          <span className="ml-8 uppercase tracking-widest text-primary animate-pulse">[NODE_SHOWCASE]</span>
        </div>

        {/* Horizontal track container */}
        <div ref={trackRef} className="flex gap-20 pl-24 md:pl-48 pr-48 items-center h-full">
          {/* Header block within horizontal scrolling */}
          <div className="w-[300px] flex-shrink-0 flex flex-col gap-4">
            <h2 className="text-4xl md:text-6xl font-extrabold uppercase tracking-tight font-display text-white">
              Neural <br />
              <span className="text-muted italic font-normal">Deployments.</span>
            </h2>
            <p className="text-xs font-mono text-muted uppercase tracking-wider">
              [Swipe or Scroll to examine deployment nodes]
            </p>
          </div>

          {/* Deployments list */}
          {DEPLOYMENTS.map((project) => (
            <div
              key={project.id}
              onMouseEnter={handleCardEnter}
              onClick={handleCardClick}
              data-cursor="drag"
              className="project-card relative w-[360px] md:w-[480px] h-[340px] md:h-[440px] flex-shrink-0 border border-border bg-zinc-950/40 rounded overflow-hidden shadow-2xl flex flex-col justify-between p-8 group cursor-none transition-colors hover:border-primary duration-300"
            >
              {/* Main Image backdrop */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  sizes="(max-w-768px) 360px, 480px"
                  className="project-image object-cover opacity-35 group-hover:opacity-60 transition-opacity duration-700"
                />
                <div className="absolute inset-0 bg-neutral-950/40 group-hover:bg-transparent transition-colors duration-500" />
              </div>

              {/* Monospace Node ID */}
              <div className="relative z-10 font-mono text-xs text-muted group-hover:text-primary transition-colors select-none">
                [GRID_NODE_{project.id}]
              </div>

              {/* Title & Info */}
              <div className="relative z-10 flex flex-col gap-2">
                <h3 className="text-2xl md:text-3xl font-extrabold uppercase tracking-tight font-display text-white group-hover:text-primary transition-colors">
                  {project.name}
                </h3>
                <p className="text-xs leading-relaxed text-zinc-400 max-w-sm">
                  {project.desc}
                </p>
                
                <div className="flex justify-between items-center mt-6 border-t border-white/10 pt-4">
                  <span className="font-mono text-[9px] text-muted">STATUS: VERIFIED</span>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border border-border group-hover:bg-foreground group-hover:text-background transition-colors duration-300">
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
