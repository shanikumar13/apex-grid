"use client";

import { useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { soundManager } from "@/utils/sound";
import Magnetic from "./Magnetic";

export default function ThemeToggle() {
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    if (soundManager) {
      setIsMuted(soundManager.getMutedState());
    }
  }, []);

  const toggleSound = () => {
    if (soundManager) {
      const newMuted = soundManager.toggleMute();
      setIsMuted(newMuted);
      if (!newMuted) {
        setTimeout(() => soundManager?.playChime(), 50);
      }
    }
  };

  return (
    <div className="fixed top-6 right-6 z-40 flex items-center gap-4">
      {/* Sound Toggle */}
      <Magnetic speed={0.5} range={0.2}>
        <button
          onClick={toggleSound}
          data-cursor="link"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 backdrop-blur-md transition-all hover:bg-white/10"
          aria-label="Toggle Sound"
        >
          {isMuted ? (
            <VolumeX className="h-4.5 w-4.5 text-zinc-400" />
          ) : (
            <Volume2 className="h-4.5 w-4.5 text-amber-500 animate-pulse" />
          )}
        </button>
      </Magnetic>
    </div>
  );
}
