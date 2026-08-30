"use client";

type NavbarProps = {
  cartCount: number;
  wishlistCount: number;
};

export default function Navbar({ cartCount, wishlistCount }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50">
      <div
        className="border-b-2 border-saffron-600 bg-gradient-to-b from-plum-600 to-plum-900 backdrop-blur-md"
        style={{ boxShadow: "0 6px 16px rgba(46,8,19,0.45)" }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-2xl font-black tracking-wide text-saffron-100">
              FASHION HUB
            </h1>

            <p className="text-xs font-semibold text-plum-100">
              by Umair Rabi
            </p>
          </div>

          <nav className="hidden gap-8 md:flex">
            <a
              href="#top"
              className="font-semibold text-plum-100 transition-colors hover:text-saffron-500"
            >
              Home
            </a>

            <a
              href="#categories"
              className="font-semibold text-plum-100 transition-colors hover:text-saffron-500"
            >
              Categories
            </a>

            <a
              href="#products"
              className="font-semibold text-plum-100 transition-colors hover:text-saffron-500"
            >
              Products
            </a>

            <a
              href="#ai-assistant"
              className="font-semibold text-plum-100 transition-colors hover:text-saffron-500"
            >
              Ask AI
            </a>

            <a
              href="#contact"
              className="font-semibold text-plum-100 transition-colors hover:text-saffron-500"
            >
              Contact
            </a>
          </nav>

          <div className="flex gap-3">
            <a
              href="#wishlist"
              className="rounded-xl border border-saffron-600/40 bg-gradient-to-b from-plum-600 to-plum-700 px-5 py-2 font-bold text-saffron-100 transition-transform hover:-translate-y-0.5"
              style={{
                boxShadow:
                  "0 3px 0 #2E0813, 0 5px 10px rgba(0,0,0,0.4)",
              }}
            >
              ❤️ ({wishlistCount})
            </a>

            <a
              href="#cart"
              className="rounded-xl bg-gradient-to-b from-saffron-500 to-saffron-600 px-5 py-2 font-bold text-plum-900 transition-transform hover:-translate-y-0.5"
              style={{
                boxShadow:
                  "0 3px 0 #8A6D18, 0 5px 12px rgba(201,162,39,0.5)",
              }}
            >
              🛒 ({cartCount})
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
