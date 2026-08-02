"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  ReactNode,
} from "react";
import { event } from "@/lib/config";

interface AudioContextValue {
  playing: boolean;
  toggle: () => void;
}

const AudioCtx = createContext<AudioContextValue>({
  playing: false,
  toggle: () => {},
});

export function useAudio() {
  return useContext(AudioCtx);
}

export default function AudioProvider({ children }: { children: ReactNode }) {
  const [playing, setPlaying] = useState(false);
  const howlRef = useRef<import("howler").Howl | null>(null);
  const loadedRef = useRef(false);

  useEffect(() => {
    return () => {
      howlRef.current?.unload();
    };
  }, []);

  const ensureLoaded = async () => {
    if (loadedRef.current) return;
    const { Howl } = await import("howler");
    howlRef.current = new Howl({
      src: [event.audio.src],
      loop: true,
      volume: 0.5,
      html5: true,
    });
    loadedRef.current = true;
  };

  const toggle = async () => {
    await ensureLoaded();
    const howl = howlRef.current;
    if (!howl) return;

    if (playing) {
      howl.pause();
      setPlaying(false);
    } else {
      howl.play();
      setPlaying(true);
    }
  };

  return (
    <AudioCtx.Provider value={{ playing, toggle }}>
      {children}
    </AudioCtx.Provider>
  );
}
