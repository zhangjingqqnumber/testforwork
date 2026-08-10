import { useEffect, useMemo, useState } from "react";
import { money, type CartItem } from "../data/products";
import { useBodyLock, useEsc } from "../hooks";
import { resolveItem } from "./CartDrawer";
import { ArrowIcon, CardIcon, CheckIcon, CloseIcon, SpinnerIcon, TruckIcon } from "./Icons";

type Step = "details" | "payment" | "processing" | "success";

const PROCESSING_MSGS = [
  "Confirming with the roastery…",
  "Weighing your beans…",
  "Printing the roast ticket…",
  "Sealing the bag, valve and all…",
];

const inputCls = (err?: string) =>
  `w-full rounded-[10px] border bg-espresso/60 px-4 py-3 text-[14px] text-crema placeholder:text-chaff/60 transition-colors focus:outline-none ${
    err ? "border-clay" : "border-line focus:border-copper"
  }`;

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-mono text-[9.5px] uppercase tracking-[0.2em] text-chaff">
        {label}
      </span>
      {children}
      {error && <span className="mt-1 block text-[11.5px] font-semibold text-clay">{error}</span>}
    </label>
  );
}

export default function Checkout({
  items,
  total,
  shipping,
  onClose,
  onComplete,
}: {
  items: CartItem[];
  total: number;
  shipping: number;
  onClose: () => void;
  onComplete: () => void;
}) {
  /* Snapshot the order at mount — the live cart is cleared when the payment
     "goes through", and the confirmation screen still needs the line items. */
  const [order] = useState(() => ({ items, total, shipping }));

  const [step, setStep] = useState<Step>("details");
  const [msgIdx, setMsgIdx] = useState(0);
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    zip: "",
    card: "",
    expiry: "",
    cvc: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useBodyLock(true);
  useEsc(onClose, step !== "processing");

  const orderNo = useMemo(() => `EO-${Math.floor(10000 + Math.random() * 89999)}`, []);
  const eta = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 4);
    return d.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" });
  }, []);

  const set = (k: string, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => {
      const n = { ...e };
      delete n[k];
      return n;
    });
  };

  const formatCard = (v: string) =>
    v.replace(/\D/g, "").slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ");

  const formatExpiry = (v: string) => {
    const d = v.replace(/\D/g, "").slice(0, 4);
    return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
  };

  const validateDetails = () => {
    const e: Record<string, string> = {};
    if (form.name.trim().length < 2) e.name = "Tell us who's receiving the beans";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "That email doesn't look right";
    if (form.address.trim().length < 5) e.address = "We need a street address to ship to";
    if (!form.city.trim()) e.city = "Required";
    if (form.zip.trim().length < 3) e.zip = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validatePayment = () => {
    const e: Record<string, string> = {};
    if (form.card.replace(/\s/g, "").length !== 16) e.card = "Card number should be 16 digits";
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(form.expiry)) e.expiry = "Use MM/YY";
    if (!/^\d{3,4}$/.test(form.cvc)) e.cvc = "3–4 digits";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  useEffect(() => {
    if (step !== "processing") return;
    const cycle = setInterval(() => setMsgIdx((i) => (i + 1) % PROCESSING_MSGS.length), 650);
    const done = setTimeout(() => {
      onComplete();
      setStep("success");
    }, 2400);
    return () => {
      clearInterval(cycle);
      clearTimeout(done);
    };
  }, [step, onComplete]);

  const steps: { id: Step; label: string }[] = [
    { id: "details", label: "Details" },
    { id: "payment", label: "Payment" },
    { id: "success", label: "Done" },
  ];
  const activeIdx = step === "details" ? 0 : step === "payment" ? 1 : 2;

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label="Checkout">
      <div className="fade-in absolute inset-0 bg-espresso/90 backdrop-blur-md" onClick={step === "processing" ? undefined : onClose} />

      <div className="rise-in thin-scroll relative z-10 max-h-[94vh] w-full max-w-2xl overflow-y-auto rounded-t-[22px] border border-line bg-panel shadow-[0_50px_120px_-30px_rgba(0,0,0,0.95)] sm:rounded-[16px]">
        {/* header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-panel/95 px-6 py-4 backdrop-blur md:px-8">
          <ol className="flex items-center gap-3">
            {steps.map((s, i) => (
              <li key={s.id} className="flex items-center gap-3">
                {i > 0 && <span aria-hidden className="h-px w-6 bg-line md:w-9" />}
                <span
                  className={`flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors ${
                    i <= activeIdx ? "text-gold" : "text-chaff"
                  }`}
                >
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full border text-[9px] ${
                      i < activeIdx
                        ? "border-sage bg-sage/20 text-sage"
                        : i === activeIdx
                          ? "border-gold bg-gold text-espresso"
                          : "border-line text-chaff"
                    }`}
                  >
                    {i < activeIdx ? <CheckIcon className="h-2.5 w-2.5" /> : `0${i + 1}`}
                  </span>
                  <span className="hidden sm:inline">{s.label}</span>
                </span>
              </li>
            ))}
          </ol>
          {step !== "processing" && step !== "success" && (
            <button
              onClick={onClose}
              aria-label="Close checkout"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-latte transition-colors hover:border-copper hover:text-gold"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* step: details */}
        {step === "details" && (
          <div className="p-6 md:p-8">
            <h3 className="font-display text-3xl font-semibold tracking-tight text-crema">
              Where are the beans headed?
            </h3>
            <p className="mt-1.5 text-[14px] text-latte">
              Simulated checkout — nothing is charged, but we still like good penmanship.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Field label="Full name" error={errors.name}>
                  <input className={inputCls(errors.name)} value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Ada Kettleworth" autoComplete="name" />
                </Field>
              </div>
              <div className="sm:col-span-2">
                <Field label="Email" error={errors.email}>
                  <input className={inputCls(errors.email)} value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="ada@brewmail.co" type="email" autoComplete="email" />
                </Field>
              </div>
              <div className="sm:col-span-2">
                <Field label="Street address" error={errors.address}>
                  <input className={inputCls(errors.address)} value={form.address} onChange={(e) => set("address", e.target.value)} placeholder="418 Roastery Lane, Apt 2" autoComplete="street-address" />
                </Field>
              </div>
              <Field label="City" error={errors.city}>
                <input className={inputCls(errors.city)} value={form.city} onChange={(e) => set("city", e.target.value)} placeholder="Portland" />
              </Field>
              <Field label="ZIP / Postcode" error={errors.zip}>
                <input className={inputCls(errors.zip)} value={form.zip} onChange={(e) => set("zip", e.target.value)} placeholder="97209" />
              </Field>
            </div>
            <button
              onClick={() => validateDetails() && setStep("payment")}
              className="group mt-7 flex h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-copper text-[15px] font-bold text-espresso transition-all duration-300 hover:bg-gold hover:shadow-[0_14px_34px_-10px_rgba(233,184,105,0.5)]"
            >
              Continue to payment
              <ArrowIcon className="h-4.5 w-4.5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        )}

        {/* step: payment */}
        {step === "payment" && (
          <div className="p-6 md:p-8">
            <h3 className="font-display text-3xl font-semibold tracking-tight text-crema">
              Settle the tab
            </h3>

            <div className="mt-5 rounded-[12px] border border-line bg-espresso/50 p-4">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-chaff">Order summary</p>
              <ul className="mt-3 space-y-2">
                {order.items.map((i) => {
                  const r = resolveItem(i);
                  return (
                    <li key={i.key} className="flex items-baseline justify-between gap-4 text-[13.5px]">
                      <span className="text-crema">
                        {r.product.name}
                        <span className="ml-1.5 font-mono text-[10px] text-chaff">
                          ×{i.qty} · {i.weight === "250g" ? "250 g" : "1 kg"}
                        </span>
                      </span>
                      <span className="font-mono text-[12.5px] text-latte">{money(i.unitPrice * i.qty)}</span>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-3 flex justify-between border-t border-dashed border-line pt-3 font-mono text-[11px] uppercase tracking-[0.14em]">
                <span className="text-latte">Shipping</span>
                <span className={order.shipping === 0 ? "text-sage" : "text-crema"}>
                  {order.shipping === 0 ? "Free" : money(order.shipping)}
                </span>
              </div>
              <div className="mt-1.5 flex items-baseline justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-chaff">Total</span>
                <span className="font-display text-2xl font-bold text-gold">{money(order.total)}</span>
              </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Field label="Card number" error={errors.card}>
                  <div className="relative">
                    <CardIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-chaff" />
                    <input
                      className={`${inputCls(errors.card)} pl-10 font-mono tracking-[0.08em]`}
                      value={form.card}
                      onChange={(e) => set("card", formatCard(e.target.value))}
                      placeholder="4242 4242 4242 4242"
                      inputMode="numeric"
                    />
                  </div>
                </Field>
              </div>
              <Field label="Expiry" error={errors.expiry}>
                <input className={`${inputCls(errors.expiry)} font-mono`} value={form.expiry} onChange={(e) => set("expiry", formatExpiry(e.target.value))} placeholder="08/27" inputMode="numeric" />
              </Field>
              <Field label="CVC" error={errors.cvc}>
                <input className={`${inputCls(errors.cvc)} font-mono`} value={form.cvc} onChange={(e) => set("cvc", e.target.value.replace(/\D/g, "").slice(0, 4))} placeholder="314" inputMode="numeric" />
              </Field>
            </div>

            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row">
              <button
                onClick={() => setStep("details")}
                className="rounded-full border border-line px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-latte transition-colors hover:border-copper hover:text-gold"
              >
                ← Back
              </button>
              <button
                onClick={() => validatePayment() && setStep("processing")}
                className="group flex h-[52px] flex-1 items-center justify-center gap-2.5 rounded-full bg-gold text-[15px] font-bold text-espresso transition-all duration-300 hover:bg-crema hover:shadow-[0_14px_34px_-10px_rgba(233,184,105,0.55)]"
              >
                Pay {money(order.total)}
                <ArrowIcon className="h-4.5 w-4.5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        )}

        {/* step: processing */}
        {step === "processing" && (
          <div className="flex flex-col items-center px-6 py-20 text-center">
            <SpinnerIcon className="h-11 w-11 text-gold" />
            <p className="mt-6 font-mono text-[12px] uppercase tracking-[0.24em] text-gold" aria-live="polite">
              {PROCESSING_MSGS[msgIdx]}
            </p>
            <p className="mt-2 max-w-xs text-[13.5px] text-latte">
              Hold on — good things take about three seconds to pretend-charge.
            </p>
          </div>
        )}

        {/* step: success */}
        {step === "success" && (
          <div className="px-6 py-12 text-center md:px-10">
            <div className="scale-in mx-auto flex h-20 w-20 items-center justify-center rounded-full border-2 border-sage bg-sage/15">
              <CheckIcon className="h-9 w-9 text-sage" />
            </div>
            <h3 className="mt-6 font-display text-4xl font-semibold tracking-tight text-crema">
              Order confirmed
            </h3>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.22em] text-gold">
              {orderNo} · paid {money(order.total)}
            </p>
            <p className="mx-auto mt-3 max-w-sm text-[14.5px] leading-relaxed text-latte">
              Thanks, {form.name.split(" ")[0] || "friend"} — your beans join Tuesday's roast and
              leave the drum straight for your door. A roast ticket is on its way to{" "}
              <span className="text-crema">{form.email}</span>.
            </p>
            <p className="mx-auto mt-5 inline-flex items-center gap-2 rounded-full border border-line bg-espresso/60 px-5 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-latte">
              <TruckIcon className="h-4 w-4 text-gold" />
              Estimated delivery · {eta}
            </p>
            <div className="mx-auto mt-7 max-w-sm rounded-[12px] border border-line bg-espresso/50 p-4 text-left">
              <ul className="space-y-2">
                {order.items.map((i) => {
                  const r = resolveItem(i);
                  return (
                    <li key={i.key} className="flex justify-between gap-4 text-[13px]">
                      <span className="text-crema">
                        {r.product.name} <span className="font-mono text-[10px] text-chaff">×{i.qty}</span>
                      </span>
                      <span className="font-mono text-[12px] text-latte">{money(i.unitPrice * i.qty)}</span>
                    </li>
                  );
                })}
                <li className="flex justify-between border-t border-dashed border-line pt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-latte">
                  <span>Shipping</span>
                  <span className={order.shipping === 0 ? "text-sage" : ""}>
                    {order.shipping === 0 ? "Free" : money(order.shipping)}
                  </span>
                </li>
              </ul>
            </div>
            <button
              onClick={onClose}
              className="mt-8 inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full bg-copper px-9 text-[15px] font-bold text-espresso transition-all duration-300 hover:bg-gold hover:shadow-[0_14px_34px_-10px_rgba(233,184,105,0.5)]"
            >
              Back to the shop
              <ArrowIcon className="h-4.5 w-4.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
