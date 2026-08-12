/**
 * lib/config.ts
 * Single source of truth for this invitation.
 * Edit this file to re-theme the entire site for a different couple/event.
 */

export const event = {
  groom: {
    name: "S MOHAMED THAHA",
    credentials: "BBA (Camp Dubai)",
    parent: "Son of Mr. M SHEIK ABDULLAH",
  },
  bride: {
    name: "A ROSLINA",
    // credentials: ",
    parent: "Daughter of Mr. ASRAR AHAMED",
  },
  nikah: {
    // ISO datetime — used to drive the live countdown
    datetime: "2026-09-07T11:00:00+05:30",
    displayDate: "07 September 2026",
    displayTime: "11:00 AM",
  },
  venue: {
    name: "MOHAIDEEN JUMU'A MOSQUE",
    addressLines: ["MALLIPATTINAM", "THANJAVUR DISTRICT"],
    // mapQuery: "https://www.google.com/maps?q=10.2813234,79.31654",
    // mapQuery: "Masjid, Mallipattinam, Thanjavur District",
    mapQuery: "Masjid, Mallipattinam",
    // Replace with a real static map / embed URL at build time
    mapEmbedSrc:
      // "https://www.google.com/maps/embed/v1/place?key=YOUR_GOOGLE_MAPS_KEY&q=Venue+Name",
      "https://www.google.com/maps/place/Masjid/@10.2813235,79.3142872,329m/data=!3m1!1e3!4m10!1m2!2m1!1smallipattinam+masjid!3m6!1s0x3b00033ef1952421:0xe1548b3c0fd24c33!8m2!3d10.2813234!4d79.31654!15sChRtYWxsaXBhdHRpbmFtIG1hc2ppZJIBBm1vc3F1ZeABAA!16s%2Fg%2F11c1q158_6?entry=ttu&g_ep=EgoyMDI2MDcyOS4wIKXMDSoASAFQAw%3D%3D"
      // "https://www.google.com/maps?q=10.2813234,79.31654"
    },
  quote: {
    arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    translation: "In the name of Allah, the Most Gracious, the Most Merciful",
    citation: "\u201cAnd We created you in pairs.\u201d — Qur'an 78:8",
  },
  site: {
    title: "The Gathering Light — A Nikah Invitation",
    description:
      "You are lovingly invited to celebrate the Nikah of two families becoming one.",
    ogImage: "/og-image.png",
    url: "https://example-nikah-invitation.vercel.app",
  },
  audio: {
    src: "/audio/nasheed.mp3",
  },
} as const;
