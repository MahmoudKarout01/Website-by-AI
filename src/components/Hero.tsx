import { MapPin, ArrowDown } from "lucide-react";
import heroImage from "@/assets/hero-espresso.jpg";

export function Hero() {
  return (
    <section id="top" className="relative isolate min-h-[100svh] overflow-hidden">
      <img
        src={heroImage}
        alt="Espresso being pulled at the Columbus bar in Damascus"
        width={1600}
        height={1200}
        className="absolute inset-0 -z-20 size-full object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-espresso/85 via-espresso/70 to-background" />

      <div className="mx-auto flex min-h-[100svh] w-full max-w-[1600px] flex-col justify-center px-5 pt-32 pb-20 sm:px-8 lg:px-16 2xl:px-24">
        <div className="max-w-3xl animate-rise">
          <p className="eyebrow flex items-center gap-2">
            <MapPin className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
            Damascus, Syria
          </p>
          <h1 className="mt-6 text-[clamp(2.75rem,9vw,7.5rem)] leading-[0.95] text-cream">
            Roasted slowly,
            <br />
            <span className="italic text-brass">served warmly.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Columbus is a roasting workshop keeping a Milanese ritual alive — small
            batches, patient profiles, and a cup that tastes the same every morning.
          </p>
          <div className="mt-10">
            <a
              href="#products"
              className="group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-3.5 text-[0.75rem] font-semibold tracking-[0.2em] text-primary-foreground uppercase transition-opacity hover:opacity-85"
            >
              Explore our roasts
              <ArrowDown
                className="size-4 transition-transform group-hover:translate-y-0.5"
                strokeWidth={2}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
