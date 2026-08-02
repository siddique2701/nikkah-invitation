// "use client";

// import { motion } from "framer-motion";
// import { FiCalendar } from "react-icons/fi";
// import Lattice from "@/components/ui/Lattice";
// import Button from "@/components/ui/Button";
// import { useCountdown } from "@/hooks/useCountdown";
// import { event } from "@/lib/config";
// import { pad } from "@/lib/utils";

// function TimeUnit({ value, label }: { value: number; label: string }) {
//   return (
//     <div className="flex flex-col items-center gap-1">
//       <span className="font-display text-3xl text-ivory tabular-nums sm:text-4xl">
//         {pad(value)}
//       </span>
//       <span className="font-body text-[10px] uppercase tracking-widest2 text-mist">
//         {label}
//       </span>
//     </div>
//   );
// }

// function buildCalendarUrl() {
//   const start = new Date(event.nikah.datetime);
//   const end = new Date(start.getTime() + 2 * 60 * 60 * 1000);
//   const format = (d: Date) => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
//   const params = new URLSearchParams({
//     action: "TEMPLATE",
//     text: `Nikah of ${event.groom.name} & ${event.bride.name}`,
//     dates: `${format(start)}/${format(end)}`,
//     location: event.venue.name,
//     details: "You are lovingly invited to our Nikah ceremony.",
//   });
//   return `https://calendar.google.com/calendar/render?${params.toString()}`;
// }

// export default function Countdown() {
//   const { days, hours, minutes, seconds, isPast } = useCountdown(
//     event.nikah.datetime
//   );

//   return (
//     <section
//       id="countdown"
//       className="relative flex min-h-screen snap-start flex-col items-center justify-center gap-10 overflow-hidden bg-emerald px-6 text-center"
//     >
//       <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-25">
//         <Lattice progress={1} spin size={480} />
//       </div>

//       <div className="relative z-10 flex flex-col items-center gap-2">
//         <span className="font-body text-xs uppercase tracking-widest2 text-mist">
//           The pattern completes on
//         </span>
//         <h2 className="font-display text-2xl text-brass">
//           {event.nikah.displayDate}
//         </h2>
//       </div>

//       <div
//         className="relative z-10 flex items-center gap-6 sm:gap-10"
//         role="timer"
//         aria-live="polite"
//         aria-atomic="true"
//       >
//         {isPast ? (
//           <p className="font-display text-2xl italic text-ivory">
//             The gathering has begun.
//           </p>
//         ) : (
//           <>
//             <TimeUnit value={days} label="Days" />
//             <TimeUnit value={hours} label="Hours" />
//             <TimeUnit value={minutes} label="Min" />
//             <TimeUnit value={seconds} label="Sec" />
//           </>
//         )}
//       </div>

//       <motion.div
//         initial={{ opacity: 0, y: 12 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true, amount: 0.6 }}
//         transition={{ duration: 0.6 }}
//         className="relative z-10"
//       >
//         <Button as="a" href={buildCalendarUrl()} target="_blank" rel="noopener noreferrer" variant="primary">
//           <FiCalendar size={14} /> Add to calendar
//         </Button>
//       </motion.div>

//       <p className="relative z-10 font-body text-xs text-mist">
//         With love, both families
//       </p>
//     </section>
//   );
// }






"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FiCalendar } from "react-icons/fi";
import Lattice from "@/components/ui/Lattice";
import Button from "@/components/ui/Button";
import { useCountdown } from "@/hooks/useCountdown";
import { event } from "@/lib/config";
import { pad } from "@/lib/utils";

function TimeUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <span className="font-display text-3xl text-ivory tabular-nums sm:text-4xl">
        {pad(value)}
      </span>
      <span className="font-body text-[10px] uppercase tracking-widest2 text-mist">
        {label}
      </span>
    </div>
  );
}

function buildCalendarUrl() {
  const start = new Date(event.nikah.datetime);
  const end = new Date(start.getTime() + 2 * 60 * 60 * 1000);
  const format = (d: Date) => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `Nikah of ${event.groom.name} & ${event.bride.name}`,
    dates: `${format(start)}/${format(end)}`,
    location: event.venue.name,
    details: "You are lovingly invited to our Nikah ceremony.",
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export default function Countdown() {
  const { days, hours, minutes, seconds, isPast } = useCountdown(
    event.nikah.datetime
  );

  return (
    <section
      id="countdown"
      className="relative flex min-h-screen snap-start flex-col items-center justify-center gap-10 overflow-hidden bg-emerald px-6 text-center"
    >
      {/* cinematic arch + lantern + mosque backdrop, matches Hero / IslamicIntro / InvitationCard / Venue */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/countdown-bg.png"
          alt=""
          fill
          sizes="100vw"
          quality={92}
          className="object-cover object-center [filter:saturate(0.95)]"
        />
        {/* luxury emerald overlay, keeps the palette consistent with the rest of the site */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(rgba(4,25,18,.72), rgba(4,25,18,.82))",
          }}
        />
        {/* edge vignette for focus */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{ boxShadow: "inset 0 0 18vw 4vw rgba(4,25,18,0.7)" }}
        />
      </div>

      <div className="pointer-events-none absolute inset-0 z-[1] flex items-center justify-center opacity-25">
        <Lattice progress={1} spin size={480} />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-2">
        <span className="font-body text-xs uppercase tracking-widest2 text-mist">
          The pattern completes on
        </span>
        <h2 className="font-display text-2xl text-brass">
          {event.nikah.displayDate}
        </h2>
      </div>

      <div
        className="relative z-10 flex items-center gap-6 sm:gap-10"
        role="timer"
        aria-live="polite"
        aria-atomic="true"
      >
        {isPast ? (
          <p className="font-display text-2xl italic text-ivory">
            The gathering has begun.
          </p>
        ) : (
          <>
            <TimeUnit value={days} label="Days" />
            <TimeUnit value={hours} label="Hours" />
            <TimeUnit value={minutes} label="Min" />
            <TimeUnit value={seconds} label="Sec" />
          </>
        )}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6 }}
        className="relative z-10"
      >
        <Button as="a" href={buildCalendarUrl()} target="_blank" rel="noopener noreferrer" variant="primary">
          <FiCalendar size={14} /> Add to calendar
        </Button>
      </motion.div>

      <p className="relative z-10 font-body text-xs text-mist">
        With love, both families
      </p>
    </section>
  );
}