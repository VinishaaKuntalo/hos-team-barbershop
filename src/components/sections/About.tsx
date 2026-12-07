import { business } from "../../data/business";
import { Container } from "../ui/Container";
import { PlaceholderBadge } from "../ui/PlaceholderBadge";
import { SectionHeading } from "../ui/SectionHeading";

export function About() {
  return (
    <section id="about" className="bg-cream py-24">
      <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="About" title="A neighbourhood barbershop" />
          <p className="mt-6 text-base leading-relaxed text-ink/80">
            {business.name} is a walk-in barbershop in {business.neighbourhood}, offering
            haircuts, fades, beard trims and shaves. No appointment needed — just walk in.
          </p>
          <ul className="mt-6 flex flex-col gap-2 text-sm font-medium uppercase tracking-[0.08em] text-ink/70">
            <li>Walk-ins welcome, no appointment needed</li>
            <li>Cash only</li>
            <li>Wheelchair-accessible entrance</li>
          </ul>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden">
          <PlaceholderBadge />
          <img
            src="https://images.unsplash.com/photo-1640301133543-41fe25ad6450?q=80&w=1200&auto=format&fit=crop"
            alt="Barber at work"
            className="h-full w-full object-cover"
          />
        </div>
      </Container>
    </section>
  );
}
