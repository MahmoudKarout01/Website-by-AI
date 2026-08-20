import { Facebook, Instagram, Phone, MapPin, Clock } from "lucide-react";

const socials = [
  {
    icon: Facebook,
    label: "Facebook",
    handle: "columbus.syr",
    href: "https://www.facebook.com/columbus.syr",
  },
  {
    icon: Instagram,
    label: "Instagram",
    handle: "columbus.syr",
    href: "https://www.instagram.com/columbus.syr",
  },
];

export function Contact() {
  return (
    <section id="contact" className="border-t border-border/60 py-24 sm:py-32">
      <div className="mx-auto grid w-full max-w-[1600px] gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1fr] lg:gap-20 lg:px-16 2xl:px-24">
        <div>
          <p className="eyebrow">Contact us</p>
          <h2 className="mt-5 text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05] text-cream">
            Come by for a cup
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
            Message us for wholesale pricing, roast profiles, or just to ask what's fresh
            out of the drum this week.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-full border border-border bg-card px-5 py-3 transition-colors hover:border-brass/60"
              >
                <s.icon
                  className="size-4 text-brass"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span className="text-sm text-cream">{s.label}</span>
                <span className="text-xs text-muted-foreground">@{s.handle}</span>
              </a>
            ))}
          </div>

          <a
            href="tel:+963989994010"
            className="mt-6 inline-flex items-center gap-3 text-cream transition-colors hover:text-brass"
          >
            <Phone className="size-4 text-brass" strokeWidth={1.5} aria-hidden="true" />
            <span className="font-display text-2xl tracking-wide">+963 989 994 010</span>
          </a>
        </div>

        <div className="space-y-4">
          <article className="rounded-sm border border-border/70 bg-card p-6 sm:p-8">
            <p className="eyebrow">Main location</p>
            <p className="mt-4 flex items-start gap-3 text-lg leading-snug text-cream">
              <MapPin className="mt-1 size-4 shrink-0 text-brass" strokeWidth={1.5} aria-hidden="true" />
              Hamouria — Rif Dimashq, Syria
            </p>
          </article>

          <article className="rounded-sm border border-border/70 bg-card p-6 sm:p-8">
            <p className="eyebrow">Temporary location</p>
            <p className="mt-4 flex items-start gap-3 text-lg leading-snug text-cream">
              <MapPin className="mt-1 size-4 shrink-0 text-brass" strokeWidth={1.5} aria-hidden="true" />
              Dar'a Highway — Rif Dimashq, Syria
            </p>
          </article>

          <article className="rounded-sm border border-border/70 bg-card p-6 sm:p-8">
            <p className="eyebrow">Open daily</p>
            <p className="mt-4 flex items-start gap-3 text-lg leading-snug text-cream">
              <Clock className="mt-1 size-4 shrink-0 text-brass" strokeWidth={1.5} aria-hidden="true" />
              08:00 — 22:00
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
