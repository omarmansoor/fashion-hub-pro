"use client";

import Image from "next/image";
import type { CartItem } from "../lib/order";

type CartProps = {
  cart: CartItem[];
  onIncrease: (index: number) => void;
  onDecrease: (index: number) => void;
  onRemove: (index: number) => void;
  onClear: () => void;
};

export default function Cart({
  cart,
  onIncrease,
  onDecrease,
  onRemove,
  onClear,
}: CartProps) {
  const total = cart.reduce((sum, item) => {
    const price = Number(item.price.replace(/[^\d]/g, ""));
    return sum + price * item.quantity;
  }, 0);

  function goToCheckout() {
    document.getElementById("checkout")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div id="cart">
      <h2 className="mb-8 text-3xl font-black text-slate-900">
        Your Cart ({cart.length})
      </h2>

      {cart.length === 0 ? (
        <p className="text-slate-500">Your cart is empty.</p>
      ) : (
        <>
          <div className="space-y-4">
            {cart.map((item, index) => (
              <div
                key={`${item.name}-${item.size ?? ""}-${index}`}
                className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm"
              >
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>

                <div className="flex-1">
                  <p className="font-bold text-slate-900">{item.name}</p>
                  {item.size && (
                    <p className="text-xs text-slate-500">Size: {item.size}</p>
                  )}
                  <p className="mt-1 font-bold text-plum-900">{item.price}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onDecrease(index)}
                    className="h-8 w-8 rounded-full bg-slate-100 font-bold text-slate-700 hover:bg-slate-200"
                  >
                    −
                  </button>
                  <span className="w-6 text-center font-bold">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => onIncrease(index)}
                    className="h-8 w-8 rounded-full bg-saffron-600 font-bold text-plum-900 hover:bg-saffron-700"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onRemove(index)}
                  className="ml-2 text-slate-400 hover:text-red-500"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl bg-slate-100 p-5">
            <h3 className="text-2xl font-black text-slate-900">
              Total:
              <span className="ml-2 text-plum-900">
                Rs. {total.toLocaleString()}
              </span>
            </h3>
          </div>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row">
            <button
              type="button"
              onClick={onClear}
              className="flex-1 rounded-xl bg-red-50 py-3 font-bold text-red-600 transition hover:bg-red-100"
            >
              Clear Cart
            </button>

            <button
              type="button"
              onClick={goToCheckout}
              className="flex-1 rounded-xl bg-gradient-to-b from-saffron-500 to-saffron-600 py-3 font-bold text-plum-900 transition-transform hover:-translate-y-0.5"
              style={{ boxShadow: "0 4px 0 #8A6D18, 0 8px 16px rgba(201,162,39,0.4)" }}
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}
