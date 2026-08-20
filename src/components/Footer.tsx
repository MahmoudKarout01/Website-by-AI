import { Coffee, Facebook, Instagram, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-espresso">
      <div className="mx-auto w-full max-w-[1600px] px-5 py-16 sm:px-8 lg:px-16 2xl:px-24">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2 text-cream">
              <Coffee className="size-4 text-brass" strokeWidth={1.5} aria-hidden="true" />
              <span className="font-display text-xl tracking-[0.2em] uppercase">Columbus</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Roasting workshop — Damascus, Syria. Milan 1990, Bucharest 1992.
            </p>
          </div>

          <div>
            <p className="eyebrow">Locations</p>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-3.5 shrink-0 text-brass" strokeWidth={1.5} aria-hidden="true" />
                Main: Hamouria — Rif Dimashq, Syria
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-3.5 shrink-0 text-brass" strokeWidth={1.5} aria-hidden="true" />
                Temporary: Dar'a Highway — Rif Dimashq, Syria
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow">Reach us</p>
            <a
              href="tel:+963989994010"
              className="mt-4 flex items-center gap-2.5 text-sm text-muted-foreground transition-colors hover:text-brass"
            >
              <Phone className="size-3.5 text-brass" strokeWidth={1.5} aria-hidden="true" />
              +963 989 994 010
            </a>
            <div className="mt-5 flex gap-3">
              <a
                href="https://www.facebook.com/columbus.syr"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Columbus on Facebook"
                className="grid size-10 place-items-center rounded-full border border-border text-cream transition-colors hover:border-brass/60 hover:text-brass"
              >
                <Facebook className="size-4" strokeWidth={1.5} aria-hidden="true" />
              </a>
              <a
                href="https://www.instagram.com/columbus.syr"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Columbus on Instagram"
                className="grid size-10 place-items-center rounded-full border border-border text-cream transition-colors hover:border-brass/60 hover:text-brass"
              >
                <Instagram className="size-4" strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-border/60 pt-6">
          <p className="text-xs tracking-[0.14em] text-muted-foreground uppercase">
            &copy; {new Date().getFullYear()} Columbus Coffee Workshop. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
