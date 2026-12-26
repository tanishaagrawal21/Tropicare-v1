import ProductGrid from "@/components/sections/ProductGrid";
import QuoteCta from "@/components/sections/QuoteCta";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import { productRange, products } from "@/data/products";

export const metadata = {
  title: "Products",
  description:
    "The Tropicare beverage range: fruit-chunk drinks, juices and nectars, and carbonated soft drinks, available in multiple pack sizes and under your own brand.",
};

export default function ProductsPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Our drinks"
        title="Drinks we bottle"
        intro="Fruit-chunk drinks, juices and carbonated soft drinks. Every drink here can also be made under your own brand."
      />

      <section className="py-12 sm:py-14">
        <Container>
          <ProductGrid products={products} categories={productRange} />
        </Container>
      </section>

      <QuoteCta />
    </main>
  );
}
