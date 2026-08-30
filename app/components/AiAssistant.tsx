"use client";

import { useState } from "react";

type ChatMessage = {
  role: "user" | "assistant";
  text: string;
};

const SUGGESTIONS = [
  "I need a gift for my dad",
  "Best charger under Rs. 1000",
  "Show me iPhone covers",
];

export default function AiAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      text: "Hi! I'm the Fashion Hub AI stylist. Ask me what you're looking for and I'll suggest something from our catalog.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setInput("");
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/ai-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setMessages((prev) => [...prev, { role: "assistant", text: data.reply }]);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="ai-assistant" className="mx-auto max-w-4xl px-6 py-16">
      <div
        className="overflow-hidden rounded-3xl border-2 border-saffron-600/40 bg-white"
        style={{ boxShadow: "0 20px 40px rgba(46,8,19,0.15)" }}
      >
        <div className="bg-gradient-to-b from-plum-700 to-plum-900 px-8 py-6">
          <h2 className="text-2xl font-black text-saffron-100">
            ✨ Ask Our AI Stylist
          </h2>
          <p className="mt-1 text-sm text-plum-100">
            Tell it what you need — it&apos;ll recommend real products from our store.
          </p>
        </div>

        <div className="max-h-96 space-y-4 overflow-y-auto p-6">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${
                  m.role === "user"
                    ? "bg-saffron-600 text-plum-900 font-semibold"
                    : "bg-plum-50 text-plum-900"
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="rounded-2xl bg-plum-50 px-4 py-3 text-sm text-plum-600">
                Thinking…
              </div>
            </div>
          )}
        </div>

        {error && (
          <p className="mx-6 mb-2 rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-600">
            {error}
          </p>
        )}

        <div className="flex flex-wrap gap-2 px-6 pb-3">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => sendMessage(s)}
              className="rounded-full border border-saffron-300 px-3 py-1 text-xs font-semibold text-plum-800 hover:bg-saffron-100"
            >
              {s}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="flex gap-3 border-t border-slate-100 p-4"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about a product…"
            className="flex-1 rounded-xl border border-slate-300 p-3 text-slate-900 placeholder:text-slate-400 outline-none focus:border-rani-600"
          />

          <button
            type="submit"
            disabled={loading}
            className="rounded-xl bg-gradient-to-b from-saffron-500 to-saffron-600 px-6 py-3 font-bold text-plum-900 transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed"
            style={{ boxShadow: "0 3px 0 #8A6D18, 0 5px 10px rgba(201,162,39,0.4)" }}
          >
            Send
          </button>
        </form>
      </div>
    </section>
  );
}
