import { useMemo, useRef, useState } from "react";
import {
  CATEGORY_LABELS,
  money,
  products,
  type Category,
  type Product,
} from "../data/products";
import { Reveal } from "../hooks";
import { BeanFilled, BeanIcon, CheckIcon, CloseIcon, PlusIcon, SearchIcon } from "./Icons";

export function RoastDots({ level, className = "" }: { level: number; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-[3px] ${className}`}
      title={`Roast level ${level} of 5`}
      aria-label={`Roast level ${level} of 5`}
    >
      {[1, 2, 3, 4, 5].map((i) => (
        <BeanFilled key={i} className={`h-3.5 w-3.5 ${i <= level ? "text-copper" : "text-husk/60"}`} />
      ))}
    </span>
  );
}

type Filter = Category | "all";

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "single-origin", label: "Single origin" },
  { id: "blend", label: "Blends" },
  { id: "espresso", label: "Espresso" },
  { id: "decaf", label: "Decaf" },
];

export default function Shop({
  query,
  setQuery,
  category,
  setCategory,
  onOpen,
  onQuickAdd,
}: {
  query: string;
  setQuery: (q: string) => void;
  category: Filter;
  setCategory: (c: Filter) => void;
  onOpen: (p: Product) => void;
  onQuickAdd: (p: Product) => void;
}) {
  const [justAdded, setJustAdded] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const inCat = category === "all" || p.category === category;
      if (!inCat) return false;
      if (!q) return true;
      const hay = [p.name, p.subtitle, p.process, p.roastLabel, ...p.notes]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [query, category]);

  const countFor = (f: Filter) =>
    f === "all" ? products.length : products.filter((p) => p.category === f).length;

  const handleQuickAdd = (p: Product) => {
    onQuickAdd(p);
    setJustAdded(p.id);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setJustAdded(null), 1400);
  };

  return (
    <section id="shop" className="relative scroll-mt-24">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        {/* toolbar */}
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.3em] text-copper">
                Fresh off the drum
              </p>
              <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-crema md:text-6xl">
                The shelf
              </h2>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-chaff">
                {String(filtered.length).padStart(2, "0")} of {String(products.length).padStart(2, "0")} coffees
              </p>
            </div>

            <div className="relative w-full lg:w-80">
              <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-chaff" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search origin, notes, roast…"
                aria-label="Search coffees"
                className="w-full rounded-full border border-line bg-panel py-3.5 pl-11 pr-10 text-[14.5px] text-crema placeholder:text-chaff/80 transition-colors focus:border-copper focus:outline-none"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-chaff transition-colors hover:bg-husk/40 hover:text-crema"
                >
                  <CloseIcon className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* category chips */}
          <div className="mt-7 flex flex-wrap gap-2">
            {FILTERS.map((f) => {
              const active = category === f.id;
              return (
                <button
                  key={f.id}
                  onClick={() => setCategory(f.id)}
                  aria-pressed={active}
                  className={`rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-all duration-300 ${
                    active
                      ? "border-gold bg-gold font-semibold text-espresso shadow-[0_8px_24px_-8px_rgba(233,184,105,0.5)]"
                      : "border-line bg-transparent text-latte hover:-translate-y-0.5 hover:border-copper hover:text-gold"
                  }`}
                >
                  {f.label} <span className={active ? "opacity-60" : "text-chaff"}>{countFor(f.id)}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* grid */}
        {filtered.length > 0 ? (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 md:mt-12 xl:grid-cols-3">
            {filtered.map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) * 90}>
                <article className="group relative overflow-hidden rounded-[12px] border border-line bg-panel/70 transition-all duration-500 hover:-translate-y-1.5 hover:border-copper/60 hover:shadow-[0_30px_60px_-24px_rgba(0,0,0,0.85)]">
                  <button
                    onClick={() => onOpen(p)}
                    aria-label={`View details for ${p.name}`}
                    className="relative block h-60 w-full cursor-pointer overflow-hidden bg-roast"
                  >
                    <img
                      src={p.image}
                      alt={`${p.name} coffee bag`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.07]"
                    />
                    <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-espresso/60 via-transparent to-espresso/20" />
                    <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-crema/15 bg-espresso/70 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-crema backdrop-blur-sm">
                      <span className="h-1.5 w-1.5 rounded-full" style={{ background: p.accent }} />
                      {CATEGORY_LABELS[p.category]}
                    </span>
                    {p.badge && (
                      <span className="absolute right-3.5 top-3.5 rounded-full bg-gold px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-espresso">
                        {p.badge}
                      </span>
                    )}
                    <span className="absolute bottom-3 left-3.5 font-mono text-[9.5px] uppercase tracking-[0.2em] text-crema/75">
                      Score {p.score.toFixed(1)} · {p.roastLabel}
                    </span>
                  </button>

                  <div className="p-5 md:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <button
                        onClick={() => onOpen(p)}
                        className="text-left font-display text-[23px] font-semibold leading-tight text-crema transition-colors group-hover:text-gold"
                      >
                        {p.name}
                      </button>
                      <RoastDots level={p.roast} className="mt-1.5 shrink-0" />
                    </div>
                    <p className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.18em] text-chaff">
                      {p.subtitle}
                    </p>
                    <ul className="mt-3.5 flex flex-wrap gap-1.5">
                      {p.notes.map((n) => (
                        <li
                          key={n}
                          className="rounded-full border border-line px-2.5 py-0.5 text-[11.5px] text-latte transition-colors group-hover:border-husk"
                        >
                          {n}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 flex items-center justify-between border-t border-line/70 pt-4">
                      <p className="font-display text-[22px] font-semibold text-crema">
                        {money(p.prices["250g"])}
                        <span className="ml-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-chaff">
                          / 250 g
                        </span>
                      </p>
                      <button
                        onClick={() => handleQuickAdd(p)}
                        className={`inline-flex h-10 items-center gap-1.5 rounded-full border px-4 text-[13px] font-bold transition-all duration-300 ${
                          justAdded === p.id
                            ? "border-sage bg-sage/20 text-sage"
                            : "border-copper/50 bg-copper/10 text-gold hover:bg-copper hover:text-espresso"
                        }`}
                      >
                        {justAdded === p.id ? (
                          <>
                            <CheckIcon className="h-4 w-4" /> Added
                          </>
                        ) : (
                          <>
                            <PlusIcon className="h-4 w-4" /> Add
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-[12px] border border-dashed border-line py-20 text-center">
            <BeanIcon className="mx-auto h-11 w-11 text-husk" />
            <h3 className="mt-5 font-display text-2xl font-semibold text-crema">
              Nothing brewing here
            </h3>
            <p className="mx-auto mt-2 max-w-sm text-[14.5px] text-latte">
              No coffees match <span className="text-gold">“{query}”</span>
              {category !== "all" ? ` in ${CATEGORY_LABELS[category as Category]}` : ""}. Try
              “peach”, “washed” or “espresso”.
            </p>
            <button
              onClick={() => {
                setQuery("");
                setCategory("all");
              }}
              className="mt-6 rounded-full border border-copper/50 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-gold transition-colors hover:bg-copper hover:text-espresso"
            >
              Reset the shelf
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
