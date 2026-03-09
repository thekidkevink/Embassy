// Updated Navbar.jsx
import { Link } from "react-router-dom";
import { useCart } from "../Context/CartContext";
import { ShoppingBag, Menu } from "lucide-react";

export default function Navbar() {
  const { cart, cartBump } = useCart();

  return (
    <nav className="bg-neutral-950/95 backdrop-blur-md border-b border-gray-800/30 sticky top-0 z-50">
      <div className="mx-auto max-w-7xl px-8 lg:px-12 xl:px-16">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="text-3xl font-bold tracking-wide transition-all duration-300 hover:text-gray-200 text-gray-100"
          >
            EMBASSY
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-12">
            <NavLink to="/products">COLLECTIONS</NavLink>
            <NavLink to="/stories">STORIES</NavLink>
            <NavLink to="/about">ABOUT</NavLink>

            <Link
              to="/cart"
              className="relative group flex items-center gap-2 text-gray-500 hover:text-gray-200 transition-all duration-300"
            >
              <ShoppingBag
                strokeWidth={1.5}
                className={`h-6 w-6 transition-transform duration-300 ${
                  cartBump ? "scale-125" : "scale-100"
                }`}
              />
              {cart.length > 0 && (
                <span
                  className={`absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-gray-800 text-xs font-medium text-gray-100 ring-2 ring-neutral-950 transition-all duration-300 ${
                    cartBump ? "scale-125 bg-gray-700" : "scale-100"
                  }`}
                >
                  {cart.length > 99 ? "99+" : cart.length}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="md:hidden text-gray-500 hover:text-gray-200 p-3 -mr-2 transition-all duration-300"
            aria-label="Open menu"
          >
            <Menu className="h-7 w-7" />
          </button>
        </div>
      </div>
    </nav>
  );
}

// Enhanced NavLink
function NavLink({ to, children }) {
  return (
    <Link
      to={to}
      className={`
        relative text-gray-500 hover:text-gray-200 
        transition-all duration-300 text-sm tracking-widest uppercase
        after:absolute after:bottom-[-6px] after:left-1/2 after:transform after:-translate-x-1/2
        after:h-[2px] after:w-0 after:bg-gray-600 
        after:transition-all after:duration-500 after:rounded-full
        hover:after:w-full
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-600 
        focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950
        px-1
      `}
    >
      {children}
    </Link>
  );
}
