import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import CartDrawer from "@/components/CartDrawer";
import { products } from "@/data/products";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <CartDrawer />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-10">
        <section className="mb-10 text-center">
          <h1 className="text-4xl md:text-5xl font-black tracking-tight uppercase">
            Catálogo Disponible
          </h1>
          <p className="text-zinc-400 mt-3 max-w-xl mx-auto">
            Selecciona tu modelo y talla favorita, agrégalo al carrito y envíanos tu pedido directo por WhatsApp para confirmar stock y valor de envío según tu sector.
          </p>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </section>
      </main>

      <footer className="border-t border-zinc-800 py-6 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} YEI.STOREE — Todos los derechos reservados.
      </footer>
    </div>
  );
}
