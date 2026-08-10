import { useState } from "react";
import {
  CATEGORY_LABELS,
  GRINDS,
  WEIGHTS,
  money,
  type Grind,
  type Product,
  type Weight,
} from "../data/products";
import { useBodyLock, useEsc } from "../hooks";
import { BasketIcon, FlameIcon, MinusIcon, PlusIcon, CloseIcon } from "./Icons";
import { RoastDots } from "./Shop";

export default function ProductModal({
  product,
  onClose,
  onAdd,
}: {
  product: Product;
  onClose: () => void;
  onAdd: (p: Product, weight: Weight, grind: Grind, qty: number) => void;
}) {
  const [weight, setWeight] = useState<Weight>("250g");
  const [grind, setGrind] = useState<Grind>("Whole bean");
  const [qty, setQty] = useState(1);

  useBodyLock(true);
  useEsc(onClose, true);

  const unit = product.prices[weight];
  const total = unit * qty;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${product.name} details`}
    >
      <div className="fade-in absolute inset-0 bg-espresso/85 backdrop-blur-sm" onClick={onClose} />

      <div className="rise-in thin-scroll relative z-10 grid max-h-[92vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-t-[22px] border border-line bg-panel shadow-[0_50px_120px_-30px_rgba(0,0,0,0.9)] sm:rounded-[16px] md:grid-cols-2">
        <button
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-line bg-espresso/70 text-latte backdrop-blur transition-colors hover:border-copper hover:text-gold"
        >
          <CloseIcon className="h-4 w-4" />
        </button>

        {/* image side */}
        <div className="relative h-64 shrink-0 overflow-hidden sm:h-72 md:h-auto md:min-h-[560px]">
          <img src={product.image} alt={`${product.name} coffee bag`} className="absolute inset-0 h-full w-full object-cover" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-espresso/25" />
          <span className="absolute left-4 top-4 rounded-full border border-crema/15 bg-espresso/70 px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-crema backdrop-blur-sm">
            {CATEGORY_LABELS[product.category]}
          </span>
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-crema/80">
              Q-score {product.score.toFixed(1)}
            </p>
            <RoastDots level={product.roast} />
          </div>
        </div>

        {/* info side */}
        <div className="flex flex-col p-6 md:p-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-copper">
            {product.roastLabel} · {product.process}
          </p>
          <h3 className="mt-2.5 font-display text-3xl font-semibold leading-tight tracking-tight text-crema md:text-4xl">
            {product.name}
          </h3>
          <p className="mt-1.5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-chaff">
            {product.subtitle}
          </p>

          <p className="mt-4 text-[14.5px] leading-relaxed text-latte">{product.description}</p>

          <div className="mt-4">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-chaff">Tastes like</p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {product.notes.map((n) => (
                <li key={n} className="rounded-full border border-copper/35 bg-copper/10 px-3 py-1 text-[12px] font-semibold text-gold">
                  {n}
                </li>
              ))}
            </ul>
          </div>

          <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3.5 border-y border-line py-4.5">
            {(
              [
                ["Process", product.process],
                ["Altitude", product.altitude],
                ["Varietal", product.varietal],
                ["Producer", product.producer],
              ] as const
            ).map(([k, v]) => (
              <div key={k}>
                <dt className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-chaff">{k}</dt>
                <dd className="mt-0.5 text-[13px] leading-snug text-crema">{v}</dd>
              </div>
            ))}
          </dl>

          {/* size */}
          <div className="mt-5">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-chaff">Size</p>
            <div className="mt-2 flex rounded-full border border-line p-1">
              {WEIGHTS.map((w) => (
                <button
                  key={w}
                  onClick={() => setWeight(w)}
                  aria-pressed={weight === w}
                  className={`flex-1 rounded-full py-2 text-[13px] font-bold transition-all duration-300 ${
                    weight === w ? "bg-copper text-espresso shadow" : "text-latte hover:text-crema"
                  }`}
                >
                  {w === "250g" ? "250 g" : "1 kg"}
                  <span className={`ml-1.5 font-mono text-[10px] font-normal ${weight === w ? "opacity-70" : "text-chaff"}`}>
                    {money(product.prices[w])}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* grind */}
          <div className="mt-4">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-chaff">Grind</p>
            <div className="mt-2 flex rounded-full border border-line p-1">
              {GRINDS.map((g) => (
                <button
                  key={g}
                  onClick={() => setGrind(g)}
                  aria-pressed={grind === g}
                  className={`flex-1 rounded-full py-2 text-[12.5px] font-bold transition-all duration-300 ${
                    grind === g ? "bg-copper text-espresso shadow" : "text-latte hover:text-crema"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <div className="flex items-center rounded-full border border-line">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="flex h-12 w-10 items-center justify-center text-latte transition-colors hover:text-gold disabled:opacity-30"
                disabled={qty <= 1}
              >
                <MinusIcon className="h-4 w-4" />
              </button>
              <span className="w-7 text-center font-display text-lg font-semibold text-crema" aria-live="polite">
                {qty}
              </span>
              <button
                onClick={() => setQty((q) => Math.min(12, q + 1))}
                aria-label="Increase quantity"
                className="flex h-12 w-10 items-center justify-center text-latte transition-colors hover:text-gold"
              >
                <PlusIcon className="h-4 w-4" />
              </button>
            </div>
            <button
              onClick={() => onAdd(product, weight, grind, qty)}
              className="group flex h-12 flex-1 items-center justify-center gap-2.5 rounded-full bg-copper px-5 text-[14.5px] font-bold text-espresso transition-all duration-300 hover:bg-gold hover:shadow-[0_12px_30px_-10px_rgba(233,184,105,0.5)]"
            >
              <BasketIcon className="h-4.5 w-4.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
              Add to cart · {money(total)}
            </button>
          </div>

          <p className="mt-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-chaff">
            <FlameIcon className="h-3.5 w-3.5 text-copper" />
            Roasted Tuesday · ships within 24 h · {weight === "250g" ? "250 g" : "1 kg"} bag, one-way valve
          </p>
        </div>
      </div>
    </div>
  );
}
