import Link from "next/link";

export default function PaymentCancelPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
      <div className="max-w-md rounded-3xl bg-white p-10 text-center shadow-xl">
        <div className="text-6xl">⚠️</div>

        <h1 className="mt-4 text-2xl font-black text-slate-900">
          Payment Cancelled
        </h1>

        <p className="mt-3 text-slate-600">
          Your payment wasn&apos;t completed, so your order hasn&apos;t been
          placed yet. Your cart is still saved — you can try again anytime.
        </p>

        <Link
          href="/#checkout"
          className="mt-8 inline-block rounded-xl bg-saffron-600 px-6 py-3 font-bold text-plum-900 hover:bg-saffron-700"
        >
          Return to Checkout
        </Link>
      </div>
    </main>
  );
}
