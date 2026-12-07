import { services } from "../../data/business";
import { Container } from "../ui/Container";
import { PlaceholderBadge } from "../ui/PlaceholderBadge";
import { SectionHeading } from "../ui/SectionHeading";

export function Services() {
  return (
    <section id="services" className="bg-paper py-24">
      <Container>
        <SectionHeading eyebrow="Services" title="What we do" />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {services.map((service) => (
            <div key={service.name} className="group relative overflow-hidden bg-ink">
              <PlaceholderBadge />
              <div className="relative h-56">
                <img
                  src={service.image}
                  alt={service.name}
                  className="h-full w-full object-cover opacity-70 transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl uppercase text-paper">{service.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/80">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
