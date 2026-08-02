import type { Metadata } from "next";
import { Fraunces, Amiri, Manrope } from "next/font/google";
import AudioProvider from "@/components/providers/AudioProvider";
import { event } from "@/lib/config";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  style: ["normal", "italic"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const amiri = Amiri({
  subsets: ["arabic"],
  variable: "--font-amiri",
  weight: ["400", "700"],
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(event.site.url),
  title: event.site.title,
  description: event.site.description,
  openGraph: {
    title: event.site.title,
    description: event.site.description,
    images: [{ url: event.site.ogImage, width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: event.site.title,
    description: event.site.description,
    images: [event.site.ogImage],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: `Nikah of ${event.groom.name} & ${event.bride.name}`,
    startDate: event.nikah.datetime,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: {
      "@type": "Place",
      name: event.venue.name,
      address: event.venue.addressLines.join(", "),
    },
  };

  return (
    <html lang="en" className={`${fraunces.variable} ${amiri.variable} ${manrope.variable}`}>
      <body className="bg-ink font-body text-ivory antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AudioProvider>{children}</AudioProvider>
      </body>
    </html>
  );
}
