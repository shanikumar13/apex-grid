"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [cursorText, setCursorText] = useState("");
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    // Place out of view initially
    gsap.set(cursor, { xPercent: -50, yPercent: -50, x: -100, y: -100 });

    const xTo = gsap.quickTo(cursor, "x", { duration: 0.25, ease: "power3" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.25, ease: "power3" });

    const onMouseMove = (e: MouseEvent) => {
      setIsActive(true);
      xTo(e.clientX);
      yTo(e.clientY);
    };

    const onMouseLeaveWindow = () => {
      // Don't hide completely to satisfy "always visible" but fade slightly if out of window boundaries
      gsap.to(cursor, { opacity: 0.4, duration: 0.3 });
    };

    const onMouseEnterWindow = () => {
      gsap.to(cursor, { opacity: 1, duration: 0.2 });
    };

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeaveWindow);
    document.addEventListener("mouseenter", onMouseEnterWindow);

    // Hover triggers for state labels
    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const hoverEl = target.closest("[data-cursor]");
      
      if (hoverEl) {
        const type = hoverEl.getAttribute("data-cursor");
        
        if (type === "view") {
          setCursorText("VIEW");
          gsap.to(cursor, {
            width: 80,
            height: 80,
            backgroundColor: "white",
            borderColor: "white",
            duration: 0.3,
          });
        } else if (type === "open") {
          setCursorText("OPEN");
          gsap.to(cursor, {
            width: 80,
            height: 80,
            backgroundColor: "white",
            borderColor: "white",
            duration: 0.3,
          });
        } else if (type === "drag") {
          setCursorText("DRAG");
          gsap.to(cursor, {
            width: 80,
            height: 80,
            backgroundColor: "white",
            borderColor: "white",
            duration: 0.3,
          });
        } else if (type === "scroll") {
          setCursorText("SCROLL");
          gsap.to(cursor, {
            width: 80,
            height: 80,
            backgroundColor: "white",
            borderColor: "white",
            duration: 0.3,
          });
        } else if (type === "explore") {
          setCursorText("EXPLORE");
          gsap.to(cursor, {
            width: 80,
            height: 80,
            backgroundColor: "white",
            borderColor: "white",
            duration: 0.3,
          });
        } else if (type === "link") {
          gsap.to(cursor, {
            width: 50,
            height: 50,
            backgroundColor: "white",
            borderColor: "white",
            duration: 0.3,
          });
        }
      }
    };

    const onMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const hoverEl = target.closest("[data-cursor]");
      
      if (hoverEl) {
        setCursorText("");
        gsap.to(cursor, {
          width: 20,
          height: 20,
          backgroundColor: "transparent",
          borderColor: "#f59e0b", // Amber theme default
          duration: 0.3,
        });
      }
    };

    // Click micro-stretching
    const onMouseDown = () => {
      gsap.to(cursor, { scale: 0.75, duration: 0.15 });
    };

    const onMouseUp = () => {
      gsap.to(cursor, { scale: 1, duration: 0.2 });
    };

    window.addEventListener("mouseover", onMouseOver);
    window.addEventListener("mouseout", onMouseOut);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeaveWindow);
      document.removeEventListener("mouseenter", onMouseEnterWindow);
      window.removeEventListener("mouseover", onMouseOver);
      window.removeEventListener("mouseout", onMouseOut);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className={`fixed top-0 left-0 w-5 h-5 rounded-full border border-amber-500 pointer-events-none z-50 flex items-center justify-center text-[9px] font-bold uppercase tracking-widest transition-opacity duration-300 mix-blend-difference invert-cursor-target ${
        isActive ? "opacity-100" : "opacity-0"
      }`}
      style={{
        backgroundColor: "transparent",
      }}
    >
      <span className="text-black font-extrabold select-none">{cursorText}</span>
    </div>
  );
}
