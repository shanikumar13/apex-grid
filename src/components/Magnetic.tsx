"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { soundManager } from "@/utils/sound";

interface MagneticProps {
  children: React.ReactNode;
  className?: string;
  speed?: number;
  range?: number;
}

export default function Magnetic({
  children,
  className = "",
  speed = 1,
  range = 0.35,
}: MagneticProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const xTo = gsap.quickTo(el, "x", {
      duration: speed,
      ease: "elastic.out(1, 0.3)",
    });
    const yTo = gsap.quickTo(el, "y", {
      duration: speed,
      ease: "elastic.out(1, 0.3)",
    });

    let hasPlayedTick = false;

    const onMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { left, top, width, height } = el.getBoundingClientRect();
      const centerX = left + width / 2;
      const centerY = top + height / 2;
      
      const distanceX = clientX - centerX;
      const distanceY = clientY - centerY;

      if (!hasPlayedTick) {
        soundManager?.playTick();
        hasPlayedTick = true;
      }

      xTo(distanceX * range);
      yTo(distanceY * range);
    };

    const onMouseLeave = () => {
      hasPlayedTick = false;
      xTo(0);
      yTo(0);
    };

    el.addEventListener("mousemove", onMouseMove);
    el.addEventListener("mouseleave", onMouseLeave);

    return () => {
      el.removeEventListener("mousemove", onMouseMove);
      el.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [speed, range]);

  return (
    <div ref={containerRef} className={`inline-block ${className}`}>
      {children}
    </div>
  );
}
