"use client";

import { FiVolume2, FiVolumeX } from "react-icons/fi";
import { useAudio } from "@/components/providers/AudioProvider";

export default function SoundToggle() {
  const { playing, toggle } = useAudio();

  return (
    <button
      onClick={toggle}
      aria-pressed={playing}
      aria-label={playing ? "Mute background music" : "Play background music"}
      className="fixed top-5 right-5 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-brass/40 bg-ink/60 text-brass backdrop-blur-md transition-colors hover:bg-ink/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass"
    >
      {playing ? <FiVolume2 size={18} /> : <FiVolumeX size={18} />}
    </button>
  );
}
