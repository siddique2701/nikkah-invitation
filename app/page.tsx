import SoundToggle from "@/components/ui/SoundToggle";
import ScrollProgress from "@/components/ui/ScrollProgress";
import Hero from "@/components/sections/Hero";
import IslamicIntro from "@/components/sections/IslamicIntro";
import Envelope from "@/components/sections/Envelope";
import InvitationCard from "@/components/sections/InvitationCard";
import Venue from "@/components/sections/Venue";
import Countdown from "@/components/sections/Countdown";

export default function Home() {
  return (
    <main className="snap-y snap-mandatory overflow-y-auto">
      <SoundToggle />
      <ScrollProgress />
      <Hero />
      <IslamicIntro />
      <Envelope />
      <InvitationCard />
      <Venue />
      <Countdown />
    </main>
  );
}
