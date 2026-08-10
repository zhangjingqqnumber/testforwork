import { Reveal } from "../hooks";
import { ArrowIcon, FlameIcon, LeafIcon, TruckIcon } from "./Icons";

const rows = [
  {
    n: "01",
    icon: LeafIcon,
    title: "Relationship lots, bought in full",
    copy: "We buy from fourteen farms we can name, at prices two to three times the C-market — negotiated over years, not auctions. Every lot lands with a story: a ridge, a family, a fermentation log.",
    meta: "14 farms · 3 continents",
  },
  {
    n: "02",
    icon: FlameIcon,
    title: "Profiled, never templated",
    copy: "Each coffee is sample-roasted at least four ways and cupped blind by the whole team before a production profile earns the drum. We chase the note on the bag — not a house roast curve.",
    meta: "Probat P12 · cupped blind, every batch",
  },
  {
    n: "03",
    icon: TruckIcon,
    title: "Rested 48 hours, shipped in 24",
    copy: "Beans rest two days to settle their CO₂, then go into valve-sealed bags the same morning they're weighed. Order by Monday midnight and your coffee is roasted Tuesday, at your door by Friday.",
    meta: "96 h · roaster to doorstep",
  },
];

export default function Craft() {
  return (
    <section id="craft" className="relative scroll-mt-24 border-t border-line bg-roast/40">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.3em] text-copper">The method</p>
              <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-crema md:text-6xl">
                From cherry <span className="italic text-gold">to cup</span>
              </h2>
            </div>
            <p className="max-w-xs text-[14.5px] leading-relaxed text-latte">
              Three rules we haven't broken since 2017. They're why the bag tells you the farm,
              the score and the roast date — in that order.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 md:mt-16">
          {rows.map((r, i) => (
            <Reveal key={r.n} delay={i * 100}>
              <div className="group grid items-start gap-5 border-t border-line py-8 transition-colors first:border-t-0 md:grid-cols-12 md:gap-8 md:py-10">
                <div className="flex items-center gap-5 md:col-span-4 md:block">
                  <span className="font-display text-5xl font-light text-husk transition-colors duration-500 group-hover:text-copper md:text-7xl">
                    {r.n}
                  </span>
                  <span className="flex h-12 w-12 shrink-0 rotate-3 items-center justify-center rounded-[10px] border border-line bg-panel text-copper transition-all duration-500 group-hover:rotate-0 group-hover:border-copper/60 md:mt-5 md:h-14 md:w-14">
                    <r.icon className="h-6 w-6" />
                  </span>
                </div>
                <div className="md:col-span-5">
                  <h3 className="font-display text-2xl font-semibold text-crema transition-colors duration-300 group-hover:text-gold md:text-3xl">
                    {r.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-[14.5px] leading-relaxed text-latte">{r.copy}</p>
                </div>
                <div className="md:col-span-3 md:pt-1 md:text-right">
                  <span className="inline-block rounded-full border border-line px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-chaff transition-colors duration-300 group-hover:border-copper/50 group-hover:text-gold">
                    {r.meta}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-[14px] border border-line bg-panel/70 p-7 md:flex-row md:items-center md:p-9">
            <div>
              <p className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.24em] text-gold">
                <FlameIcon className="h-4 w-4 text-copper" />
                Next roast day — Tuesday
              </p>
              <p className="mt-2.5 font-display text-2xl font-semibold text-crema md:text-3xl">
                Orders close Monday at midnight.
                <span className="italic text-latte"> The drum waits for no one.</span>
              </p>
            </div>
            <a
              href="#shop"
              className="group inline-flex shrink-0 items-center gap-2.5 rounded-full border border-copper/50 px-7 py-4 text-[14.5px] font-bold text-gold transition-all duration-300 hover:bg-copper hover:text-espresso"
            >
              Claim your bag
              <ArrowIcon className="h-4.5 w-4.5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
