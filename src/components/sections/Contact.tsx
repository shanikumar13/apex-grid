"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, Check, Copy, ArrowUp } from "lucide-react";
import { soundManager } from "@/utils/sound";
import Magnetic from "../Magnetic";

export default function Contact() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const emailRef = useRef<HTMLDivElement>(null);
  const socialsRef = useRef<HTMLDivElement>(null);
  
  const [copied, setCopied] = useState(false);
  const emailVal = "shanisaw747@gmail.com";

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;
    const headline = headlineRef.current;
    const email = emailRef.current;
    const socials = socialsRef.current;
    if (!container || !headline || !email || !socials) return;

    // Fade-in timeline on scroll
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "top 75%",
        end: "bottom bottom",
        toggleActions: "play none none reverse",
      }
    });

    tl.fromTo(
      headline,
      { y: 80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.0, ease: "power4.out" }
    );

    tl.fromTo(
      email,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
      "-=0.6"
    );

    tl.fromTo(
      socials,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
      "-=0.4"
    );
  }, []);

  const handleCopyEmail = () => {
    soundManager?.playClick();
    navigator.clipboard.writeText(emailVal).then(() => {
      setCopied(true);
      soundManager?.playChime();
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleScrollToTop = () => {
    soundManager?.playClick();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section
      ref={containerRef}
      id="contact"
      className="relative min-h-screen w-full py-32 md:py-48 px-6 md:px-12 bg-background border-t border-border flex flex-col justify-between items-center text-center overflow-hidden"
    >
      {/* Background cyber radial glow */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent pointer-events-none" />

      {/* Header section tag */}
      <div className="font-mono text-[9px] text-muted tracking-widest uppercase select-none">
        <span>04 / System Shutdown</span>
        <span className="mx-4 text-primary">|</span>
        <span>Grid Offline Connection</span>
      </div>

      {/* Centered Large Info */}
      <div className="flex flex-col gap-12 max-w-4xl w-full justify-center items-center flex-1 my-16">
        {/* Extremely large premium typography */}
        <div ref={headlineRef} className="overflow-hidden py-2">
          <h2 className="text-[12vw] md:text-[10vw] font-black uppercase tracking-tighter leading-none font-display text-white select-none group">
            LET&apos;S <br className="md:hidden" />
            <span className="text-primary italic group-hover:not-italic transition-all duration-300">BUILD.</span>
          </h2>
        </div>

        {/* Click-copiable email link */}
        <div ref={emailRef} className="flex flex-col gap-2 items-center">
          <span className="font-mono text-[10px] text-muted uppercase tracking-widest">
            Dispatch Node Letter
          </span>
          <Magnetic speed={0.5} range={0.25}>
            <button
              onClick={handleCopyEmail}
              data-cursor="play"
              className="flex items-center gap-3 rounded bg-zinc-950/80 border border-border hover:border-primary hover:shadow-lg hover:shadow-primary-glow px-6 py-4 text-md md:text-lg font-mono text-zinc-300 transition-all cursor-none select-all"
            >
              <Mail className="h-4 w-4 text-primary" />
              <span>{emailVal}</span>
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-white/5 border border-white/10 ml-2">
                {copied ? (
                  <Check className="h-3 w-3 text-emerald-400" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
              </div>
            </button>
          </Magnetic>
          {copied && (
            <span className="font-mono text-[9px] text-emerald-400 uppercase tracking-widest mt-1 animate-pulse">
              Node Copied to Clipboard!
            </span>
          )}
        </div>
      </div>

      {/* Social footnotes */}
      <div
        ref={socialsRef}
        className="w-full max-w-7xl border-t border-border pt-8 mt-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between text-xs font-mono uppercase tracking-widest text-muted"
      >
        <div>
          © {new Date().getFullYear()} APEX // GRID. BUILT BY SHANI KUMAR.
        </div>

        {/* Fully Clickable Social Anchors with hover animation & magnetic effect */}
        <div className="flex justify-center items-center gap-8 text-[11px] font-bold">
          <Magnetic speed={0.4} range={0.2}>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              onClick={() => soundManager?.playClick()}
              data-cursor="link"
              className="hover:text-primary transition-colors flex items-center gap-1 group py-1.5 cursor-none"
            >
              <span>LinkedIn</span>
              <span className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 text-[8px] text-primary">↗</span>
            </a>
          </Magnetic>

          <Magnetic speed={0.4} range={0.2}>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              onClick={() => soundManager?.playClick()}
              data-cursor="link"
              className="hover:text-primary transition-colors flex items-center gap-1 group py-1.5 cursor-none"
            >
              <span>GitHub</span>
              <span className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 text-[8px] text-primary">↗</span>
            </a>
          </Magnetic>
        </div>

        {/* Scroll to Top */}
        <div>
          <Magnetic speed={0.5} range={0.25}>
            <button
              onClick={handleScrollToTop}
              data-cursor="link"
              className="flex items-center gap-2 hover:text-primary transition-colors bg-transparent border-none cursor-pointer uppercase font-mono tracking-widest text-xs"
            >
              <span>Scroll to Top</span>
              <div className="flex h-8 w-8 items-center justify-center rounded border border-border group-hover:border-primary">
                <ArrowUp className="h-4 w-4" />
              </div>
            </button>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
