"use client";

import Image from "next/image";
import { useState } from "react";
import type { Product } from "../data/products";

type ProductModalProps = {
  product: Product;
  onClose: () => void;
  onAddToCart: (item: {
    name: string;
    price: string;
    size?: string;
    image?: string;
    category?: string;
    quantity?: number;
  }) => void;
};

export default function ProductModal({
  product,
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const needsSize = Boolean(product.sizes);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <button
            type="button"
            onClick={onClose}
            className="ml-auto rounded-full bg-slate-100 px-3 py-1 text-slate-600 hover:bg-slate-200"
          >
            ✕
          </button>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="relative h-72 w-full overflow-hidden rounded-2xl bg-slate-100 md:h-96">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, 400px"
              className="object-cover"
            />
          </div>

          <div>
            <span className="rounded-full bg-saffron-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-plum-800">
              {product.category}
            </span>

            <h2 className="mt-4 text-3xl font-black text-slate-900">
              {product.name}
            </h2>

            <p className="mt-2 text-2xl font-bold text-plum-900">
              {product.price}
            </p>

            <p className="mt-5 text-sm leading-relaxed text-slate-600">
              {product.description}
            </p>

            {product.sizes && (
              <div className="mt-6">
                <p className="mb-2 text-sm font-bold uppercase text-slate-900">
                  Select {product.optionLabel ?? "Size"}
                </p>

                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`flex h-10 min-w-10 items-center justify-center rounded-lg border-2 px-3 text-sm font-bold transition ${
                        selectedSize === size
                          ? "border-rani-600 bg-rani-600 text-white shadow-lg shadow-rani-100"
                          : "border-slate-200 text-slate-600 hover:border-rani-400"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button
              onClick={() => {
                onAddToCart({
                  name: product.name,
                  price: product.price,
                  image: product.image,
                  category: product.category,
                  quantity: 1,
                  size: needsSize ? (selectedSize ?? undefined) : undefined,
                });
                onClose();
              }}
              disabled={needsSize && !selectedSize}
              className="mt-8 w-full rounded-xl bg-gradient-to-b from-plum-600 to-plum-900 py-4 text-lg font-bold text-saffron-100 transition-transform hover:-translate-y-0.5 hover:from-saffron-500 hover:to-saffron-600 hover:text-plum-900 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none"
              style={{ boxShadow: "0 4px 0 #1a0509, 0 8px 16px rgba(46,8,19,0.35)" }}
            >
              Add To Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
