// "use client";

// import { motion } from "framer-motion";
// import Lattice from "@/components/ui/Lattice";
// import Button from "@/components/ui/Button";
// import { event } from "@/lib/config";

// const container = {
//   hidden: {},
//   show: {
//     transition: { staggerChildren: 0.15, delayChildren: 0.2 },
//   },
// };

// const item = {
//   hidden: { opacity: 0, y: 16 },
//   show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
// };

// export default function Hero() {
//   return (
//     <section
//       id="hero"
//       className="relative flex min-h-screen snap-start flex-col items-center justify-center overflow-hidden bg-ink px-6 text-center"
//     >
//       {/* ambient background lattice, large and faint */}
//       <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-20">
//         <Lattice progress={0.15} size={560} className="animate-drift-slow" />
//       </div>

//       <motion.div
//         variants={container}
//         initial="hidden"
//         animate="show"
//         className="relative z-10 flex max-w-lg flex-col items-center gap-6"
//       >
//         <motion.span
//           variants={item}
//           className="font-body text-xs uppercase tracking-widest2 text-mist"
//         >
//           Two families, one gathering
//         </motion.span>

//         <motion.h1
//           variants={item}
//           className="font-display text-4xl font-medium leading-tight text-ivory sm:text-5xl"
//         >
//           A pattern completes itself
//           <br />
//           <span className="italic text-brass">only when two arrive.</span>
//         </motion.h1>

//         <motion.p variants={item} className="font-body text-sm text-mist">
//           You are warmly invited to witness the moment ours does.
//         </motion.p>

//         <motion.div variants={item}>
//           <Button as="a" href="#intro" variant="primary">
//             Begin
//           </Button>
//         </motion.div>
//       </motion.div>
//     </section>
//   );
// }





// "use client";

// import Image from "next/image";
// import { motion } from "framer-motion";
// import Lattice from "@/components/ui/Lattice";
// import Button from "@/components/ui/Button";

// const container = {
//   hidden: {},
//   show: {
//     transition: { staggerChildren: 0.15, delayChildren: 0.2 },
//   },
// };

// const item = {
//   hidden: { opacity: 0, y: 16 },
//   show: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
//   },
// };

// export default function Hero() {
//   return (
//     <section className="relative isolate min-h-screen overflow-hidden bg-ink">
//       <div className="absolute inset-0 -z-30">
//         <Image
//           src="/hero-pg.jpg"
//           alt=""
//           fill
//           priority
//           sizes="100vw"
//           className="object-cover object-center saturate-[0.88] blur-[1px] scale-[1.03]"
//         />
//       </div>

//       <div
//         className="absolute inset-0 -z-20"
//         style={{
//           background:
//             "linear-gradient(rgba(4,25,18,.78), rgba(4,25,18,.72))",
//         }}
//       />

//       <div
//         className="absolute inset-0 -z-10"
//         style={{
//           background: `
//             radial-gradient(circle at 50% 42%, rgba(201, 164, 92, 0.12), transparent 24%),
//             radial-gradient(circle at 50% 50%, rgba(16, 60, 45, 0.22), transparent 68%),
//             radial-gradient(circle at center, transparent 58%, rgba(3, 15, 11, 0.34) 100%)
//           `,
//           mixBlendMode: "screen",
//         }}
//       />

//       <div className="absolute inset-0 -z-10 bg-emerald-950/10 backdrop-blur-[2px]" />
//       <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/10 via-transparent to-black/25" />

//       <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center">
//         <Lattice className="h-[62vmin] w-[62vmin] text-brass/10" />
//       </div>

//       <div className="relative z-10 flex min-h-screen items-center justify-center px-6">
//         <motion.div
//           variants={container}
//           initial="hidden"
//           animate="show"
//           className="mx-auto flex max-w-3xl flex-col items-center text-center"
//         >
//           <motion.p
//             variants={item}
//             className="font-body text-[11px] uppercase tracking-[0.45em] text-ivory/55 sm:text-xs"
//           >
//             Two families, one gathering
//           </motion.p>

//           <motion.h1
//             variants={item}
//             className="mt-8 font-display text-5xl leading-[0.92] text-ivory sm:text-6xl md:text-7xl"
//           >
//             A pattern completes itself
//           </motion.h1>

//           <motion.p
//             variants={item}
//             className="mt-3 font-display text-4xl italic leading-none text-brass sm:text-5xl md:text-6xl"
//           >
//             only when two arrive.
//           </motion.p>

//           <motion.p
//             variants={item}
//             className="mt-8 max-w-xl font-body text-base text-ivory/70"
//           >
//             You are warmly invited to witness the moment ours does.
//           </motion.p>

//           <motion.div variants={item} className="mt-10">
//             <Button as="a" href="#intro">
//               Begin
//             </Button>
//           </motion.div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }






"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Lattice from "@/components/ui/Lattice";
import Button from "@/components/ui/Button";
import { event } from "@/lib/config";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen snap-start flex-col items-center justify-center overflow-hidden bg-ink px-6 text-center"
    >
      {/* cinematic background photograph */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_30%] sm:object-center [filter:saturate(0.82)_sepia(0.06)]"
        />
        {/* soft vignette + bloom, sits above the photo, below the color overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 90% at 50% 38%, rgba(184,147,90,0.10), transparent 60%), radial-gradient(140% 100% at 50% 100%, rgba(4,25,18,0.9), transparent 55%), radial-gradient(140% 100% at 50% 0%, rgba(4,25,18,0.55), transparent 45%)",
          }}
        />
        {/* luxury emerald overlay — keeps the green luxury theme readable */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(rgba(4,25,18,.78), rgba(4,25,18,.72))",
          }}
        />
        {/* edge vignette for focus */}
        <div
          className="absolute inset-0"
          style={{
            boxShadow: "inset 0 0 18vw 4vw rgba(4,25,18,0.65)",
          }}
        />
      </div>

      {/* ambient background lattice, large and faint */}
      <div className="pointer-events-none absolute inset-0 z-[1] flex items-center justify-center opacity-20">
        <Lattice progress={0.15} size={560} className="animate-drift-slow" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 flex max-w-lg flex-col items-center gap-6"
      >
        <motion.span
          variants={item}
          className="font-body text-xs uppercase tracking-widest2 text-mist"
        >
          Two families, one gathering
        </motion.span>

        <motion.h1
          variants={item}
          className="font-display text-4xl font-medium leading-tight text-ivory sm:text-5xl"
        >
          A pattern completes itself
          <br />
          <span className="italic text-brass">only when two arrive.</span>
        </motion.h1>

        <motion.p variants={item} className="font-body text-sm text-mist">
          You are warmly invited to witness the moment ours does.
        </motion.p>

        <motion.div variants={item}>
          <Button as="a" href="#intro" variant="primary">
            Begin
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}