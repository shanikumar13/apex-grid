"use client";

import Magnetic from "./Magnetic";
import { soundManager } from "@/utils/sound";

interface NavbarProps {
  onMenuToggle: () => void;
  isMenuOpen: boolean;
}

export default function Navbar({ onMenuToggle, isMenuOpen }: NavbarProps) {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    soundManager?.playClick();
    onMenuToggle();
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 py-6 bg-transparent mix-blend-difference pointer-events-none">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-12 pointer-events-auto">
        {/* Brand Logo */}
        <Magnetic speed={0.4} range={0.25}>
          <button
            onClick={() => {
              soundManager?.playClick();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            data-cursor="link"
            className="flex items-center gap-2 group font-mono text-xs uppercase tracking-widest text-white select-none bg-transparent border-none cursor-pointer font-bold"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500"></span>
            </span>
            <span>
              APEX // GRID
            </span>
          </button>
        </Magnetic>

        {/* Menu toggler */}
        <Magnetic speed={0.4} range={0.25}>
          <button
            onClick={handleClick}
            data-cursor="link"
            className="flex items-center gap-4 bg-transparent border-none py-2 px-4 cursor-pointer group uppercase tracking-widest text-xs text-white font-mono"
          >
            <span className="relative w-6 h-1 flex flex-col justify-between group-hover:scale-y-110 transition-all duration-300">
              <span className={`h-[1.5px] bg-white transition-all duration-300 ${
                isMenuOpen ? "rotate-45 translate-y-[1.5px] w-6" : "w-6"
              }`} />
              <span className={`h-[1.5px] bg-white transition-all duration-300 ${
                isMenuOpen ? "-rotate-45 -translate-y-[1px] w-6" : "w-4 self-end"
              }`} />
            </span>
            <span className="hidden md:inline group-hover:text-amber-400 transition-colors font-bold">
              {isMenuOpen ? "DISCONNECT" : "CONNECT_GRID"}
            </span>
          </button>
        </Magnetic>
      </div>
    </header>
  );
}
