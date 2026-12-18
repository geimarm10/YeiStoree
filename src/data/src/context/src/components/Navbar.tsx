"use client";

import React from "react";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { totalItems, openCart } = useCart();

  return (
    <header className="sticky top-0 z-40 w-full bg-black/95 text-white backdrop-blur border-b border-zinc-800">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <a href="#" className="text-xl font-black tracking-wider uppercase">
          YEI.STOREE
        </a>

        <button
          onClick={openCart}
          className="relative flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 px-4 py-2 rounded-full text-sm font-medium transition"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Carrito</span>
          {totalItems > 0 && (
            <span className="ml-1 bg-white text-black text-xs font-bold px-2 py-0.5 rounded-full">
              {totalItems}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
