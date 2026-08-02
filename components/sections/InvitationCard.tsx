// "use client";

// import { motion } from "framer-motion";
// import Lattice from "@/components/ui/Lattice";
// import Button from "@/components/ui/Button";
// import { useSectionInView } from "@/hooks/useSectionInView";
// import { event } from "@/lib/config";

// export default function InvitationCard() {
//   const { ref, inView } = useSectionInView<HTMLElement>();

//   return (
//     <section
//       id="invitation"
//       ref={ref}
//       className="relative flex min-h-screen snap-start items-center justify-center bg-emerald px-6 py-16"
//     >
//       <motion.div
//         initial={{ opacity: 0, y: 24 }}
//         animate={inView ? { opacity: 1, y: 0 } : {}}
//         transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
//         className="relative w-full max-w-md rounded-md border border-brass/30 bg-ivory px-8 py-12 text-center shadow-2xl"
//       >
//         <div className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 opacity-70">
//           <Lattice progress={inView ? 0.7 : 0} variant="frame" size={80} />
//         </div>

//         <p className="mb-8 font-body text-[11px] uppercase tracking-widest2 text-emerald/70">
//           With the blessings of both families
//         </p>

//         <div className="mb-6">
//           <h2 className="font-display text-2xl text-ink">{event.groom.name}</h2>
//           <p className="mt-1 font-body text-xs uppercase tracking-widest2 text-brass-dark">
//             {event.groom.credentials}
//           </p>
//           <p className="mt-1 font-body text-xs italic text-ink/60">
//             {event.groom.parent}
//           </p>
//         </div>

//         <div className="my-6 flex items-center justify-center gap-3 text-brass">
//           <span className="h-px w-10 bg-brass/50" />
//           <span className="font-display text-lg italic">&amp;</span>
//           <span className="h-px w-10 bg-brass/50" />
//         </div>

//         <div className="mb-8">
//           <h2 className="font-display text-2xl text-ink">{event.bride.name}</h2>
//           <p className="mt-1 font-body text-xs uppercase tracking-widest2 text-brass-dark">
//             {event.bride.credentials}
//           </p>
//           <p className="mt-1 font-body text-xs italic text-ink/60">
//             {event.bride.parent}
//           </p>
//         </div>

//         <p className="mb-8 font-body text-sm uppercase tracking-widest2 text-ink">
//           {event.nikah.displayDate} &middot; {event.nikah.displayTime}
//         </p>

//         <Button as="a" href="#venue" variant="ghost" className="border-emerald text-emerald hover:bg-emerald/10">
//           View venue
//         </Button>
//       </motion.div>
//     </section>
//   );
// }







"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { useSectionInView } from "@/hooks/useSectionInView";
import { event } from "@/lib/config";

/** small brass floral-corner flourish, reused at all four corners */
function CornerFlourish({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 60"
      className={className}
      width={44}
      height={44}
      aria-hidden="true"
    >
      <path
        d="M4 4 C 4 20, 10 30, 26 30 M4 4 C 20 4, 30 10, 30 26"
        fill="none"
        stroke="#B8935A"
        strokeWidth="1"
        opacity="0.8"
      />
      <path
        d="M4 4 C 4 14, 8 18, 14 18"
        fill="none"
        stroke="#B8935A"
        strokeWidth="0.8"
        opacity="0.6"
      />
      <circle cx="14" cy="18" r="1.6" fill="#B8935A" opacity="0.8" />
      <circle cx="18" cy="14" r="1.6" fill="#B8935A" opacity="0.8" />
      <circle cx="4" cy="4" r="2" fill="#B8935A" opacity="0.9" />
    </svg>
  );
}

/** crescent + star emblem, sits astride the card's arch */
function CrescentEmblem() {
  return (
    <svg viewBox="0 0 60 60" width={40} height={40} aria-hidden="true">
      <path
        d="M36 12 A16 16 0 1 0 36 48 A12.5 12.5 0 1 1 36 12 Z"
        fill="#B8935A"
      />
      <path
        d="M44 14 l2.1 4.4 4.9.6 -3.6 3.4 .9 4.8 -4.3-2.3 -4.3 2.3 .9-4.8 -3.6-3.4 4.9-.6z"
        fill="#B8935A"
      />
    </svg>
  );
}

