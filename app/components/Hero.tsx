export default function Hero() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div>
          <span className="font-bold uppercase tracking-[4px] text-rani-600">
            Welcome To
          </span>

          <h1 className="mt-4 font-serif text-6xl font-black text-plum-900">
            Fashion
            <span className="text-rani-600"> Hub</span>
          </h1>

          <h2 className="mt-5 text-3xl font-bold text-plum-800">
            Premium Fashion & Mobile Accessories Store
          </h2>

          <p className="mt-6 text-lg text-slate-600">
            Explore premium fashion, fabrics, clothing, gadgets and accessories
            with a modern shopping experience.
          </p>

          <div className="mt-8 flex gap-4">
            <a
              href="#products"
              className="rounded-xl bg-gradient-to-b from-saffron-500 to-saffron-600 px-8 py-3 font-bold text-plum-900 transition-transform hover:-translate-y-0.5"
              style={{
                boxShadow: "0 4px 0 #8A6D18, 0 8px 18px rgba(201,162,39,0.5)",
              }}
            >
              Shop Now
            </a>

            <a
              href="#ai-assistant"
              className="rounded-xl border-2 border-saffron-600 px-8 py-3 font-bold text-saffron-700 transition-colors hover:bg-saffron-600 hover:text-plum-900"
            >
              Ask Our AI Stylist
            </a>
          </div>
        </div>

        <div
          className="flex h-96 items-center justify-center rounded-[40px] border-2 border-saffron-600/50 bg-gradient-to-br from-plum-700 via-plum-800 to-plum-900"
          style={{
            boxShadow:
              "0 24px 60px rgba(46,8,19,0.55), inset 0 2px 0 rgba(240,223,168,0.15)",
          }}
        >
          <div className="text-center text-saffron-100">
            <div className="text-9xl drop-shadow-lg">🛍️</div>

            <h3 className="mt-5 font-serif text-3xl font-black text-white">
              Fashion Hub
            </h3>

            <p className="text-saffron-100">Style • Quality • Trust</p>
          </div>
        </div>
      </div>
    </section>
  );
}
