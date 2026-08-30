"use client";

import { useEffect, useRef, useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import SearchFilter from "./components/SearchFilter";
import Products from "./components/Products";
import AiAssistant from "./components/AiAssistant";
import Wishlist from "./components/Wishlist";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import Footer from "./components/Footer";
import { products } from "./data/products"; // ✅ Data Import (Backup ke liye)
import { CART_KEY, WISHLIST_KEY, type CartItem } from "./lib/order";

export default function Home() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const loadedRef = useRef(false);

  // Load Data on Startup
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_KEY);
      const savedWishlist = localStorage.getItem(WISHLIST_KEY);

      if (savedCart) {
        const parsedCart = JSON.parse(savedCart);
        // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrating client-only state from localStorage after mount (runs once); doing this during render would cause an SSR hydration mismatch.
        if (Array.isArray(parsedCart)) setCart(parsedCart);
      }

      if (savedWishlist) {
        const parsedWishlist = JSON.parse(savedWishlist);
        if (Array.isArray(parsedWishlist)) setWishlist(parsedWishlist);
      }
    } catch {
      localStorage.removeItem(CART_KEY);
      localStorage.removeItem(WISHLIST_KEY);
    }
    loadedRef.current = true;
  }, []);

  // Save Data on Change
  useEffect(() => {
    if (!loadedRef.current) return;
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (!loadedRef.current) return;
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
  }, [wishlist]);

  // ✅ SMART Add To Cart Function
  function addToCart(item: {
    name: string;
    price: string;
    size?: string;
    image?: string;
    category?: string;
    quantity?: number;
  }) {
    setCart((currentCart) => {
      let finalImage = item.image;
      let finalCategory = item.category;

      if (!finalImage || !finalCategory) {
        const foundProduct = products.find((p) => p.name === item.name);
        if (foundProduct) {
          finalImage = finalImage || foundProduct.image;
          finalCategory = finalCategory || foundProduct.category;
        }
      }

      const qtyToAdd = item.quantity || 1;

      const existingIndex = currentCart.findIndex(
        (cartItem) =>
          cartItem.name === item.name && cartItem.size === item.size,
      );

      if (existingIndex > -1) {
        // Create a NEW item object (don't mutate) so this updater stays pure —
        // React dev mode may call it twice, and mutating in place would
        // double-apply the quantity increase.
        return currentCart.map((cartItem, itemIndex) =>
          itemIndex === existingIndex
            ? { ...cartItem, quantity: cartItem.quantity + qtyToAdd }
            : cartItem,
        );
      }

      return [
        ...currentCart,
        {
          name: item.name,
          price: item.price,
          image: finalImage || "/products/placeholder.svg",
          category: finalCategory || "General",
          size: item.size,
          quantity: qtyToAdd,
        },
      ];
    });
  }

  function increaseQuantity(index: number) {
    setCart((currentCart) =>
      currentCart.map((item, itemIndex) =>
        itemIndex === index ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  }

  function decreaseQuantity(index: number) {
    setCart((currentCart) =>
      currentCart
        .map((item, itemIndex) =>
          itemIndex === index ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  function removeFromCart(index: number) {
    setCart((currentCart) =>
      currentCart.filter((_, itemIndex) => itemIndex !== index),
    );
  }

  function clearCart() {
    setCart([]);
  }

  function toggleWishlist(name: string) {
    setWishlist((currentWishlist) =>
      currentWishlist.includes(name)
        ? currentWishlist.filter((item) => item !== name)
        : [...currentWishlist, name],
    );
  }

  function removeFromWishlist(name: string) {
    setWishlist((currentWishlist) =>
      currentWishlist.filter((item) => item !== name),
    );
  }

  function selectCategory(nextCategory: string) {
    setCategory(nextCategory);
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  }

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const total = cart.reduce((sum, item) => {
    const price = Number(item.price.replace(/[^\d]/g, ""));
    return sum + price * item.quantity;
  }, 0);

  return (
    <main id="top" className="min-h-screen bg-slate-50">
      <Navbar cartCount={cartCount} wishlistCount={wishlist.length} />

      <Hero />

      <Categories
        selectedCategory={category}
        onSelectCategory={selectCategory}
      />

      <SearchFilter
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
      />

      <Products
        onAddToCart={addToCart}
        search={search}
        category={category}
        wishlist={wishlist}
        toggleWishlist={toggleWishlist}
      />

      <AiAssistant />

      <Wishlist
        wishlist={wishlist}
        products={products}
        onRemove={removeFromWishlist}
        onAddToCart={addToCart}
      />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <Cart
          cart={cart}
          onIncrease={increaseQuantity}
          onDecrease={decreaseQuantity}
          onRemove={removeFromCart}
          onClear={clearCart}
        />
      </div>

      {cart.length > 0 && <Checkout cart={cart} total={total} />}

      <Footer />
    </main>
  );
}
