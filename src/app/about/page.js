import AboutStory from "@/components/sections/AboutStory";
import Principles from "@/components/sections/Principles";
import QualityReport from "@/components/sections/QualityReport";
import QuoteCta from "@/components/sections/QuoteCta";
import PageHeader from "@/components/ui/PageHeader";

export const metadata = {
  title: "About Us",
  description:
    "Tropicare Beverages is one of India's earliest chunk-based beverage co-packers. Why brands choose us, our 12-check quality process, and our vision and mission.",
};

export default function AboutPage() {
  return (
    <main>
      <PageHeader
        eyebrow="About us"
        title="Among the first in India to bottle fruit chunks."
        intro="We make drinks for other brands, on our own lines, and test every batch before it leaves the plant."
      />
      <AboutStory />
      <QualityReport />
      <Principles />
      <QuoteCta />
    </main>
  );
}
