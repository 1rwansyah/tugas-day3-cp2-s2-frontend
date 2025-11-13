import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchProducts } from "../api/product";
import { Button } from "../components/ui/button";

type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
};

export function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [product, setProduct] = useState<Product | null>(null);
  const [isAdded, setIsAdded] = useState(false); 

  useEffect(() => {
    if (id) {
      fetchProducts().then((data: Product[]) => {
        const found = data.find((p) => p.id === Number(id));
        setProduct(found || null);

        // cek apakah produk ini sudah ada di cart
        const cart = JSON.parse(localStorage.getItem("cart") || "[]");
        const alreadyAdded = cart.some((item: Product) => item.id === Number(id));
        setIsAdded(alreadyAdded); 
      });
    }
  }, [id]);

  if (!product) return <p className="text-center mt-10">Loading...</p>;

  const handleAddToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    if (isAdded) {
  
      const updated = cart.filter((item: Product) => item.id !== product.id);
      localStorage.setItem("cart", JSON.stringify(updated));
      setIsAdded(false);
    } else {

      cart.push(product);
      localStorage.setItem("cart", JSON.stringify(cart));
      setIsAdded(true);
      setTimeout(() => navigate("/cart"), 500); // pindah ke halaman cart
    }
  };

  return (
    <div className="flex flex-col items-center text-center mt-10">
      <img
        src={product.image}
        alt={product.name}
        className="w-56 h-56 rounded-lg mb-4 shadow"
      />
      <h2 className="text-2xl font-bold">{product.name}</h2>
      <p className="text-gray-700 mt-2">
        Rp {product.price.toLocaleString("id-ID")}
      </p>
      <p className="text-gray-500 mt-3 w-2/3">{product.description}</p>

      <Button className="mt-4" onClick={handleAddToCart}>
        {isAdded ? "Added (Click to Remove)" : "🛒 Add to Cart"}
      </Button>
    </div>
  );
}
