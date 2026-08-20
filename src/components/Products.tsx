import king from "@/assets/product-king.jpg";
import cristobal from "@/assets/product-cristobal.jpg";
import kenana from "@/assets/product-kenana.jpg";
import columbus from "@/assets/product-columbus.jpg";

const products = [
  {
    name: "King",
    image: king,
    price: "120,000 SYP",
    weight: "1 kg",
    description:
      "Our darkest signature blend. Cocoa, toasted walnut, and a long syrupy finish built for espresso bars.",
  },
  {
    name: "San Cristobal",
    image: cristobal,
    price: "95,000 SYP",
    weight: "1 kg",
    description:
      "A balanced Latin-American roast with brown sugar sweetness and soft citrus — steady in any brewer.",
  },
  {
    name: "Kenana",
    image: kenana,
    price: "70,000 SYP",
    weight: "500 g",
    description:
      "Finely ground for traditional Arabic coffee, with cardamom-friendly body and a velvety crown.",
  },
  {
    name: "Columbus",
    image: columbus,
    price: "135,000 SYP",
    weight: "500 g",
    description:
      "A brighter house label: floral, tea-like, and delicate — roasted light for filter and pour-over.",
  },
];

export function Products() {
  return (
    <section id="products" className="grain border-t border-border/60 py-24 sm:py-32">
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-16 2xl:px-24">
        <div className="max-w-2xl">
          <p className="eyebrow">Our labels</p>
          <h2 className="mt-5 text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05] text-cream">
            Four roasts, one standard
          </h2>
        </div>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {products.map((p) => (
            <li
              key={p.name}
              className="group flex flex-col overflow-hidden rounded-sm border border-border/70 bg-card transition-colors duration-300 hover:border-brass/50"
            >
              <div className="overflow-hidden bg-espresso">
                <img
                  src={p.image}
                  alt={`Columbus ${p.name} coffee`}
                  width={912}
                  height={912}
                  loading="lazy"
                  className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-2xl text-cream">{p.name}</h3>
                  <span className="text-[0.65rem] tracking-[0.2em] text-muted-foreground uppercase">
                    {p.weight}
                  </span>
                </div>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {p.description}
                </p>
                <p className="mt-6 font-display text-2xl text-brass">{p.price}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
