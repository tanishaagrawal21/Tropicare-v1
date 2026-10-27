// Placeholder sections; each becomes a component in src/components/sections during the UI step
export default function Home() {
  return (
    <main className="flex flex-col gap-16 p-8">
      <section id="hero">
        <h1 className="text-4xl font-bold">One of the earliest chunk-based co-packers in India</h1>
      </section>

      <section id="about">
        <h2 className="text-2xl font-bold">About Us</h2>
      </section>

      <section id="capabilities">
        <p className="text-sm uppercase tracking-wide">Production Excellence</p>
        <h2 className="text-2xl font-bold">Our Advanced Capabilities</h2>
      </section>

      <section id="quality">
        <p className="text-sm uppercase tracking-wide">Excellence in every drop</p>
        <h2 className="text-2xl font-bold">Our Quality Policy</h2>
      </section>

      <section id="collection">
        <p className="text-sm uppercase tracking-wide">Our Collection</p>
        <h2 className="text-2xl font-bold">Premium Beverage Range</h2>
      </section>
    </main>
  );
}
