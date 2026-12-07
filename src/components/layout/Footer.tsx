import { business } from "../../data/business";
import { Container } from "../ui/Container";

export function Footer() {
  return (
    <footer className="bg-ink py-10">
      <Container className="flex flex-col items-center gap-3 text-center text-sm text-cream/70">
        <p className="font-display text-lg uppercase text-paper">{business.name}</p>
        <p>{business.address}</p>
        <a href={business.phoneHref} className="link-underline text-paper">
          {business.phone}
        </a>
        <p className="mt-4 text-xs uppercase tracking-[0.1em] text-cream/50">
          Independent demo site · Not affiliated with {business.name}
        </p>
      </Container>
    </footer>
  );
}
