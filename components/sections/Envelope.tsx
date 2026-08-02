// "use client";

// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import Lattice from "@/components/ui/Lattice";

// export default function Envelope() {
//   const [open, setOpen] = useState(false);

//   return (
//     <section
//       id="envelope"
//       className="relative flex min-h-screen snap-start flex-col items-center justify-center gap-8 overflow-hidden bg-ink px-6 text-center"
//     >
//       <p className="font-body text-xs uppercase tracking-widest2 text-mist">
//         {open ? "The seal is broken" : "Tap the seal to open"}
//       </p>

//       <button
//         onClick={() => setOpen(true)}
//         disabled={open}
//         aria-label="Open the invitation seal"
//         className="group relative flex h-40 w-40 items-center justify-center rounded-full border border-brass/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass"
//       >
//         <motion.div
//           animate={{ rotate: open ? 0 : [0, 1.5, -1.5, 0] }}
//           transition={{
//             duration: 4,
//             repeat: open ? 0 : Infinity,
//             ease: "easeInOut",
//           }}
//         >
//           <Lattice progress={open ? 1 : 0.55} variant="seal" size={160} />
//         </motion.div>

//         <AnimatePresence>
//           {!open && (
//             <motion.span
//               exit={{ opacity: 0, scale: 1.4 }}
//               className="absolute inset-0 rounded-full border border-plum/40"
//             />
//           )}
//         </AnimatePresence>
//       </button>

//       <AnimatePresence>
//         {open && (
//           <motion.a
//             href="#invitation"
//             initial={{ opacity: 0, y: 12 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6, delay: 0.4 }}
//             className="font-body text-sm uppercase tracking-widest2 text-brass underline underline-offset-4"
//           >
//             Read the invitation
//           </motion.a>
//         )}
//       </AnimatePresence>
//     </section>
//   );
// }




"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";

type StageSfx = "ambient" | "melt" | "crack" | "whoosh" | "sparkle";

const SFX_SRC: Record<StageSfx, string> = {
  ambient: "/audio/sfx/ambient-palace.mp3",
  melt: "/audio/sfx/wax-melt.mp3",
  crack: "/audio/sfx/crack.mp3",
  whoosh: "/audio/sfx/whoosh.mp3",
  sparkle: "/audio/sfx/sparkle.mp3",
};

// fixed layout (no Math.random at render) for the wax-fragment burst
const FRAGMENTS = Array.from({ length: 18 }).map((_, i) => {
  const angle = (i / 18) * Math.PI * 2;
  const distance = 60 + ((i * 37) % 50);
  return {
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance - 20,
    rotate: ((i * 53) % 360) - 180,
    size: 3 + (i % 4),
  };
});

const DUST_PARTICLES = [
  { left: "6%", delay: 0, duration: 10, size: 2 },
  { left: "16%", delay: 1.2, duration: 12, size: 3 },
  { left: "24%", delay: 2.6, duration: 9, size: 2 },
  { left: "33%", delay: 0.4, duration: 11, size: 3 },
  { left: "44%", delay: 3.4, duration: 10, size: 2 },
  { left: "54%", delay: 1.6, duration: 13, size: 3 },
  { left: "62%", delay: 4, duration: 9.5, size: 2 },
  { left: "71%", delay: 0.8, duration: 11.5, size: 3 },
  { left: "80%", delay: 2.2, duration: 10.5, size: 2 },
  { left: "89%", delay: 2.9, duration: 12.5, size: 3 },
  { left: "12%", delay: 5, duration: 10, size: 2 },
  { left: "68%", delay: 5.6, duration: 9, size: 3 },
];

