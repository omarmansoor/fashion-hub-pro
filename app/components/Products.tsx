"use client";

import Image from "next/image";
import { useState } from "react";
import { products, type Product } from "../data/products";
import ProductModal from "./ProductModal";

type ProductsProps = {
  onAddToCart: (item: {
    name: string;
    price: string;
    size?: string;
    image?: string;
    category?: string;
    quantity?: number;
  }) => void;
  search: string;
  category: string;
  wishlist: string[];
  toggleWishlist: (name: string) => void;
};

export default function Products({
  onAddToCart,
  search,
  category,
  wishlist,
  toggleWishlist,
}: ProductsProps) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesCategory = category === "All" || product.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <section id="products" className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-10 text-center">
        <p className="mb-2 text-sm font-bold uppercase tracking-widest text-rani-600">
          Our Collection
        </p>

        <h2 className="text-4xl font-black text-slate-900">
          {category === "All" ? "All Products" : category}
        </h2>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        {filteredProducts.map((product) => (
          <div
            key={product.name}
            onClick={() => setSelectedProduct(product)}
            className="group cursor-pointer rounded-3xl border border-saffron-100 bg-white p-5 shadow-md transition-all duration-300 hover:-translate-y-2"
            style={{ boxShadow: "0 4px 10px rgba(46,8,19,0.08)" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow =
                "0 22px 40px rgba(201,162,39,0.28), 0 6px 12px rgba(46,8,19,0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = "0 4px 10px rgba(46,8,19,0.08)";
            }}
          >
            <div className="relative h-40 w-full overflow-hidden rounded-2xl bg-slate-100">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, 300px"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleWishlist(product.name);
                }}
                className="absolute right-3 top-3 rounded-full bg-white/90 p-2 text-lg shadow"
              >
                {wishlist.includes(product.name) ? "❤️" : "🤍"}
              </button>
            </div>

            <span className="mt-4 inline-block rounded-full bg-saffron-100 px-3 py-1 text-sm font-bold text-plum-800">
              {product.category}
            </span>

            <h3 className="mt-4 text-xl font-black text-slate-900">
              {product.name}
            </h3>

            <p className="mt-2 text-lg font-bold text-plum-900">
              {product.price}
            </p>

            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (product.sizes) {
                    setSelectedProduct(product);
                  } else {
                    onAddToCart({
                      name: product.name,
                      price: product.price,
                      image: product.image,
                      category: product.category,
                      quantity: 1,
                    });
                  }
                }}
                className="rounded-xl bg-gradient-to-b from-saffron-500 to-saffron-600 px-6 py-3 font-bold text-plum-900 transition-transform hover:-translate-y-0.5"
                style={{ boxShadow: "0 3px 0 #8A6D18, 0 5px 10px rgba(201,162,39,0.4)" }}
              >
                {product.sizes ? `Select ${product.optionLabel ?? "Size"}` : "Add To Cart"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p className="py-16 text-center text-lg text-slate-500">
          No products found.
        </p>
      )}

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={onAddToCart}
        />
      )}
    </section>
  );
}
