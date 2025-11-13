import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";

export default function Header() {
  const location = useLocation();
  const navs = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "Cart", path: "/cart" },
  ];

  return (
    <header className="flex items-center justify-between bg-white shadow p-4 sticky top-0 z-10">
      <h1 className="text-xl font-bold text-blue-600">🛒 ProductApp</h1>
      <nav className="flex gap-2">
        {navs.map((nav) => (
          <Link key={nav.path} to={nav.path}>
            <Button
              variant={location.pathname === nav.path ? "default" : "outline"}
            >
              {nav.name}
            </Button>
          </Link>
        ))}
      </nav>
    </header>
  );
}
