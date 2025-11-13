import { useState } from "react";
import { Button } from "@/components/ui/button";

type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
};

export function Cart() {
  const [cart, setCart] = useState<Product[]>(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  const removeItem = (id: number) => {
    const updated = cart.filter((item) => item.id !== id);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  if (!cart.length)
    return (
      <div className="text-center mt-10">
        <h1 className="text-2xl font-bold">Keranjang Belanja</h1>
        <p className="text-gray-500 mt-2">Belum ada produk di keranjang</p>
      </div>
    );

  return (
    <div className="mt-10 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-center mb-6">Keranjang Belanja</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {cart.map((p) => (
          <div key={p.id} className="border rounded-lg p-4 flex flex-col items-center shadow">
            <img src={p.image} alt={p.name} className="w-40 h-40 object-cover rounded mb-3" />
            <h2 className="text-lg font-semibold">{p.name}</h2>
            <p className="text-gray-600 mt-1">Rp {p.price.toLocaleString("id-ID")}</p>
            <Button variant="destructive" className="mt-3" onClick={() => removeItem(p.id)}>
              cancel
            </Button>
          </div>
        ))}
      </div>

      <div className="text-right mt-6 font-semibold text-lg">
        Total: Rp {cart.reduce((s, i) => s + i.price, 0).toLocaleString("id-ID")}
      </div>
    </div>
  );
}
