"use client";

import React from "react";
import { X, Trash2, MessageCircle } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeFromCart, totalPrice } = useCart();

  if (!isOpen) return null;

  const whatsappNumber = "56900000000"; // <-- CAMBIA ESTO POR TU NÚMERO REAL

  const handleWhatsAppCheckout = () => {
    const lines = items.map(
      (item) =>
        `• ${item.quantity}x ${item.product.name} (Talla ${item.size}) - $${(
          item.product.price * item.quantity
        ).toLocaleString("es-CL")}`
    );

    const message = `Hola YEI.STOREE! Quiero consultar stock y coordinar este pedido:\n\n${lines.join(
      "\n"
    )}\n\nTotal estimado: $${totalPrice.toLocaleString(
      "es-CL"
    )}\nMi sector de entrega es: `;

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm">
      <div className="w-full max-w-md bg-zinc-950 text-white h-full border-l border-zinc-800 flex flex-col justify-between p-6">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
          <h2 className="text-lg font-bold">Tu Pedido</h2>
          <button
            onClick={closeCart}
            className="p-2 text-zinc-400 hover:text-white rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-4 space-y-4">
          {items.length === 0 ? (
            <p className="text-zinc-400 text-center mt-10">
              Tu carrito está vacío. Elige una polera del catálogo.
            </p>
          ) : (
            items.map((item) => (
              <div
                key={`${item.product.id}-${item.size}`}
                className="flex items-center justify-between bg-zinc-900 p-3 rounded-xl border border-zinc-800"
              >
                <div>
                  <h4 className="font-semibold text-sm">{item.product.name}</h4>
                  <p className="text-xs text-zinc-400">
                    Talla: {item.size} | Cant: {item.quantity}
                  </p>
                  <p className="text-sm font-bold mt-1">
                    ${(item.product.price * item.quantity).toLocaleString("es-CL")}
                  </p>
                </div>
                <button
                  onClick={() => removeFromCart(item.product.id, item.size)}
                  className="p-2 text-zinc-400 hover:text-red-400"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-zinc-800 pt-4 space-y-3">
            <div className="flex justify-between text-base font-bold">
              <span>Total productos:</span>
              <span>${totalPrice.toLocaleString("es-CL")}</span>
            </div>
            <p className="text-xs text-zinc-400">
              *El valor del despacho varía según tu sector y se coordina directo por WhatsApp.
            </p>
            <button
              onClick={handleWhatsAppCheckout}
              className="w-full flex items-center justify-center gap-2 bg-green-500 hover:bg-green-400 text-black font-extrabold py-3 rounded-xl transition"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Pedir por WhatsApp</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
