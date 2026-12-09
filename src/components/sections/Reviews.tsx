import { business, reviewThemes } from "../../data/business";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";

export function Reviews() {
  return (
    <section id="reviews" className="bg-ink py-24">
      <Container>
        <SectionHeading
          eyebrow="On Google"
          title={`${business.googleReviewCount} Google reviews · ${business.googleRating}★`}
          light
        />
        <p className="mt-6 max-w-2xl text-sm text-cream/70">
          What comes up most often in Google reviews — these are review topics Google itself
          extracts from customer feedback, not individual quotes.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          {reviewThemes.map((theme) => (
            <span
              key={theme.label}
              className="border border-pine-light/40 px-5 py-2.5 text-sm font-medium uppercase tracking-[0.06em] text-pine-light"
            >
              {theme.label}
            </span>
          ))}
        </div>
      </Container>
    </section>
  );
}
