import AboutPreview from "@/components/sections/AboutPreview";
import Capabilities from "@/components/sections/Capabilities";
import Collection from "@/components/sections/Collection";
import Hero from "@/components/sections/Hero";
import QualityPolicy from "@/components/sections/QualityPolicy";
import QuoteCta from "@/components/sections/QuoteCta";

export default function Home() {
  return (
    <main>
      <Hero />
      <AboutPreview />
      <Capabilities />
      <QualityPolicy />
      <Collection />
      <QuoteCta />
    </main>
  );
}
