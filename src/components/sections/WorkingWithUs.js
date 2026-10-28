import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { compliance, workSteps } from "@/data/services";

export default function WorkingWithUs() {
  return (
    <section className="bg-mist py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Working with us"
          title="From brief to bottled, in four steps"
          intro="You keep control of the recipe and the brand. We handle production and testing."
        />

        <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {workSteps.map((step, i) => (
            <li key={step.title} className="rounded-3xl bg-white p-7">
              <span className="font-code text-3xl font-black text-juice">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-5 font-display text-2xl text-ink">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{step.text}</p>
            </li>
          ))}
        </ol>

        <dl className="mt-6 grid gap-px overflow-hidden rounded-3xl bg-line sm:grid-cols-3">
          {compliance.map((item) => (
            <div key={item.label} className="bg-white px-7 py-6">
              <dt className="text-sm text-muted">{item.label}</dt>
              <dd className="mt-1 break-all font-code text-2xl font-black uppercase text-brand">{item.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
