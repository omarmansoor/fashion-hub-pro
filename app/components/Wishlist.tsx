"use client";

import Image from "next/image";
import type { Product } from "../data/products";

type WishlistProps = {
  wishlist: string[];
  products: Product[];
  onRemove: (name: string) => void;
  onAddToCart: (item: {
    name: string;
    price: string;
    size?: string;
    image?: string;
    category?: string;
    quantity?: number;
  }) => void;
};

export default function Wishlist({
  wishlist,
  products,
  onRemove,
  onAddToCart,
}: WishlistProps) {
  const items = products.filter((p) => wishlist.includes(p.name));

  if (items.length === 0) return null;

  return (
    <section id="wishlist" className="mx-auto max-w-7xl px-6 py-16">
      <h2 className="mb-8 text-3xl font-black text-slate-900">
        Your Wishlist ({items.length})
      </h2>

      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        {items.map((product) => (
          <div
            key={product.name}
            className="rounded-3xl border border-saffron-100 bg-white p-5 shadow-md"
          >
            <div className="relative h-40 w-full overflow-hidden rounded-2xl bg-slate-100">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, 300px"
                className="object-cover"
              />
            </div>

            <p className="mt-4 text-sm font-bold text-plum-900">
              {product.name}
            </p>

            <p className="text-sm text-slate-500">{product.price}</p>

            <div className="mt-4 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => onRemove(product.name)}
                className="rounded-xl bg-rani-50 px-4 py-2 text-sm font-bold text-rani-700 hover:bg-rani-100"
              >
                Remove
              </button>

              <button
                type="button"
                onClick={() =>
                  onAddToCart({
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    category: product.category,
                    quantity: 1,
                  })
                }
                className="rounded-xl bg-gradient-to-b from-saffron-500 to-saffron-600 px-4 py-2 text-sm font-bold text-plum-900 transition-transform hover:-translate-y-0.5"
                style={{ boxShadow: "0 3px 0 #8A6D18, 0 5px 10px rgba(201,162,39,0.4)" }}
              >
                Add To Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
