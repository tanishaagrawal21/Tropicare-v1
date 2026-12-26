import Container from "@/components/ui/Container";
import PhotoSlot from "@/components/ui/PhotoSlot";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { photos, story } from "@/data/about";

export default function AboutStory() {
  const [main, ...rest] = photos;

  return (
    <section className="py-12 sm:py-14">
      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <Eyebrow>Our story</Eyebrow>
          <h2 className="mt-3 font-display text-4xl leading-[1.05] text-ink sm:text-5xl">
            Real fruit pieces, in every bottle we make.
          </h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted">
            {story.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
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
