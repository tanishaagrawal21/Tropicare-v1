import AboutPreview from "@/components/sections/AboutPreview";
import Capabilities from "@/components/sections/Capabilities";
import Hero from "@/components/sections/Hero";
import PartnersBand from "@/components/sections/PartnersBand";
import QualityPolicy from "@/components/sections/QualityPolicy";
import QuoteCta from "@/components/sections/QuoteCta";

export default function Home() {
  return (
    <main>
      <Hero />
      <AboutPreview />
      <PartnersBand />
      <Capabilities />
      <QualityPolicy />
      <QuoteCta />
    </main>
  );
}
