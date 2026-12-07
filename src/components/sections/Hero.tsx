import { business } from "../../data/business";
import { ButtonLink } from "../ui/Button";
import { Container } from "../ui/Container";
import { PlaceholderBadge } from "../ui/PlaceholderBadge";

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden bg-ink">
      <div className="absolute inset-0">
        <PlaceholderBadge />
        <img
          src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=1920&auto=format&fit=crop"
          alt="Barbershop interior"
          className="h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/20" />
      </div>

      <Container className="relative z-10 pt-28 pb-20">
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-brass-light">
          {business.neighbourhood} · Walk-ins Welcome
        </span>
        <h1 className="font-display mt-5 max-w-3xl text-5xl uppercase leading-[1.05] text-paper md:text-7xl">
          {business.name}
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-cream md:text-lg">
          Haircuts, fades, beard trims and hot towel shaves — no appointment needed.
          Trusted by {business.googleReviewCount}+ Google reviews, rated {business.googleRating}★.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <ButtonLink href={business.phoneHref} variant="primary">
            Call {business.phone}
          </ButtonLink>
          <ButtonLink href="#visit" variant="secondary">
            Get Directions
          </ButtonLink>
        </div>
        <p className="mt-6 text-xs uppercase tracking-[0.15em] text-cream/70">
          Cash only · Wheelchair-accessible entrance
        </p>
      </Container>
    </section>
  );
}
