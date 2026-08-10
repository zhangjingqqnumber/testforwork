import { HERO_IMAGE, products } from "../data/products";
import { ArrowIcon, BeanIcon, StampBadge } from "./Icons";

const tickerItems = products.flatMap((p) => [
  `${p.name} · ${p.notes.join(" · ")}`,
  `${p.roastLabel} · ${p.process}`,
]);

function TickerHalf({ hidden }: { hidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {tickerItems.map((item, i) => (
        <span key={i} className="flex items-center">
          <span className="whitespace-nowrap px-6 font-mono text-[11px] uppercase tracking-[0.2em] text-latte">
            {item}
          </span>
          <BeanIcon className="h-3.5 w-3.5 shrink-0 text-copper/70" />
        </span>
      ))}
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* ambient coffee-ring stains */}
      <div aria-hidden className="pointer-events-none absolute -right-40 top-10 h-[540px] w-[540px] rounded-full border-[14px] border-gold/[0.05]" />
      <div aria-hidden className="pointer-events-none absolute -left-52 bottom-0 h-[420px] w-[420px] rounded-full border-[10px] border-copper/[0.06]" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-16 pt-12 md:px-8 md:pt-20 lg:grid-cols-12 lg:gap-8 lg:pb-20">
        {/* ---- left: statement ---- */}
        <div className="lg:col-span-7">
          <div className="flex items-center gap-4">
            <span className="pulse-dot h-2 w-2 shrink-0 rounded-full bg-gold" />
            <p className="font-mono text-[10.5px] uppercase tracking-[0.3em] text-gold">
              Roasting now — Ethiopia Chelbesa
            </p>
            <span aria-hidden className="hidden h-px flex-1 bg-line sm:block" />
          </div>

          <h1 className="mt-7 font-display text-[15.5vw] font-semibold leading-[0.97] tracking-[-0.015em] text-crema sm:text-6xl md:text-7xl xl:text-[88px]">
            <span className="mask-line">
              <span style={{ animationDelay: "0.1s" }}>Coffee that</span>
            </span>
            <span className="mask-line">
              <span style={{ animationDelay: "0.26s" }}>tastes like</span>
            </span>
            <span className="mask-line">
              <span className="italic text-gold" style={{ animationDelay: "0.42s" }}>
                somewhere.
              </span>
            </span>
          </h1>

          <p className="mt-7 max-w-md text-[17px] leading-relaxed text-latte">
            Six coffees on the shelf at any time — never more. Each one traced to a farm,
            roasted the Tuesday it ships, and scored at the cupping table before it earns a
            bag with its name on it.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#shop"
              className="group inline-flex items-center gap-2.5 rounded-full bg-copper px-7 py-4 text-[15px] font-bold text-espresso transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold hover:shadow-[0_14px_36px_-10px_rgba(233,184,105,0.45)]"
            >
              Browse the shelf
              <ArrowIcon className="h-4.5 w-4.5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#craft"
              className="inline-flex items-center gap-2.5 rounded-full border border-line px-7 py-4 font-mono text-[12px] uppercase tracking-[0.18em] text-latte transition-all duration-300 hover:border-copper hover:text-gold"
            >
              How we roast
            </a>
          </div>

          <dl className="mt-12 grid grid-cols-3 divide-x divide-line border-y border-line">
            {[
              ["06", "Coffees on the shelf"],
              ["96h", "Roaster to doorstep"],
              ["14", "Partner farms"],
            ].map(([num, label]) => (
              <div key={label} className="px-4 py-5 first:pl-0 md:px-6">
                <dt className="sr-only">{label}</dt>
                <dd className="font-display text-3xl font-semibold text-crema md:text-4xl">
                  {num}
                </dd>
                <dd className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-chaff">
                  {label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* ---- right: arch image + stamp + ticket ---- */}
        <div className="relative mx-auto w-full max-w-[430px] lg:col-span-5">
          <BeanIcon
            aria-hidden
            className="floaty absolute -left-10 top-16 h-9 w-9 text-husk"
            style={{ animationDelay: "0.8s" }}
          />
          <BeanIcon
            aria-hidden
            className="floaty absolute -right-6 bottom-24 h-7 w-7 text-husk/80"
            style={{ animationDelay: "2.1s" }}
          />

          <div className="group relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[30px] border border-line shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]">
            <img
              src={HERO_IMAGE}
              alt="Barista pouring water from a gooseneck kettle into a ceramic pour-over dripper"
              className="h-full w-full object-cover transition-transform duration-[3000ms] ease-out group-hover:scale-[1.06]"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-espresso/10" />
            <p className="absolute bottom-4 left-0 right-0 text-center font-mono text-[10px] uppercase tracking-[0.22em] text-crema/80">
              Brew bar — batch nº 214, Tuesday 07:12
            </p>
          </div>

          <StampBadge
            text="ROASTED TO ORDER • SMALL BATCH • SINCE 2017 •"
            className="absolute -left-7 -top-4 h-28 w-28 drop-shadow-[0_12px_24px_rgba(0,0,0,0.5)] md:-left-14 md:h-32 md:w-32"
          />

          <div className="absolute -bottom-8 -left-3 w-60 -rotate-[4deg] rounded-md bg-crema p-4 text-espresso shadow-[0_24px_50px_-16px_rgba(0,0,0,0.7)] transition-transform duration-500 hover:rotate-0 md:-left-16">
            <div className="flex items-center justify-between border-b border-dashed border-espresso/30 pb-2">
              <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-espresso/60">
                Cupping ticket
              </span>
              <span className="font-mono text-[9px] tracking-[0.18em] text-clay">Nº 214</span>
            </div>
            <p className="mt-2.5 font-display text-xl font-semibold italic leading-none">
              Chelbesa <span className="not-italic text-espresso/50">· washed</span>
            </p>
            <div className="mt-2.5 flex items-end justify-between">
              <p className="leading-none">
                <span className="font-display text-3xl font-bold">88.5</span>
                <span className="ml-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-espresso/55">
                  Q-score
                </span>
              </p>
              <p className="text-right font-mono text-[9px] uppercase leading-[1.7] tracking-[0.14em] text-espresso/60">
                Jasmine
                <br />
                Bergamot · Peach
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ---- origin ticker ---- */}
      <div className="marquee overflow-hidden border-y border-line bg-roast/70 py-3.5">
        <div className="marquee-track">
          <TickerHalf />
          <TickerHalf hidden />
        </div>
      </div>
    </section>
  );
}
