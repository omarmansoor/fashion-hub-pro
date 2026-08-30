"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  CART_KEY,
  PENDING_ORDER_KEY,
  WHATSAPP_NUMBER,
  buildOrderMessage,
  type PendingOrder,
} from "../../lib/order";

export default function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<"sending" | "done" | "missing">(
    "sending",
  );

  useEffect(() => {
    const raw = localStorage.getItem(PENDING_ORDER_KEY);

    if (!raw) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reacting to a one-time browser redirect landing, not deriving render state.
      setStatus("missing");
      return;
    }

    try {
      const pendingOrder = JSON.parse(raw) as PendingOrder;
      const paymentRef =
        searchParams.get("tracker") ??
        searchParams.get("reference") ??
        pendingOrder.orderId;

      const message = buildOrderMessage({ ...pendingOrder, paymentRef });
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

      window.open(whatsappUrl, "_blank", "noopener,noreferrer");

      localStorage.removeItem(PENDING_ORDER_KEY);
      localStorage.removeItem(CART_KEY);
      setStatus("done");
    } catch {
      setStatus("missing");
    }
  }, [searchParams]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
      <div className="max-w-md rounded-3xl bg-white p-10 text-center shadow-xl">
        {status === "sending" && (
          <p className="text-lg font-semibold text-slate-600">
            Confirming your payment…
          </p>
        )}

        {status === "done" && (
          <>
            <div className="text-6xl">✅</div>
            <h1 className="mt-4 text-2xl font-black text-slate-900">
              Advance Payment Received
            </h1>
            <p className="mt-3 text-slate-600">
              We&apos;ve opened WhatsApp with your order details. Please send
              the message to confirm your order with us.
            </p>
          </>
        )}

        {status === "missing" && (
          <>
            <div className="text-6xl">✅</div>
            <h1 className="mt-4 text-2xl font-black text-slate-900">
              Payment Received
            </h1>
            <p className="mt-3 text-slate-600">
              Your payment went through, but we couldn&apos;t find your order
              details in this browser. Please message us on WhatsApp directly
              with your payment reference so we can confirm your order.
            </p>
          </>
        )}

        <Link
          href="/"
          className="mt-8 inline-block rounded-xl bg-saffron-600 px-6 py-3 font-bold text-plum-900 hover:bg-saffron-700"
        >
          Back to Fashion Hub
        </Link>
      </div>
    </main>
  );
}
