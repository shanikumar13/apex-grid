"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface CardTiltProps {
  children: React.ReactNode;
  className?: string;
}

export default function CardTilt({ children, className = "" }: CardTiltProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  // Motion values for smooth cursor location relative to the card
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  // Smooth springs to damp speed changes
  const springConfig = { stiffness: 150, damping: 15 };
  const smoothX = useSpring(x, springConfig);
  const smoothY = useSpring(y, springConfig);

  // Map coordinate range [0, 1] to tilt rotation angle [-12deg, 12deg]
  const rotateX = useTransform(smoothY, [0, 1], [10, -10]);
  const rotateY = useTransform(smoothX, [0, 1], [-10, 10]);

  // Spotlight reflection coordinate style properties
  const spotlightX = useTransform(smoothX, [0, 1], ["0%", "100%"]);
  const spotlightY = useTransform(smoothY, [0, 1], ["0%", "100%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Relative offset percentage between [0, 1]
    const relativeX = (e.clientX - rect.left) / width;
    const relativeY = (e.clientY - rect.top) / height;

    x.set(relativeX);
    y.set(relativeY);
  };

  const handleMouseEnter = () => {
    setHovered(true);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    // Reset spring to center
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: hovered ? rotateX : 0,
        rotateY: hovered ? rotateY : 0,
        transformStyle: "preserve-3d",
      }}
      className={`perspective-container relative overflow-hidden transition-all duration-300 ${className}`}
    >
      {/* Light spotlight overlay following cursor inside the card */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(150px circle at ${spotlightX.get()} ${spotlightY.get()}, rgba(245, 158, 11, 0.08), transparent 80%)`,
        }}
      />
      {children}
    </motion.div>
  );
}
