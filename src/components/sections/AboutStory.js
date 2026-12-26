import Container from "@/components/ui/Container";
import PhotoSlot from "@/components/ui/PhotoSlot";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { photos, whyChooseUs } from "@/data/about";

export default function AboutStory() {
  const [main, ...rest] = photos;

  return (
    <section className="py-12 sm:py-14">
      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <Eyebrow className="text-base [-webkit-text-stroke:0.7px]">Why choose us</Eyebrow>
          <h2 className="mt-3 font-display text-4xl leading-[1.05] text-ink sm:text-5xl">
            A partner you can rely on, batch after batch.
          </h2>
          <ol className="mt-8 space-y-6">
            {whyChooseUs.map((item, i) => (
              <li key={item.title} className="flex gap-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-soft font-code text-sm font-black text-brand">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-2xl text-ink">{item.title}</h3>
                  <p className="mt-1 text-lg leading-relaxed text-muted">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <PhotoSlot src={main.src} caption={main.caption} className="row-span-2" />
          {rest.map((photo) => (
            <PhotoSlot key={photo.caption} src={photo.src} caption={photo.caption} sizes="(min-width: 1024px) 20vw, 50vw" className="aspect-square" />
          ))}
        </div>
      </Container>
    </section>
  );
}
