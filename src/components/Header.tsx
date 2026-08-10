import { BasketIcon, LogoMark } from "./Icons";

const links = [
  { href: "#shop", label: "The shelf" },
  { href: "#craft", label: "Our craft" },
  { href: "#visit", label: "Visit" },
];

export default function Header({
  cartCount,
  onCartOpen,
}: {
  cartCount: number;
  onCartOpen: () => void;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-espresso/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 md:h-[76px] md:px-8">
        <a href="#top" className="group flex items-center gap-3">
          <LogoMark className="h-9 w-9 text-copper transition-transform duration-500 group-hover:rotate-[24deg]" />
          <span className="leading-none">
            <span className="block font-display text-[22px] font-semibold tracking-tight text-crema">
              Ember <span className="text-copper">&amp;</span> Oak
            </span>
            <span className="mt-1 block font-mono text-[9.5px] uppercase tracking-[0.28em] text-chaff">
              Roasters · Portland
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative font-mono text-[11px] uppercase tracking-[0.22em] text-latte transition-colors hover:text-gold"
            >
              {l.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 rounded-full border border-line px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-latte lg:flex">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-gold" />
            Roast day · Tue
          </span>
          <button
            onClick={onCartOpen}
            aria-label={`Open cart, ${cartCount} item${cartCount === 1 ? "" : "s"}`}
            className="group relative flex h-11 w-11 items-center justify-center rounded-full border border-line bg-panel text-crema transition-all duration-300 hover:-translate-y-0.5 hover:border-copper hover:text-gold"
          >
            <BasketIcon className="h-5 w-5" />
            {cartCount > 0 && (
              <span
                key={cartCount}
                className="badge-pop absolute -right-1 -top-1 flex h-[19px] min-w-[19px] items-center justify-center rounded-full bg-gold px-1 font-mono text-[10px] font-semibold text-espresso"
              >
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
