import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";

export const metadata: Metadata = {
  title: "YEI.STOREE | Catálogo Streetwear",
  description: "Catálogo oficial de poleras streetwear y athletic.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased bg-zinc-950 text-white">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
