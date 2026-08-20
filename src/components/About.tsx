import { Flame, Award, Handshake } from "lucide-react";
import aboutImage from "@/assets/about-roastery.jpg";

const pillars = [
  {
    icon: Flame,
    title: "Coffeehouse warmth",
    text: "Profiles built for hospitality — full-bodied, sweet, forgiving in every brew method.",
  },
  {
    icon: Award,
    title: "Consistent quality",
    text: "Every batch cupped and logged, so the cup you serve today matches the last one.",
  },
  {
    icon: Handshake,
    title: "Business confidence",
    text: "Steady supply and stable blends for cafés, restaurants, and homes alike.",
  },
];

export function About() {
  return (
    <section id="about" className="relative border-t border-border/60 py-24 sm:py-32">
      <div className="mx-auto grid w-full max-w-[1600px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-16 2xl:px-24">
        <div className="relative order-2 lg:order-1">
          <div className="overflow-hidden rounded-sm">
            <img
              src={aboutImage}
              alt="Roasted beans tumbling from a brass roaster drum"
              width={1200}
              height={1408}
              loading="lazy"
              className="aspect-4/5 w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 left-6 rounded-sm border border-border bg-card px-6 py-4 shadow-card sm:left-10">
            <p className="font-display text-4xl leading-none text-brass">1990</p>
            <p className="mt-1 text-[0.65rem] tracking-[0.24em] text-muted-foreground uppercase">
              Since Milan
            </p>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <p className="eyebrow">About us</p>
          <h2 className="mt-5 text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05] text-cream">
            A ritual carried across cities
          </h2>
          <p className="mt-7 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Since 1990 in Milan, we've been roasting with care, then carried that ritual
            to Bucharest in 1992. Our King, San Cristobal, Kenana, and Columbus labels
            were created to deliver coffeehouse warmth, consistent quality, and business
            confidence in every cup.
          </p>

          <ul className="mt-10 space-y-6">
            {pillars.map((p) => (
              <li key={p.title} className="flex gap-4">
                <span className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-full border border-border bg-secondary">
                  <p.icon className="size-4 text-brass" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg text-cream">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
