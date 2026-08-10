import { money, products, type CartItem } from "../data/products";
import { useBodyLock, useEsc } from "../hooks";
import { ArrowIcon, BasketIcon, CloseIcon, MinusIcon, PlusIcon, TrashIcon, TruckIcon } from "./Icons";

export const FREE_SHIPPING_AT = 45;
export const FLAT_SHIPPING = 6;

export function resolveItem(item: CartItem) {
  const product = products.find((p) => p.id === item.productId)!;
  return { ...item, product };
}

export default function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onCheckout,
}: {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onCheckout: () => void;
}) {
  useBodyLock(open);
  useEsc(onClose, open);

  const subtotal = items.reduce((s, i) => s + i.unitPrice * i.qty, 0);
  const count = items.reduce((s, i) => s + i.qty, 0);
  const progress = Math.min(subtotal / FREE_SHIPPING_AT, 1);
  const free = subtotal >= FREE_SHIPPING_AT;

  return (
    <div className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-espresso/80 backdrop-blur-sm transition-opacity duration-400 ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />
      <aside
        role="dialog"
        aria-label="Shopping cart"
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-line bg-roast shadow-[-30px_0_80px_rgba(0,0,0,0.6)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="flex items-center justify-between border-b border-line px-6 py-5">
          <h2 className="font-display text-2xl font-semibold text-crema">
            Your cart
            <span className="ml-2.5 font-mono text-[11px] font-normal uppercase tracking-[0.18em] text-chaff">
              {String(count).padStart(2, "0")} item{count === 1 ? "" : "s"}
            </span>
          </h2>
          <button
            onClick={onClose}
            aria-label="Close cart"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-latte transition-colors hover:border-copper hover:text-gold"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </header>

        {items.length > 0 && (
          <div className="border-b border-line bg-panel/50 px-6 py-4">
            <p className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-latte">
              <TruckIcon className={`h-4 w-4 ${free ? "text-sage" : "text-gold"}`} />
              {free ? (
                <span className="text-sage">Free shipping unlocked — nicely done</span>
              ) : (
                <span>
                  <span className="text-gold">{money(FREE_SHIPPING_AT - subtotal)}</span> away from
                  free shipping
                </span>
              )}
            </p>
            <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-husk/60">
              <div
                className="h-full rounded-full bg-gradient-to-r from-copper to-gold transition-[width] duration-700 ease-out"
                style={{ width: `${progress * 100}%` }}
              />
            </div>
          </div>
        )}

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <BasketIcon className="h-12 w-12 text-husk" />
            <h3 className="mt-5 font-display text-2xl font-semibold text-crema">Nothing in the basket</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-latte">
              The shelf is full of coffee roasted this Tuesday. Go find the one with your name on it.
            </p>
            <a
              href="#shop"
              onClick={onClose}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-copper px-6 py-3 text-[14px] font-bold text-espresso transition-colors hover:bg-gold"
            >
              Browse the shelf <ArrowIcon className="h-4 w-4" />
            </a>
          </div>
        ) : (
          <>
            <ul className="thin-scroll flex-1 divide-y divide-line/70 overflow-y-auto">
              {items.map((item) => {
                const r = resolveItem(item);
                return (
                  <li key={item.key} className="flex gap-4 px-6 py-5 transition-colors hover:bg-panel/40">
                    <img
                      src={r.product.image}
                      alt={r.product.name}
                      className="h-16 w-16 shrink-0 rounded-[10px] border border-line object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <p className="truncate font-display text-[16.5px] font-semibold leading-tight text-crema">
                          {r.product.name}
                        </p>
                        <p className="shrink-0 font-display text-[15.5px] font-semibold text-gold">
                          {money(r.unitPrice * r.qty)}
                        </p>
                      </div>
                      <p className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-chaff">
                        {item.weight === "250g" ? "250 g" : "1 kg"} · {item.grind} grind
                      </p>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center rounded-full border border-line">
                          <button
                            onClick={() => onUpdateQty(item.key, -1)}
                            aria-label={`Decrease quantity of ${r.product.name}`}
                            className="flex h-8 w-7 items-center justify-center text-latte transition-colors hover:text-gold"
                          >
                            <MinusIcon className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-6 text-center font-mono text-[12.5px] font-semibold text-crema" aria-live="polite">
                            {r.qty}
                          </span>
                          <button
                            onClick={() => onUpdateQty(item.key, 1)}
                            aria-label={`Increase quantity of ${r.product.name}`}
                            className="flex h-8 w-7 items-center justify-center text-latte transition-colors hover:text-gold"
                          >
                            <PlusIcon className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <button
                          onClick={() => onRemove(item.key)}
                          aria-label={`Remove ${r.product.name} from cart`}
                          className="flex h-8 w-8 items-center justify-center rounded-full text-chaff transition-all duration-300 hover:bg-clay/15 hover:text-clay"
                        >
                          <TrashIcon className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <footer className="border-t border-line bg-panel/60 px-6 py-5">
              <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-latte">
                <span>Subtotal</span>
                <span className="text-crema">{money(subtotal)}</span>
              </div>
              <div className="mt-2 flex justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-latte">
                <span>Shipping</span>
                <span className={free ? "text-sage" : "text-crema"}>
                  {free ? "Free" : money(FLAT_SHIPPING)}
                </span>
              </div>
              <div className="mt-3 flex items-baseline justify-between border-t border-dashed border-line pt-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-chaff">Total</span>
                <span className="font-display text-[26px] font-bold text-crema">
                  {money(subtotal + (free ? 0 : FLAT_SHIPPING))}
                </span>
              </div>
              <button
                onClick={onCheckout}
                className="group mt-4 flex h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-gold text-[15px] font-bold text-espresso transition-all duration-300 hover:bg-crema hover:shadow-[0_14px_34px_-10px_rgba(233,184,105,0.5)]"
              >
                Checkout
                <ArrowIcon className="h-4.5 w-4.5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              <p className="mt-3 text-center font-mono text-[9.5px] uppercase tracking-[0.16em] text-chaff">
                Roasted Tuesday · dispatched Wednesday
              </p>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
