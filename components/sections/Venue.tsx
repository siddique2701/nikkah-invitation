"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FiMapPin, FiNavigation } from "react-icons/fi";
import Lattice from "@/components/ui/Lattice";
import Button from "@/components/ui/Button";
import { useSectionInView } from "@/hooks/useSectionInView";
import { event } from "@/lib/config";

/** crescent + star emblem, echoes the one used on the InvitationCard */
function CrescentEmblem() {
  return (
    <svg viewBox="0 0 60 60" width={36} height={36} aria-hidden="true">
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

export default function Venue() {
  const { ref, inView } = useSectionInView<HTMLElement>();
  const directionsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    event.venue.mapQuery
  )}`;

  return (
    <section
      id="venue"
      ref={ref}
      className="relative flex min-h-screen snap-start flex-col items-center justify-center gap-6 overflow-hidden bg-ink px-6 text-center"
    >
      {/* cinematic mosque backdrop — matches the treatment used on Hero / IslamicIntro / InvitationCard */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/venue-bg.png"
          alt=""
          fill
          sizes="100vw"
          quality={92}
          className="object-cover object-center [filter:saturate(0.9)]"
        />
        {/* luxury emerald overlay, keeps the palette consistent with the rest of the site */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(rgba(4,25,18,.82), rgba(4,25,18,.78))",
          }}
        />
        {/* edge vignette for focus */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{ boxShadow: "inset 0 0 18vw 4vw rgba(4,25,18,0.7)" }}
        />
      </div>

      {/* crescent emblem, astride the top of the content */}
      <div className="pointer-events-none relative z-10">
        <CrescentEmblem />
      </div>

      <div className="relative z-10 flex h-24 w-24 items-center justify-center">
        <div className="pointer-events-none absolute inset-0 opacity-40">
          <Lattice progress={inView ? 0.85 : 0} size={96} />
        </div>
        <FiMapPin className="relative z-10 text-brass" size={28} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center gap-3"
      >
        <h2 className="font-display text-2xl text-ivory">{event.venue.name}</h2>
        <p className="font-body text-sm text-mist">
          {event.venue.addressLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
      </motion.div>

      <Button
        as="a"
        href={directionsHref}
        target="_blank"
        rel="noopener noreferrer"
        variant="primary"
        className="relative z-10"
      >
        <FiNavigation size={14} /> Get directions
      </Button>

      <a
        href="#countdown"
        className="relative z-10 mt-2 font-body text-xs uppercase tracking-widest2 text-mist underline underline-offset-4"
      >
        Continue
      </a>
    </section>
  );
}