import { ComeFunziona } from "@/components/home/ComeFunziona";
import { EventiPreview } from "@/components/home/EventiPreview";
import { Hero } from "@/components/home/Hero";
import { InfoStrip } from "@/components/home/InfoStrip";
import { Locale } from "@/components/home/Locale";
import { Orari } from "@/components/home/Orari";
import { Storefront } from "@/components/home/Storefront";
import { Marquee } from "@/components/motion/Marquee";

const marquee = ["Torno tardi", "Torno & brindo", "Torno a casa", "E torno da Torno®", "Un disco alla volta"];

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee items={marquee} />
      <InfoStrip />
      <Locale />
      <Orari />
      <ComeFunziona />
      <EventiPreview />
      <Storefront />
    </>
  );
}
