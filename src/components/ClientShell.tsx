"use client";

import { useState } from "react";
import Preloader from "./Preloader";
import SmoothScroll from "./SmoothScroll";
import CustomCursor from "./CustomCursor";
import CanvasParticles from "./CanvasParticles";
import ThemeToggle from "./ThemeToggle";
import Navbar from "./Navbar";
import Menu from "./Menu";
import { AnimatePresence } from "framer-motion";

export default function ClientShell({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <CustomCursor />
      <CanvasParticles />
      
      <AnimatePresence mode="wait">
        {isLoading && (
          <Preloader onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      <Menu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      <SmoothScroll>
        <div className={`flex min-h-screen flex-col transition-opacity duration-700 ${
          isLoading ? "opacity-0" : "opacity-100"
        }`}>
          {!isLoading && (
            <Navbar
              onMenuToggle={() => setIsMenuOpen(!isMenuOpen)}
              isMenuOpen={isMenuOpen}
            />
          )}
          {!isLoading && <ThemeToggle />}
          <main className="flex-1">{children}</main>
        </div>
      </SmoothScroll>
    </>
  );
}
