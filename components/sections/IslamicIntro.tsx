// "use client";

// import { motion } from "framer-motion";
// import Lattice from "@/components/ui/Lattice";
// import Button from "@/components/ui/Button";
// import { useSectionInView } from "@/hooks/useSectionInView";
// import { event } from "@/lib/config";

// export default function IslamicIntro() {
//   const { ref, inView } = useSectionInView<HTMLElement>();

//   return (
//     <section
//       id="intro"
//       ref={ref}
//       className="relative flex min-h-screen snap-start flex-col items-center justify-center gap-8 overflow-hidden bg-emerald px-6 text-center"
//     >
//       <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-15">
//         <Lattice progress={inView ? 0.3 : 0} size={420} />
//       </div>

//       <motion.p
//         initial={{ opacity: 0, y: 12 }}
//         animate={inView ? { opacity: 1, y: 0 } : {}}
//         transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
//         dir="rtl"
//         lang="ar"
//         className="font-arabic text-3xl text-brass sm:text-4xl"
//       >
//         {event.quote.arabic}
//       </motion.p>

//       <motion.p
//         initial={{ opacity: 0, y: 12 }}
//         animate={inView ? { opacity: 1, y: 0 } : {}}
//         transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
//         className="max-w-xs font-body text-sm uppercase tracking-widest2 text-mist"
//       >
//         {event.quote.translation}
//       </motion.p>

//       <motion.p
//         initial={{ opacity: 0, y: 12 }}
//         animate={inView ? { opacity: 1, y: 0 } : {}}
//         transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
//         className="font-display italic text-ivory/90"
//       >
//         {event.quote.citation}
//       </motion.p>

//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={inView ? { opacity: 1 } : {}}
//         transition={{ duration: 0.6, delay: 0.5 }}
//       >
//         <Button as="a" href="#envelope" variant="ghost">
//           Continue
//         </Button>
//       </motion.div>
//     </section>
//   );
// }








"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Lattice from "@/components/ui/Lattice";
import Button from "@/components/ui/Button";
import { useSectionInView } from "@/hooks/useSectionInView";
import { event } from "@/lib/config";

// fixed positions/delays (no Math.random at render — avoids hydration mismatch)
const DUST_PARTICLES = [
  { left: "8%", delay: 0, duration: 9, size: 3 },
  { left: "18%", delay: 1.4, duration: 11, size: 2 },
  { left: "27%", delay: 2.8, duration: 8, size: 4 },
  { left: "38%", delay: 0.6, duration: 10, size: 2 },
  { left: "49%", delay: 3.6, duration: 9, size: 3 },
  { left: "58%", delay: 1.8, duration: 12, size: 2 },
  { left: "67%", delay: 4.2, duration: 8.5, size: 3 },
  { left: "76%", delay: 0.9, duration: 10.5, size: 2 },
  { left: "85%", delay: 2.4, duration: 9.5, size: 4 },
  { left: "93%", delay: 3.1, duration: 11.5, size: 2 },
  { left: "14%", delay: 5.2, duration: 10, size: 2 },
  { left: "63%", delay: 5.8, duration: 9, size: 3 },
];

export default function IslamicIntro() {
  const { ref, inView } = useSectionInView<HTMLElement>();

  return (
    <section
      id="intro"
      ref={ref}
      className="relative flex min-h-screen snap-start flex-col items-center justify-center gap-8 overflow-hidden bg-emerald px-6 text-center"
    >
      {/* cinematic Quran background photograph — very slow Ken Burns zoom */}
      <motion.div
        className="absolute inset-0 z-0"
        initial={{ scale: 1 }}
        animate={{ scale: 1.08 }}
        transition={{
          duration: 22,
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
        }}
      >
        <Image
          src="/images/quran-bg.png"
          alt=""
          fill
          sizes="100vw"
          quality={95}
          className="object-cover object-center [filter:saturate(0.9)]"
        />
      </motion.div>

      {/* luxury dark overlay for readability */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(rgba(0,0,0,0.68), rgba(0,0,0,0.78))",
        }}
      />

      {/* soft warm light rays, slowly rotating */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-[2] opacity-40"
        style={{
          background:
            "conic-gradient(from 200deg at 50% 20%, transparent 0deg, rgba(184,147,90,0.16) 12deg, transparent 40deg, transparent 320deg, rgba(184,147,90,0.10) 340deg, transparent 360deg)",
        }}
        initial={{ rotate: 0 }}
        animate={{ rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
      />

      {/* gentle vignette */}
      <div
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          boxShadow: "inset 0 0 16vw 3vw rgba(0,0,0,0.7)",
        }}
      />

      {/* soft blur only around the very edges, keeps center crisp */}
      <div
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background:
            "radial-gradient(120% 120% at 50% 50%, transparent 55%, rgba(0,0,0,0.35) 100%)",
          backdropFilter: "blur(0px)",
        }}
      />

      {/* floating golden dust particles */}
      <div className="pointer-events-none absolute inset-0 z-[3] overflow-hidden">
        {DUST_PARTICLES.map((p, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-brass/70"
            style={{
              left: p.left,
              bottom: "-6%",
              width: p.size,
              height: p.size,
              animation: `nikah-dust-float ${p.duration}s ease-in-out ${p.delay}s infinite`,
              boxShadow: "0 0 6px 1px rgba(184,147,90,0.55)",
            }}
          />
        ))}
      </div>
      <style jsx>{`
        @keyframes nikah-dust-float {
          0% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 0.85;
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
      `}</style>

      {/* existing lattice motif, unchanged */}
      <div className="pointer-events-none absolute inset-0 z-[3] flex items-center justify-center opacity-15">
        <Lattice progress={inView ? 0.3 : 0} size={420} />
      </div>

      {/* golden glow behind the Arabic calligraphy */}
      <div
        className="pointer-events-none absolute z-[3] left-1/2 top-[38%] h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 sm:h-72 sm:w-72"
        style={{
          background:
            "radial-gradient(circle, rgba(184,147,90,0.35) 0%, rgba(184,147,90,0.12) 45%, transparent 70%)",
          filter: "blur(6px)",
        }}
      />

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        dir="rtl"
        lang="ar"
        className="relative z-10 font-arabic text-3xl text-brass sm:text-4xl"
      >
        {event.quote.arabic}
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-xs font-body text-sm uppercase tracking-widest2 text-mist"
      >
        {event.quote.translation}
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 font-display italic text-ivory/90"
      >
        {event.quote.citation}
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="relative z-10"
      >
        <Button as="a" href="#envelope" variant="ghost">
          Continue
        </Button>
      </motion.div>
    </section>
  );
}