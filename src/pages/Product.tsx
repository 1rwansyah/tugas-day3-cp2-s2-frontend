import { useEffect, useState } from "react";
import { fetchProducts } from "../api/product";
import ProductCard from "../components/ui/ProductCard";

type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
};

export function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filtered, setFiltered] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchProducts().then((data) => {
      setProducts(data);
      setFiltered(data);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    const handler = setTimeout(() => {
      const query = search.toLowerCase();
      const result = products.filter((p) =>
        p.name.toLowerCase().includes(query)
      );
      setFiltered(result);
    }, 1000); 

    return () => clearTimeout(handler)
  }, [search, products]);

  if (loading) return <p className="text-center mt-6">Loading...</p>;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4 text-center">Daftar Produk</h1>

      <div className="max-w-md mx-auto mb-6">
        <input
          type="text"
          placeholder="Cari produk..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="text-center text-gray-500">maaf kawan Produk tidak ditemukan</p>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
