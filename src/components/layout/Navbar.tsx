import { useEffect, useState } from "react";
import { business, navLinks } from "../../data/business";
import { ButtonLink } from "../ui/Button";
import { Container } from "../ui/Container";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-paper shadow-md" : "bg-transparent"
      }`}
    >
      <Container className="flex items-center justify-between py-4">
        <a
          href="#top"
          className={`font-display whitespace-nowrap shrink-0 text-lg uppercase tracking-[0.08em] md:text-2xl ${
            scrolled ? "text-ink" : "text-paper"
          }`}
        >
          {business.name}
        </a>

        <ul
          className={`hidden items-center gap-6 text-[0.75rem] font-semibold uppercase tracking-[0.1em] xl:flex ${
            scrolled ? "text-ink" : "text-paper"
          }`}
        >
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="link-underline whitespace-nowrap">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden shrink-0 xl:block">
          <ButtonLink href={business.phoneHref} variant="primary" className="!px-5 !py-3 !text-[0.7rem]">
            Call to Book
          </ButtonLink>
        </div>

        <MobileMenu scrolled={scrolled} />
      </Container>
    </header>
  );
}

function MobileMenu({ scrolled }: { scrolled: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="xl:hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle menu"
        className={`flex h-10 w-10 flex-col items-center justify-center gap-1.5 ${
          scrolled ? "text-ink" : "text-paper"
        }`}
      >
        <span className="block h-[1.5px] w-6 bg-current" />
        <span className="block h-[1.5px] w-6 bg-current" />
      </button>
      {open && (
        <div className="absolute inset-x-0 top-full bg-paper px-6 py-6 shadow-lg">
          <ul className="flex flex-col gap-4 text-sm font-semibold uppercase tracking-[0.1em] text-ink">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={business.phoneHref}
            className="mt-6 block text-center bg-brick px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-paper"
          >
            Call to Book
          </a>
        </div>
      )}
    </div>
  );
}
