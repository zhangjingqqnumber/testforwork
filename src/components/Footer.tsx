import { useState } from "react";
import { ArrowIcon, BeanIcon, CheckIcon, LogoMark, PinIcon } from "./Icons";

export default function Footer({ onOpenCart }: { onOpenCart: () => void }) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState("");

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("That email doesn't look quite brewed.");
      return;
    }
    setError("");
    setSubscribed(true);
  };

  return (
    <footer id="visit" className="relative scroll-mt-24 border-t border-line bg-roast/60">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <a href="#top" className="flex items-center gap-3">
            <LogoMark className="h-10 w-10 text-copper" />
            <span className="font-display text-3xl font-semibold tracking-tight text-crema">
              Ember <span className="text-copper">&amp;</span> Oak
            </span>
          </a>
          <p className="mt-5 max-w-sm text-[14.5px] leading-relaxed text-latte">
            A small-batch roastery in a former firehouse. Six coffees, one drum, and a cupping
            table that has the final word on everything we ship.
          </p>
          <address className="mt-6 space-y-2.5 font-mono text-[11px] uppercase not-italic tracking-[0.14em] text-chaff">
            <p className="flex items-center gap-2.5">
              <PinIcon className="h-4 w-4 text-copper" /> 214 NW Ember Street, Portland, OR
            </p>
            <p className="flex items-center gap-2.5">
              <BeanIcon className="h-4 w-4 text-copper" /> Brew bar · Tue–Sun, 7:00–16:00
            </p>
          </address>
        </div>

        <div className="lg:col-span-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-chaff">Around the roastery</p>
          <ul className="mt-5 space-y-3">
            {[
              ["The shelf", "#shop"],
              ["Our craft", "#craft"],
              ["Back to top", "#top"],
            ].map(([label, href]) => (
              <li key={href}>
                <a
                  href={href}
                  className="group inline-flex items-center gap-2 font-display text-lg text-crema transition-colors hover:text-gold"
                >
                  <ArrowIcon className="h-3.5 w-3.5 -translate-x-1 text-copper opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                  {label}
                </a>
              </li>
            ))}
            <li>
              <button
                onClick={onOpenCart}
                className="group inline-flex items-center gap-2 font-display text-lg text-crema transition-colors hover:text-gold"
              >
                <ArrowIcon className="h-3.5 w-3.5 -translate-x-1 text-copper opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                Your cart
              </button>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-chaff">The Sunday Steep</p>
          <h3 className="mt-4 font-display text-2xl font-semibold text-crema">
            One email a week. <span className="italic text-gold">Brew guides, not spam.</span>
          </h3>
          {subscribed ? (
            <p className="scale-in mt-5 flex items-center gap-2.5 rounded-[12px] border border-sage/50 bg-sage/10 px-5 py-4 text-[14px] font-semibold text-sage">
              <CheckIcon className="h-5 w-5" /> You're on the list — first steep this Sunday.
            </p>
          ) : (
            <form onSubmit={subscribe} className="mt-5">
              <div className="flex gap-2.5">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  placeholder="you@morningritual.com"
                  aria-label="Email address for newsletter"
                  className={`min-w-0 flex-1 rounded-full border bg-panel px-5 py-3.5 text-[14px] text-crema placeholder:text-chaff/70 transition-colors focus:outline-none ${
                    error ? "border-clay" : "border-line focus:border-copper"
                  }`}
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-full bg-copper px-6 py-3.5 text-[14px] font-bold text-espresso transition-all duration-300 hover:bg-gold hover:shadow-[0_10px_26px_-10px_rgba(233,184,105,0.5)]"
                >
                  Pour me in
                </button>
              </div>
              {error && <p className="mt-2 pl-2 text-[12px] font-semibold text-clay">{error}</p>}
            </form>
          )}
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-5 md:flex-row md:px-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-chaff">
            © 2026 Ember &amp; Oak Roasters — brewed with patience in Portland
          </p>
          <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-chaff">
            <BeanIcon className="h-3.5 w-3.5 text-copper/70" />
            No beans were rushed in the making of this site
          </p>
        </div>
      </div>
    </footer>
  );
}
