"use client";

import React, { useState } from "react";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }: { product: Product }) {
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0]);
  const { addToCart } = useCart();

  return (
    <div className="group bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden flex flex-col justify-between transition hover:border-zinc-600">
      <div>
        <div className="aspect-square w-full overflow-hidden bg-zinc-900">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
          />
        </div>

        <div className="p-4">
          <span className="text-xs uppercase tracking-widest text-zinc-400">
            {product.category}
          </span>
          <h3 className="text-lg font-bold text-white mt-1">{product.name}</h3>
          <p className="text-sm text-zinc-400 mt-1 line-clamp-2">
            {product.description}
          </p>
          <p className="text-xl font-extrabold text-white mt-3">
            ${product.price.toLocaleString("es-CL")}
          </p>
        </div>
      </div>

      <div className="p-4 pt-0">
        <div className="mb-3">
          <span className="text-xs text-zinc-400 block mb-1.5">Talla:</span>
          <div className="flex gap-2">
            {product.sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`px-3 py-1 rounded-lg text-xs font-bold border transition ${
                  selectedSize === size
                    ? "bg-white text-black border-white"
                    : "bg-zinc-900 text-zinc-300 border-zinc-700 hover:border-zinc-500"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={() => addToCart(product, selectedSize)}
          className="w-full bg-white text-black font-bold py-2.5 rounded-xl hover:bg-zinc-200 transition active:scale-[0.99]"
        >
          Agregar al carrito
        </button>
      </div>
    </div>
  );
}
