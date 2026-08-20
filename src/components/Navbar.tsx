import { useEffect, useRef, useState } from "react";
import { Coffee, Menu, X } from "lucide-react";

const links = [
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const goingDown = y > lastY.current;
      setHidden(goingDown && y > 120);
      if (goingDown && y > 120) setOpen(false);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:px-6 sm:pt-5 ${
        hidden ? "-translate-y-[130%]" : "translate-y-0"
      }`}
    >
      <nav className="w-full max-w-4xl rounded-full border border-border/70 bg-card/80 shadow-island backdrop-blur-xl">
        <div className="flex items-center justify-between gap-4 px-4 py-2.5 sm:px-5">
          <a
            href="#top"
            className="flex shrink-0 items-center gap-2 text-foreground"
            aria-label="Columbus home"
          >
            <Coffee className="size-4 text-brass" strokeWidth={1.5} aria-hidden="true" />
            <span className="font-display text-lg leading-none tracking-[0.2em] uppercase">
              Columbus
            </span>
          </a>

          <ul className="hidden items-center gap-7 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-[0.78rem] tracking-[0.16em] text-muted-foreground uppercase transition-colors hover:text-brass"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="hidden shrink-0 rounded-full bg-primary px-4 py-2 text-[0.7rem] font-semibold tracking-[0.16em] text-primary-foreground uppercase transition-opacity hover:opacity-85 md:inline-block"
          >
            Visit us
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="grid size-9 place-items-center rounded-full border border-border text-foreground transition-colors hover:text-brass md:hidden"
          >
            {open ? (
              <X className="size-4" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu className="size-4" strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>

        {open && (
          <ul className="flex flex-col gap-1 border-t border-border/70 px-4 pt-3 pb-4 md:hidden">
            {[...links, { label: "Visit us", href: "#contact" }].map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-full px-3 py-2 text-[0.8rem] tracking-[0.16em] text-muted-foreground uppercase transition-colors hover:bg-secondary hover:text-brass"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  );
}
