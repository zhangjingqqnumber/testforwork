import { useCallback, useEffect, useState } from "react";
import CartDrawer, { FLAT_SHIPPING, FREE_SHIPPING_AT } from "./components/CartDrawer";
import Checkout from "./components/Checkout";
import Craft from "./components/Craft";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import { CheckIcon } from "./components/Icons";
import ProductModal from "./components/ProductModal";
import Shop from "./components/Shop";
import {
  cartKey,
  products,
  type CartItem,
  type Category,
  type Grind,
  type Product,
  type Weight,
} from "./data/products";

const CART_STORAGE = "ember-oak-cart-v1";

interface Toast {
  id: number;
  msg: string;
}

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CartItem[];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((i) => products.some((p) => p.id === i.productId) && i.qty > 0);
  } catch {
    return [];
  }
}

export default function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "all">("all");
  const [active, setActive] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>(loadCart);
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE, JSON.stringify(cart));
    } catch {
      /* storage unavailable — cart lives in memory */
    }
  }, [cart]);

  const pushToast = useCallback((msg: string) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t.slice(-2), { id, msg }]);
    window.setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2800);
  }, []);

  const addToCart = useCallback(
    (product: Product, weight: Weight = "250g", grind: Grind = "Whole bean", qty = 1) => {
      const key = cartKey(product.id, weight, grind);
      const unitPrice = product.prices[weight];
      setCart((c) => {
        const existing = c.find((i) => i.key === key);
        if (existing) {
          return c.map((i) => (i.key === key ? { ...i, qty: Math.min(12, i.qty + qty) } : i));
        }
        return [...c, { key, productId: product.id, weight, grind, qty, unitPrice }];
      });
      pushToast(`${product.name} · ${weight === "250g" ? "250 g" : "1 kg"} added to cart`);
    },
    [pushToast]
  );

  const updateQty = useCallback((key: string, delta: number) => {
    setCart((c) =>
      c.map((i) => (i.key === key ? { ...i, qty: Math.min(12, Math.max(1, i.qty + delta)) } : i))
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setCart((c) => c.filter((i) => i.key !== key));
  }, []);

  const subtotal = cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);
  const shipping = cart.length === 0 || subtotal >= FREE_SHIPPING_AT ? 0 : FLAT_SHIPPING;
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const startCheckout = () => {
    if (cart.length === 0) return;
    setCartOpen(false);
    setCheckoutOpen(true);
  };

  const clearCart = useCallback(() => setCart([]), []);

  return (
    <div className="grain relative min-h-screen overflow-x-clip">
      <Header cartCount={cartCount} onCartOpen={() => setCartOpen(true)} />

      <main>
        <Hero />
        <Shop
          query={query}
          setQuery={setQuery}
          category={category}
          setCategory={setCategory}
          onOpen={setActive}
          onQuickAdd={(p) => addToCart(p)}
        />
        <Craft />
      </main>

      <Footer onOpenCart={() => setCartOpen(true)} />

      {active && (
        <ProductModal
          key={active.id}
          product={active}
          onClose={() => setActive(null)}
          onAdd={(p, w, g, q) => {
            addToCart(p, w, g, q);
            setActive(null);
          }}
        />
      )}

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={updateQty}
        onRemove={removeItem}
        onCheckout={startCheckout}
      />

      {checkoutOpen && (
        <Checkout
          items={cart}
          total={subtotal + shipping}
          shipping={shipping}
          onClose={() => setCheckoutOpen(false)}
          onComplete={clearCart}
        />
      )}

      {/* toasts */}
      <div className="pointer-events-none fixed bottom-5 right-5 z-[70] flex flex-col items-end gap-2.5">
        {toasts.map((t) => (
          <div
            key={t.id}
            role="status"
            className="toast-in pointer-events-auto flex items-center gap-3 rounded-[12px] border border-line bg-panel2 py-3 pl-3.5 pr-5 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.8)]"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sage/20 text-sage">
              <CheckIcon className="h-4 w-4" />
            </span>
            <p className="text-[13.5px] font-semibold text-crema">{t.msg}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
