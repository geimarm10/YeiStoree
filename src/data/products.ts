export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  sizes: string[];
  description: string;
}

export const products: Product[] = [
  {
    id: "polera-1",
    name: "Polera Oversize Chicago Bulls Vintage",
    price: 18990,
    image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80",
    category: "Streetwear",
    sizes: ["S", "M", "L", "XL"],
    description: "Algodón 100% pesado, corte boxy fit con estampado de alta densidad."
  },
  {
    id: "polera-2",
    name: "Polera Jordan Air Classic Black",
    price: 19990,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
    category: "Athletic",
    sizes: ["S", "M", "L", "XL"],
    description: "Tela suave respirable, calce regular ideal para uso diario."
  },
  {
    id: "polera-3",
    name: "Polera Street Graphic White Edition",
    price: 17990,
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80",
    category: "Streetwear",
    sizes: ["M", "L", "XL"],
    description: "Edición limitada en blanco puro con detalle gráfico en espalda y pecho."
  },
  {
    id: "polera-4",
    name: "Polera Essential Heavyweight Washed",
    price: 18990,
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80",
    category: "Básicos",
    sizes: ["S", "M", "L"],
    description: "Acabado lavado estilo vintage, cuello reforzado de alto gramaje."
  }
];
