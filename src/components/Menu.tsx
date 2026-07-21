"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Magnetic from "./Magnetic";
import { soundManager } from "@/utils/sound";

interface MenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const MENU_LINKS = [
  { label: "Apex Manifest", href: "#about", index: "01" },
  { label: "Grid Modules", href: "#features", index: "02" },
  { label: "Showcase Grid", href: "#projects", index: "03" },
  { label: "Shut Down Connection", href: "#contact", index: "04" },
];

export default function Menu({ isOpen, onClose }: MenuProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const path = pathRef.current;
    const links = linksRef.current;
    if (!container || !path || !links) return;

    const width = window.innerWidth;
    const height = window.innerHeight;

    const initialCurvePath = `M0 0 L${width} 0 L${width} 0 Q${width / 2} 0 0 0 Z`;
    const midCurvePath = `M0 0 L${width} 0 L${width} ${height / 2} Q${width / 2} ${height} 0 ${height / 2} Z`;
    const finalCurvePath = `M0 0 L${width} 0 L${width} ${height} Q${width / 2} ${height} 0 ${height} Z`;

    const elements = links.querySelectorAll(".menu-item");

    if (isOpen) {
      soundManager?.playSlide();
      
      gsap.set(container, { pointerEvents: "all" });
      gsap.set(elements, { y: 80, opacity: 0 });

      const tl = gsap.timeline();

      tl.to(path, {
        attr: { d: midCurvePath },
        duration: 0.35,
        ease: "power2.in",
      });

      tl.to(path, {
        attr: { d: finalCurvePath },
        duration: 0.45,
        ease: "power4.out",
      });

      tl.to(
        elements,
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
        },
        "-=0.3"
      );
    } else {
      gsap.set(container, { pointerEvents: "none" });

      const tl = gsap.timeline();

      tl.to(elements, {
        y: -40,
        opacity: 0,
        duration: 0.3,
        stagger: 0.05,
        ease: "power3.in",
      });

      tl.to(path, {
        attr: { d: midCurvePath },
        duration: 0.3,
        ease: "power2.in",
      });

      tl.to(path, {
        attr: { d: initialCurvePath },
        duration: 0.4,
        ease: "power4.out",
      });
    }
  }, [isOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    soundManager?.playClick();
    onClose();

    setTimeout(() => {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }, 800);
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-40 pointer-events-none flex items-center justify-center overflow-hidden"
    >
      <svg className="absolute inset-0 w-full h-full pointer-events-none fill-zinc-950">
        <path ref={pathRef} d="M0 0 L1920 0 L1920 0 Q960 0 0 0 Z" />
      </svg>

      <div
        ref={linksRef}
        className="relative z-10 w-full max-w-4xl px-8 flex flex-col gap-12 text-white"
      >
        <div className="flex flex-col gap-6">
          {MENU_LINKS.map((link) => (
            <div key={link.label} className="overflow-hidden menu-item opacity-0">
              <Magnetic speed={0.4} range={0.2}>
                <a
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  data-cursor="link"
                  className="group flex items-baseline gap-6 py-2 select-none"
                >
                  <span className="font-mono text-xs text-amber-500 group-hover:text-amber-400 transition-colors">
                    {link.index}
                  </span>
                  <span className="text-4xl md:text-6xl font-extrabold uppercase font-display tracking-tight text-zinc-400 group-hover:text-white transition-all group-hover:italic group-hover:translate-x-4 inline-block duration-300">
                    {link.label}
                  </span>
                </a>
              </Magnetic>
            </div>
          ))}
        </div>

        <div className="menu-item opacity-0 border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-start md:items-center text-xs text-zinc-500 uppercase tracking-widest gap-4">
          <div>© {new Date().getFullYear()} APEX // GRID System</div>
          <div className="flex gap-6 font-mono text-[10px]">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">CORE_REPO</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">NETWORK_HUB</a>
          </div>
        </div>
      </div>
    </div>
  );
}