export default function Envelope() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const frameRefs = useRef<Array<HTMLDivElement | null>>([]);
  const sealRef = useRef<HTMLButtonElement | null>(null);
  const fragmentWrapRef = useRef<HTMLDivElement | null>(null);
  const flapRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const smokeRef = useRef<HTMLDivElement | null>(null);

  const [started, setStarted] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [caption, setCaption] = useState("Tap the seal to open");

  const howlsRef = useRef<Partial<Record<StageSfx, import("howler").Howl>>>(
    {}
  );

  const reduceMotion = useMemo(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    []
  );

  // idle "camera push-in" while the envelope sits closed
  useEffect(() => {
    if (reduceMotion || !containerRef.current) return;
    const tween = gsap.to(containerRef.current, {
      scale: 1.035,
      duration: 6,
      ease: "power1.inOut",
      yoyo: true,
      repeat: -1,
    });
    return () => {
      tween.kill();
    };
  }, [reduceMotion]);

  async function playSfx(name: StageSfx, opts?: { loop?: boolean; volume?: number }) {
    try {
      const { Howl } = await import("howler");
      if (!howlsRef.current[name]) {
        howlsRef.current[name] = new Howl({
          src: [SFX_SRC[name]],
          loop: opts?.loop ?? false,
          volume: opts?.volume ?? 0.5,
          html5: true,
        });
      }
      howlsRef.current[name]?.play();
    } catch {
      // sound assets are optional — animation continues silently
    }
  }

  useEffect(() => {
    return () => {
      Object.values(howlsRef.current).forEach((h) => h?.unload());
    };
  }, []);

  function handleOpen() {
    if (started) return;
    setStarted(true);
    setCaption("The wax is melting\u2026");
    playSfx("ambient", { loop: true, volume: 0.25 });
    playSfx("melt", { volume: 0.5 });

    const frames = frameRefs.current;
    const ease = "power4.inOut";
    const tl = gsap.timeline();

    // ---- FRAME 2 — wax melting (2s) ----
    tl.to(sealRef.current, {
      scale: 1.1,
      rotate: 4,
      filter: "brightness(1.35) saturate(1.1)",
      duration: 1.1,
      ease: "power2.inOut",
    })
      .to(
        sealRef.current,
        { y: 4, duration: 0.9, ease: "power1.inOut" },
        "<0.2"
      )
      .to(frames[1], { opacity: 1, duration: 1.6, ease }, 0)
      .to(frames[0], { opacity: 0, duration: 1.6, ease }, 0)
      .to(smokeRef.current, { opacity: 0.5, duration: 1.4, ease }, 0.4)
      .addLabel("break", 2);

    // ---- FRAME 3 — seal break (1.5s) ----
    tl.call(() => setCaption("The seal breaks\u2026"), [], "break")
      .call(() => playSfx("crack", { volume: 0.6 }), [], "break")
      .to(
        containerRef.current,
        { x: 5, y: -3, duration: 0.06, repeat: 6, yoyo: true, ease: "power1.inOut" },
        "break"
      )
      .to(sealRef.current, { scale: 0, opacity: 0, duration: 0.5, ease }, "break")
      .fromTo(
        fragmentWrapRef.current?.children ?? [],
        { x: 0, y: 0, rotate: 0, opacity: 1, scale: 0.6 },
        {
          x: (i: number) => FRAGMENTS[i].x,
          y: (i: number) => FRAGMENTS[i].y,
          rotate: (i: number) => FRAGMENTS[i].rotate,
          scale: 1,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          stagger: 0.015,
        },
        "break"
      )
      .to(frames[2], { opacity: 1, duration: 0.9, ease }, "break")
      .to(frames[1], { opacity: 0, duration: 0.9, ease }, "break")
      .to(glowRef.current, { opacity: 0.85, scale: 1.35, duration: 0.7, ease: "power2.out" }, "break+=0.15")
      .addLabel("open", "break+=1.5");

    // ---- FRAME 4 — envelope opens (2.5s) ----
    tl.call(() => setCaption("The envelope opens\u2026"), [], "open")
      .call(() => playSfx("whoosh", { volume: 0.55 }), [], "open")
      .to(flapRef.current, { rotationX: -130, duration: 1.8, ease, transformOrigin: "top center" }, "open")
      .to(frames[3], { opacity: 1, duration: 1.6, ease }, "open+=0.2")
      .to(frames[2], { opacity: 0, duration: 1.6, ease }, "open+=0.2")
      .to(cardRef.current, { y: -26, opacity: 1, duration: 1.8, ease }, "open+=0.4")
      .to(containerRef.current, { scale: 1.07, duration: 2.5, ease: "power2.inOut" }, "open")
      .addLabel("reveal", "open+=2.5");

    // ---- FRAME 5 — invitation reveal (hold 3s) ----
    tl.call(() => setCaption("The invitation is revealed"), [], "reveal")
      .call(() => playSfx("sparkle", { volume: 0.5 }), [], "reveal")
      .to(frames[4], { opacity: 1, duration: 1.3, ease }, "reveal")
      .to(frames[3], { opacity: 0, duration: 1.3, ease }, "reveal")
      .to(cardRef.current, { y: -50, scale: 1.04, duration: 1.5, ease }, "reveal")
      .to(glowRef.current, { opacity: 0.55, duration: 1, ease: "power2.inOut" }, "reveal")
      .to(smokeRef.current, { opacity: 0, duration: 1.5, ease: "power2.out" }, "reveal")
      .call(() => setRevealed(true), [], "reveal+=2.8");
  }

  return (
    <section
      id="envelope"
      className="relative flex min-h-screen snap-start flex-col items-center justify-center gap-8 overflow-hidden bg-ink px-6 text-center"
    >
      {/* camera rig — everything below zooms/shakes together */}
      <div ref={containerRef} className="absolute inset-0">
        {/* the 5 sequence frames, cross-faded by the GSAP timeline */}
        {[
          "/images/envelope-1-closed.png",
          "/images/envelope-2-melting.png",
          "/images/envelope-3-break.png",
          "/images/envelope-4-open.png",
          "/images/envelope-5-reveal.png",
        ].map((src, i) => (
          <div
            key={src}
            ref={(el) => {
              frameRefs.current[i] = el;
            }}
            className="absolute inset-0"
            style={{ opacity: i === 0 ? 1 : 0 }}
          >
            <Image
              src={src}
              alt=""
              fill
              priority={i === 0}
              sizes="100vw"
              quality={92}
              className="object-cover [filter:saturate(0.95)]"
            />
          </div>
        ))}

        {/* luxury dark overlay so foreground reads clearly */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(rgba(0,0,0,0.42), rgba(0,0,0,0.6))",
          }}
        />

        {/* golden glow burst, intensifies at the break */}
        <div
          ref={glowRef}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[38rem] w-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0"
          style={{
            background:
              "radial-gradient(circle, rgba(255,214,140,0.55) 0%, rgba(184,147,90,0.22) 40%, transparent 70%)",
            filter: "blur(10px)",
          }}
        />

        {/* soft smoke, fades in during the melt, fades out on reveal */}
        <div
          ref={smokeRef}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 opacity-0"
          style={{
            background:
              "radial-gradient(60% 60% at 50% 100%, rgba(220,200,170,0.25), transparent 70%)",
            filter: "blur(18px)",
          }}
        />

        {/* gentle vignette, always on */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{ boxShadow: "inset 0 0 16vw 3vw rgba(0,0,0,0.65)" }}
        />

        {/* continuous floating gold particles */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {DUST_PARTICLES.map((p, i) => (
            <span
              key={i}
              className="absolute rounded-full bg-brass/70"
              style={{
                left: p.left,
                bottom: "-6%",
                width: p.size,
                height: p.size,
                animation: `nikah-env-dust ${p.duration}s ease-in-out ${p.delay}s infinite`,
                boxShadow: "0 0 6px 1px rgba(255,214,140,0.55)",
              }}
            />
          ))}
        </div>
        {/* envelope flap, lifts open via rotationX */}
        <div
          ref={flapRef}
          className="pointer-events-none absolute left-1/2 top-[38%] h-24 w-40 -translate-x-1/2 rounded-t-sm border border-brass/40 bg-gradient-to-b from-ivory/15 to-transparent opacity-0 [transform-style:preserve-3d] sm:h-32 sm:w-56"
        />

        {/* invitation card silhouette, slides upward out of the envelope */}
        <div
          ref={cardRef}
          className="pointer-events-none absolute left-1/2 top-1/2 h-40 w-28 -translate-x-1/2 translate-y-8 rounded-sm border border-brass/50 bg-ivory/10 opacity-0 shadow-[0_0_40px_rgba(184,147,90,0.35)] backdrop-blur-[1px] sm:h-52 sm:w-36"
        />

        {/* wax fragment burst */}
        <div
          ref={fragmentWrapRef}
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          {FRAGMENTS.map((f, i) => (
            <span
              key={i}
              className="absolute rounded-sm bg-brass"
              style={{
                width: f.size,
                height: f.size,
                opacity: 0,
                boxShadow: "0 0 5px 1px rgba(255,214,140,0.7)",
              }}
            />
          ))}
        </div>
      </div>

      {/* foreground copy + the interactive seal */}
      <p className="relative z-10 font-body text-xs uppercase tracking-widest2 text-mist">
        {caption}
      </p>

      <button
        ref={sealRef}
        onClick={handleOpen}
        disabled={started}
        aria-label="Break the wax seal to open the invitation"
        className="relative z-10 flex h-28 w-28 items-center justify-center rounded-full border-2 border-brass bg-gradient-to-br from-brass-light via-brass to-brass-dark shadow-[0_0_30px_rgba(184,147,90,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass sm:h-32 sm:w-32"
      >
        <span className="font-arabic text-2xl text-ink sm:text-3xl">
          بسم الله
        </span>
      </button>

      {revealed && (
        <a
          href="#invitation"
          className="relative z-10 font-body text-sm uppercase tracking-widest2 text-brass underline underline-offset-4 opacity-0 [animation:nikah-env-fadein_0.8s_ease-out_forwards]"
        >
          Read the invitation
        </a>
      )}
      <style jsx>{`
        @keyframes nikah-env-dust {
          0% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 0.9;
          }
          50% {
            transform: translateY(-45vh) translateX(6px);
            opacity: 0.6;
          }
          90% {
            opacity: 0.15;
          }
          100% {
            transform: translateY(-85vh) translateX(-4px);
            opacity: 0;
          }
        }

        @keyframes nikah-env-fadein {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}