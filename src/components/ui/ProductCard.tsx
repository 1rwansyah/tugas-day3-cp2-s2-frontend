import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface Product {
  id: string | number;
  name: string;
  price: number;
  image: string;
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="bg-white shadow rounded-2xl p-4 flex flex-col items-center text-center hover:shadow-lg transition">
      <img
        src={product.image}
        alt={product.name}
        className="w-32 h-32 object-cover rounded-lg mb-3"
      />
      <h2 className="text-lg font-semibold">{product.name}</h2>
      <p className="text-gray-600 mb-2">Rp {product.price.toLocaleString()}</p>
      <Link to={`/products/${product.id}`}>
        <Button>View Details</Button>
      </Link>
    </div>
  );
}
