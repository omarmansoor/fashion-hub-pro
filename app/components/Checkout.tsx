"use client";

import { useState } from "react";
import {
  PENDING_ORDER_KEY,
  computeAdvance,
  type CartItem,
} from "../lib/order";

type CheckoutProps = {
  cart: CartItem[];
  total: number;
};

export default function Checkout({ cart, total }: CheckoutProps) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    payment: "Cash on Delivery",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { advance, remaining } = computeAdvance(total);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (cart.length === 0 || loading) return;

    setLoading(true);
    setError(null);

    // eslint-disable-next-line react-hooks/purity -- generating a one-off order id inside a submit handler, not during render.
    const orderId = `FH-${Date.now()}`;

    const pendingOrder = {
      orderId,
      cart,
      customer: form,
      total,
      advance,
      remaining,
    };

    try {
      localStorage.setItem(PENDING_ORDER_KEY, JSON.stringify(pendingOrder));

      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: advance, orderId }),
      });

      const data = await response.json();

      if (!response.ok || !data.url) {
        throw new Error(data.error || "Could not start the payment.");
      }

      // eslint-disable-next-line react-hooks/immutability -- navigating the browser to the payment gateway inside a user-triggered submit handler.
      window.location.href = data.url;
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong starting the payment. Please try again.",
      );
      setLoading(false);
    }
  }

  return (
    <section id="checkout" className="mx-auto max-w-5xl px-6 py-16">
      <div className="rounded-3xl bg-white p-8 shadow-xl">
        <h2 className="mb-2 text-3xl font-black text-slate-900">Checkout</h2>

        <p className="mb-8 text-sm font-semibold text-slate-500">
          A 10% advance payment is required online to confirm your order. The
          remaining balance is paid on delivery.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="text"
            placeholder="Full Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full rounded-xl border border-slate-300 p-4 text-slate-900 placeholder:text-slate-400"
            required
          />

          <input
            type="text"
            placeholder="Phone Number"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full rounded-xl border border-slate-300 p-4 text-slate-900 placeholder:text-slate-400"
            required
          />

          <textarea
            placeholder="Complete Address"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            className="w-full rounded-xl border border-slate-300 p-4 text-slate-900 placeholder:text-slate-400"
            required
          />

          <input
            type="text"
            placeholder="City"
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            className="w-full rounded-xl border border-slate-300 p-4 text-slate-900 placeholder:text-slate-400"
            required
          />

          <div>
            <label className="mb-2 block text-sm font-bold text-slate-700">
              How will you pay the remaining balance?
            </label>

            <select
              value={form.payment}
              onChange={(e) => setForm({ ...form, payment: e.target.value })}
              className="w-full rounded-xl border border-slate-300 p-4 text-slate-900"
            >
              <option>Cash on Delivery</option>
              <option>EasyPaisa</option>
              <option>JazzCash</option>
              <option>Bank Transfer</option>
            </select>
          </div>

          <div className="space-y-2 rounded-xl bg-slate-100 p-5">
            <div className="flex items-center justify-between text-slate-600">
              <span className="font-semibold">Order Total</span>
              <span className="font-bold">Rs. {total.toLocaleString()}</span>
            </div>

            <div className="flex items-center justify-between text-rani-700">
              <span className="font-semibold">Pay Now (10% Advance)</span>
              <span className="font-black">Rs. {advance.toLocaleString()}</span>
            </div>

            <div className="flex items-center justify-between text-slate-600">
              <span className="font-semibold">Due on Delivery</span>
              <span className="font-bold">Rs. {remaining.toLocaleString()}</span>
            </div>
          </div>

          {error && (
            <p className="rounded-xl bg-red-50 p-4 text-sm font-semibold text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-gradient-to-b from-saffron-500 to-saffron-600 py-4 font-black text-plum-900 transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:translate-y-0 disabled:bg-slate-300"
            style={{ boxShadow: "0 4px 0 #8A6D18, 0 8px 18px rgba(201,162,39,0.45)" }}
          >
            {loading
              ? "Starting payment…"
              : `Pay Rs. ${advance.toLocaleString()} & Place Order`}
          </button>
        </form>
      </div>
    </section>
  );
}
