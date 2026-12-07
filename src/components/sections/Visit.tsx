import { business, businessHours } from "../../data/business";
import { ButtonLink } from "../ui/Button";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";

export function Visit() {
  return (
    <section id="visit" className="bg-paper py-24">
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Visit" title="Find us" />
          <p className="mt-6 text-base text-ink/80">{business.address}</p>
          <p className="mt-1 text-base text-ink/80">{business.neighbourhood}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <ButtonLink href={business.phoneHref} variant="primary">
              Call {business.phone}
            </ButtonLink>
            <ButtonLink href={business.googleMapsUrl} variant="ghost" target="_blank" rel="noreferrer">
              View on Google Maps
            </ButtonLink>
          </div>
        </div>
        <div>
          <h3 className="font-display text-xl uppercase text-ink">Hours</h3>
          <ul className="mt-5 flex flex-col divide-y divide-ink/10 text-sm">
            {businessHours.days.map((day) => (
              <li key={day.label} className="flex items-center justify-between py-2.5">
                <span className="font-medium uppercase tracking-[0.06em] text-ink/70">{day.label}</span>
                <span className="text-ink">{day.hours}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
