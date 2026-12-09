import { useState } from "react";
import { business, businessHours } from "../../data/business";
import { ButtonLink } from "../ui/Button";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";

const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function hoursForDate(date: Date): string {
  const label = DAY_NAMES[date.getDay()];
  return businessHours.days.find((d) => d.label === label)!.hours;
}

function parseHour(time: string): number {
  const [clock, meridiem] = time.trim().split(" ");
  let hour = Number(clock.split(":")[0]);
  if (meridiem === "PM" && hour !== 12) hour += 12;
  if (meridiem === "AM" && hour === 12) hour = 0;
  return hour;
}

function formatHour(hour: number): string {
  const period = hour >= 12 ? "PM" : "AM";
  const hour12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${hour12}:00 ${period}`;
}

function slotsForDate(date: Date): string[] {
  const [openStr, closeStr] = hoursForDate(date).split("–").map((s) => s.trim());
  const openHour = parseHour(openStr);
  const closeHour = parseHour(closeStr);
  const slots: string[] = [];
  for (let h = openHour; h < closeHour; h++) slots.push(formatHour(h));
  return slots;
}

const upcomingDates = Array.from({ length: 14 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() + i);
  return d;
});

export function Booking() {
  const [selectedDateIndex, setSelectedDateIndex] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const selectedDate = upcomingDates[selectedDateIndex];
  const slots = slotsForDate(selectedDate);

  return (
    <section id="book" className="bg-cream py-24">
      <Container>
        <SectionHeading
          eyebrow="Book Appointment"
          title="Pick a time"
          description="A preview of what online booking could look like for this shop."
        />

        <div className="mt-10 inline-flex items-center gap-2 border border-pine/40 bg-paper px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-pine">
          Preview feature · Online booking coming soon
        </div>

        <div className="mt-8 flex gap-3 overflow-x-auto pb-2">
          {upcomingDates.map((date, i) => (
            <button
              key={date.toISOString()}
              onClick={() => {
                setSelectedDateIndex(i);
                setSelectedSlot(null);
              }}
              className={`flex shrink-0 flex-col items-center gap-1 border px-4 py-3 text-center transition-colors ${
                i === selectedDateIndex
                  ? "border-pine bg-pine text-paper"
                  : "border-ink/15 bg-paper text-ink hover:border-pine/50"
              }`}
            >
              <span className="text-[0.65rem] font-semibold uppercase tracking-[0.1em]">
                {date.toLocaleDateString("en-US", { weekday: "short" })}
              </span>
              <span className="font-display text-xl">{date.getDate()}</span>
            </button>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {slots.map((slot) => (
            <button
              key={slot}
              onClick={() => setSelectedSlot(slot)}
              className={`border px-5 py-2.5 text-sm font-medium transition-colors ${
                slot === selectedSlot
                  ? "border-pine bg-pine text-paper"
                  : "border-ink/15 bg-paper text-ink hover:border-pine/50"
              }`}
            >
              {slot}
            </button>
          ))}
        </div>

        {selectedSlot && (
          <div className="mt-10 max-w-xl border border-pine/30 bg-paper p-6">
            <p className="font-display text-lg uppercase text-ink">
              {selectedDate.toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
              })}{" "}
              at {selectedSlot}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink/70">
              This is a preview of upcoming booking functionality — it isn't live yet.{" "}
              {business.name} currently welcomes walk-ins, first come first served. Call ahead to
              line up this time.
            </p>
            <div className="mt-5">
              <ButtonLink href={business.phoneHref} variant="primary">
                Call {business.phone}
              </ButtonLink>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
