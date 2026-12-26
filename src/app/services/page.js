import LineExplorer from "@/components/sections/LineExplorer";
import QuoteCta from "@/components/sections/QuoteCta";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import { productionLines } from "@/data/lines";

export const metadata = {
  title: "Services",
  description:
    "Beverage co-packing in India on two dedicated lines: hot-fill for juices and fruit-chunk drinks, and carbonated soft drinks. Machine specifications for each line.",
};

export default function ServicesPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Co-packing services"
        title="We make the drink. You build the brand."
        intro="Two dedicated lines, one for hot-filled juices and chunk-based
         drinks, one for carbonated soft drinks. Pick a line to see its machine specifications."
      />

      <section className="py-12 sm:py-14">
        <Container>
          {/* Carbonated first, so it is the tab shown by default */}
          <LineExplorer lines={[...productionLines].reverse()} />
        </Container>
      </section>

      <QuoteCta />
    </main>
  );
}