export default function InvitationCard() {
  const { ref, inView } = useSectionInView<HTMLElement>();

  return (
    <section
      id="invitation"
      ref={ref}
      className="relative flex min-h-screen snap-start items-center justify-center overflow-hidden px-6 py-16"
    >
      {/* cinematic arch + lantern backdrop */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/invitation-bg.png"
          alt=""
          fill
          sizes="100vw"
          quality={92}
          className="object-cover [filter:saturate(0.95)]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(rgba(4,25,18,0.55), rgba(4,25,18,0.72))",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{ boxShadow: "inset 0 0 18vw 4vw rgba(4,25,18,0.7)" }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-md rounded-t-[3.5rem] rounded-b-2xl border-2 border-brass bg-ivory px-8 pb-12 pt-16 text-center shadow-[0_30px_80px_rgba(0,0,0,0.55)]"
      >
        {/* inner hairline border, echoes the reference card's double frame */}
        <div className="pointer-events-none absolute inset-2 rounded-t-[3rem] rounded-b-xl border border-brass/50" />

        {/* crescent + star, astride the arch */}
        <div className="pointer-events-none absolute left-1/2 -top-5 -translate-x-1/2">
          <CrescentEmblem />
        </div>

        {/* floral corner flourishes */}
        <CornerFlourish className="pointer-events-none absolute left-1 top-8" />
        <CornerFlourish className="pointer-events-none absolute right-1 top-8 -scale-x-100" />
        <CornerFlourish className="pointer-events-none absolute bottom-1 left-1 -scale-y-100" />
        <CornerFlourish className="pointer-events-none absolute bottom-1 right-1 -scale-x-100 -scale-y-100" />

        <p
          dir="rtl"
          lang="ar"
          className="mb-3 font-arabic text-2xl text-brass-dark"
        >
          {event.quote.arabic}
        </p>

        <p className="mb-8 font-body text-[11px] uppercase tracking-widest2 text-emerald/70">
          With the blessings of both families
        </p>

        <div className="mb-6">
          <h2 className="font-display text-2xl text-ink">{event.groom.name}</h2>
          <p className="mt-1 font-body text-xs uppercase tracking-widest2 text-brass-dark">
            {event.groom.credentials}
          </p>
          <p className="mt-1 font-body text-xs italic text-ink/60">
            {event.groom.parent}
          </p>
        </div>

        <div className="my-6 flex items-center justify-center gap-3 text-brass">
          <span className="h-px w-10 bg-brass/50" />
          <span className="font-display text-lg italic">&amp;</span>
          <span className="h-px w-10 bg-brass/50" />
        </div>

        <div className="mb-8">
          <h2 className="font-display text-2xl text-ink">{event.bride.name}</h2>
          <p className="mt-1 font-body text-xs uppercase tracking-widest2 text-brass-dark">
            {/* {event.bride.credentials} */}
          </p>
          <p className="mt-1 font-body text-xs italic text-ink/60">
            {event.bride.parent}
          </p>
        </div>

        <p className="mb-2 font-body text-sm uppercase tracking-widest2 text-ink">
          {event.nikah.displayDate} &middot; {event.nikah.displayTime}
        </p>

        <div className="mx-auto mb-8 flex w-16 items-center justify-center gap-2 text-brass">
          <span className="h-px flex-1 bg-brass/50" />
          <span className="h-1.5 w-1.5 rotate-45 bg-brass" />
          <span className="h-px flex-1 bg-brass/50" />
        </div>

        <Button
          as="a"
          href="#venue"
          variant="ghost"
          className="border-emerald text-emerald hover:bg-emerald/10"
        >
          View venue
        </Button>
      </motion.div>
    </section>
  );
}