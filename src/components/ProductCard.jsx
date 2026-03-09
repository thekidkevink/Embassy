// Updated ProductCard.jsx
import { Link } from "react-router-dom";
import { useCart } from "../Context/CartContext";
import { ShoppingBag, Eye } from "lucide-react";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  const isLowStock = product.stock_quantity < 10;
  const isOutOfStock = product.stock_quantity === 0;
  const outOfStock = product.stock_quantity === 0;

  return (
    <div className="group hover-lift-large bg-neutral-900/50 border border-gray-800/30 rounded-xl p-6 transition-all duration-500 hover:border-gray-700/50 hover:bg-neutral-900/70">
      {/* Image Container */}
      <Link to={`/products/${product.id}`} className="block mb-6">
        <div className="relative pt-[125%] rounded-lg overflow-hidden bg-gray-900">
          <img
            src={product.image_url}
            alt={product.name}
            className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

          {/* Stock Badge */}
          {isOutOfStock ? (
            <div className="absolute top-4 right-4">
              <span className="bg-gray-800/90 text-gray-100 text-xs px-3 py-1 rounded-full tracking-widest uppercase">
                Reserved
              </span>
            </div>
          ) : isLowStock ? (
            <div className="absolute top-4 right-4">
              <span className="bg-gray-700/90 text-gray-200 text-xs px-3 py-1 rounded-full tracking-widest uppercase">
                Limited Stock
              </span>
            </div>
          ) : (
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <span className="bg-gray-900/80 backdrop-blur-sm text-gray-100 text-xs px-3 py-1 rounded-full tracking-widest uppercase flex items-center gap-1">
                <Eye className="h-3 w-3" /> View Details
              </span>
            </div>
          )}
        </div>
      </Link>

      {/* Product Info */}
      <div className="space-y-4">
        <div>
          <span className="text-gray-500 text-xs tracking-widest uppercase block mb-2">
            {product.category}
          </span>
          <Link to={`/products/${product.id}`}>
            <h3 className="text-xl font-bold text-gray-100 mb-2 group-hover:text-gray-200 transition-colors duration-300 leading-tight">
              {product.name}
            </h3>
          </Link>
          <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 min-h-[2.5rem]">
            {product.description}
          </p>
        </div>

        <div className="pt-4 border-t border-gray-800/30">
          <div className="flex items-end justify-between">
            <div>
              <div className="text-2xl font-bold text-gray-300 mb-1">
                N$ {product.price.toLocaleString()}
              </div>
              {!isOutOfStock && (
                <div
                  className={`text-xs ${
                    isLowStock ? "text-gray-400" : "text-gray-600"
                  }`}
                >
                  {isLowStock
                    ? `${product.stock_quantity} bottle${product.stock_quantity !== 1 ? "s" : ""} remaining`
                    : "Available for immediate delivery"}
                </div>
              )}
            </div>

            <button
              disabled={outOfStock}
              onClick={() => addToCart(product)}
              className={`px-4 py-2 rounded-lg font-bold transition
    ${
      outOfStock
        ? "bg-gray-700 text-gray-500 cursor-not-allowed"
        : "bg-gray-800 hover:bg-gray-700 text-white"
    }
  `}
            >
              {outOfStock ? "Out of Stock" : "Add to Cart"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
