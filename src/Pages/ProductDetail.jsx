// Updated ProductDetail.jsx (Note: This file had some inconsistencies in the original; I've standardized colors and removed emojis)
import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "../supabase/client";
import { useCart } from "../Context/CartContext";
import { ShoppingBag, Check } from "lucide-react";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    const load = async () => {
      const { data } = await supabase
        .from("products")
        .select("*")
        .eq("id", id)
        .single();
      setProduct(data);
    };
    load();
  }, [id]);

  if (!product)
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-950">
        <div className="text-center">
          <div className="w-16 h-16 border-2 border-gray-600 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
          <p className="text-gray-500 tracking-widest text-sm">
            LOADING DETAILS
          </p>
        </div>
      </div>
    );

  const isLowStock = product.stock_quantity < 10;
  const isOutOfStock = product.stock_quantity === 0;

  return (
    <div className="min-h-screen bg-neutral-950 pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <nav className="flex items-center text-gray-500 text-sm tracking-widest uppercase mb-12">
          <Link
            to="/products"
            className="hover:text-gray-300 transition-colors duration-300"
          >
            Collections
          </Link>
          <span className="mx-3">/</span>
          <span>{product.category}</span>
          <span className="mx-3">/</span>
          <span>{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="relative">
            <div className="sticky top-32">
              <div className="bg-gray-900/50 p-8 rounded-xl">
                <img
                  src={product.image_url}
                  alt={product.name}
                  className="w-full h-auto object-contain"
                />
              </div>
              {isOutOfStock && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-xl">
                  <div className="text-center p-8">
                    <Check className="text-gray-500 text-4xl mb-4 opacity-20" />
                    <div className="tracking-widest uppercase text-sm text-gray-500">
                      Currently Reserved
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Product Details */}
          <div>
            <div className="mb-6">
              <span className="text-gray-500 text-sm tracking-widest uppercase block mb-4">
                {product.category}
              </span>
              <h1 className="font-serif text-4xl font-bold text-gray-100 mb-4 leading-tight">
                {product.name}
              </h1>
              <div className="flex items-center space-x-4 text-gray-500 text-sm mb-6">
                <span>{product.brand}</span>
                <span className="w-1 h-1 bg-gray-500 rounded-full"></span>
                <span>{product.origin}</span>
                <span className="w-1 h-1 bg-gray-500 rounded-full"></span>
                <span>{product.abv}% ABV</span>
              </div>
            </div>

            {/* Price & Stock */}
            <div className="mb-8 pb-8 border-b border-gray-800/30">
              <div className="flex items-end justify-between mb-6">
                <div className="text-4xl font-bold text-gray-300">
                  N$ {product.price.toLocaleString()}
                </div>
                {isOutOfStock ? (
                  <span className="bg-gray-800/90 text-gray-500 text-sm px-3 py-1 rounded-full tracking-widest uppercase">
                    Reserved
                  </span>
                ) : isLowStock ? (
                  <span className="bg-gray-700/90 text-gray-200 text-sm px-3 py-1 rounded-full tracking-widest uppercase">
                    {product.stock_quantity} Remaining
                  </span>
                ) : (
                  <span className="text-gray-500 text-sm">In Stock</span>
                )}
              </div>

              <div className="grid grid-cols-2 gap-6 mb-6">
                <div className="text-left">
                  <div className="text-xs text-gray-500 tracking-widest uppercase mb-2">
                    Volume
                  </div>
                  <div className="text-gray-100">
                    {product.volume || "750ml"}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-gray-500 tracking-widest uppercase mb-2">
                    Product Code
                  </div>
                  <div className="font-mono text-gray-100">{product.id}</div>
                </div>
              </div>

              <button
                onClick={() =>
                  addToCart({
                    ...product,
                    qty: 1,
                    stock_quantity: product.stock_quantity,
                  })
                }
                disabled={isOutOfStock}
                className={`w-full py-4 text-sm tracking-widest uppercase transition-all duration-300 font-bold ${
                  isOutOfStock
                    ? "border border-gray-700/30 text-gray-500 cursor-not-allowed bg-gray-900/50"
                    : "border border-gray-800 bg-gray-800 text-gray-100 hover:bg-gray-700"
                } rounded-lg`}
              >
                {isOutOfStock ? "Reserved" : "Add to Cart"}
                {!isOutOfStock && (
                  <ShoppingBag className="inline ml-2 h-4 w-4" />
                )}
              </button>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h3 className="font-serif text-lg font-bold text-gray-100 mb-4">
                Description
              </h3>
              <div className="prose prose-lg text-gray-400 leading-relaxed">
                <p className="mb-6">{product.description}</p>
                {product.tasting_notes && (
                  <>
                    <h4 className="font-medium mb-4 text-gray-100">
                      Tasting Notes
                    </h4>
                    <p className="mb-6 text-gray-400">
                      {product.tasting_notes}
                    </p>
                  </>
                )}
              </div>
            </div>

            {/* Details */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm text-gray-500 tracking-widest uppercase mb-4">
                  Details
                </h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li className="flex justify-between">
                    <span>Age</span>
                    <span>{product.age || "N/A"}</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Volume</span>
                    <span>{product.volume || "750ml"}</span>
                  </li>
                  <li className="flex justify-between">
                    <span>ABV</span>
                    <span>{product.abv || "40%"}</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-sm text-gray-500 tracking-widest uppercase mb-4">
                  Service
                </h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li className="flex items-start space-x-2">
                    <Check className="text-gray-500 mt-0.5 h-4 w-4 flex-shrink-0" />
                    <span>Complimentary shipping over N$ 5000</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Check className="text-gray-500 mt-0.5 h-4 w-4 flex-shrink-0" />
                    <span>Authenticity certificate included</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Check className="text-gray-500 mt-0.5 h-4 w-4 flex-shrink-0" />
                    <span>Priority concierge service</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
