import { WHATSAPP_NUMBER } from "../lib/order";

export default function Footer() {
  const displayNumber = `+${WHATSAPP_NUMBER.slice(0, 2)} ${WHATSAPP_NUMBER.slice(2, 5)} ${WHATSAPP_NUMBER.slice(5)}`;

  return (
    <footer id="contact" className="bg-slate-900 text-white">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <h2 className="text-3xl font-black text-saffron-500">Fashion Hub</h2>

        <p className="mt-3 max-w-xl text-slate-300">
          Premium Fashion, Fabrics, Clothing and Mobile Accessories delivered
          across Pakistan.
        </p>

        <div className="mt-8 grid gap-2 text-slate-300 sm:grid-cols-2">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold hover:text-saffron-500"
          >
            💬 WhatsApp: {displayNumber}
          </a>

          <a
            href={`tel:+${WHATSAPP_NUMBER}`}
            className="font-semibold hover:text-saffron-500"
          >
            📞 Call: {displayNumber}
          </a>
        </div>

        <div className="mt-8 border-t border-slate-700 pt-6 text-center text-slate-400">
          © 2026 Fashion Hub by Umair Rabi. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
