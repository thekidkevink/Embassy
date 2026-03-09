// Updated Cart.jsx
import { useCart } from "../Context/CartContext";
import { Link } from "react-router-dom";
import {
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShoppingBag,
  Truck,
} from "lucide-react";

export default function Cart() {
  const { cart, removeFromCart, updateQty, total } = useCart();

  const handleQtyChange = (id, newQty) => {
    if (newQty < 1) {
      removeFromCart(id);
    } else {
      updateQty(id, newQty);
    }
  };

  const shippingCost = total > 5000 ? 0 : 250;
  const orderTotal = total + shippingCost;

  return (
    <div className="min-h-screen bg-neutral-950 pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-8 lg:px-12 xl:px-16">
        {/* Page Header */}
        <div className="text-center mb-20">
          <span className="text-gray-500 text-sm tracking-widest uppercase block mb-6">
            YOUR SELECTION
          </span>
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-gray-100 mb-6">
            Cart
          </h1>
          <div className="w-96 h-px bg-gray-800 mx-auto mb-8"></div>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Review your curated selection of exceptional spirits
          </p>
        </div>

        {cart.length === 0 ? (
          <div className="text-center py-40">
            <div className="text-gray-700 text-7xl mb-10 opacity-20">
              <ShoppingBag />
            </div>
            <h3 className="text-3xl font-serif text-gray-100 mb-6">
              Your Cart is Empty
            </h3>
            <p className="text-gray-500 text-lg mb-12 max-w-md mx-auto">
              Begin your journey with our curated selection of exceptional
              spirits.
            </p>
            <Link
              to="/products"
              className="group inline-flex items-center px-12 py-4 bg-gray-800 text-gray-100 font-bold rounded-lg text-base tracking-wide hover:bg-gray-700 transition-all duration-300"
            >
              Explore Collections
              <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-6">
              {cart.map((item) => (
                <div
                  key={`${item.id}-${item.qty}`}
                  className="group bg-neutral-900/50 backdrop-blur-sm border border-gray-800/30 rounded-xl p-6 hover:border-gray-700/50 transition-all duration-500"
                >
                  <div className="flex flex-col md:flex-row gap-6">
                    {/* Product Image */}
                    <div className="md:w-48 flex-shrink-0">
                      <div className="relative pt-[125%] rounded-lg overflow-hidden bg-gray-900">
                        <img
                          src={item.image_url}
                          alt={item.name}
                          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    </div>

                    {/* Product Details */}
                    <div className="flex-grow">
                      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-6">
                        <div className="flex-grow">
                          <span className="text-gray-500 text-xs tracking-widest uppercase block mb-2">
                            {item.category}
                          </span>
                          <Link to={`/products/${item.id}`}>
                            <h4 className="text-xl font-bold text-gray-100 hover:text-gray-200 transition-colors">
                              {item.name}
                            </h4>
                          </Link>
                          <p className="text-gray-500 text-sm mb-4">
                            {item.description}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-gray-300 mb-2">
                            N$ {(item.price * item.qty).toLocaleString()}
                          </div>
                          <div className="text-gray-500 text-sm">
                            N$ {item.price.toLocaleString()} each
                          </div>
                        </div>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() =>
                              handleQtyChange(item.id, item.qty - 1)
                            }
                            className="w-10 h-10 flex items-center justify-center text-gray-500 hover:text-gray-100 hover:bg-gray-800/50 rounded-full transition-all"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="text-xl font-bold text-gray-100 w-8 text-center">
                            {item.qty}
                          </span>
                          <button
                            onClick={() =>
                              handleQtyChange(item.id, item.qty + 1)
                            }
                            className="w-10 h-10 flex items-center justify-center text-gray-500 hover:text-gray-100 hover:bg-gray-800/50 rounded-full transition-all"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-gray-500 hover:text-gray-100 transition-colors flex items-center gap-1 text-sm"
                        >
                          <Trash2 className="h-4 w-4" /> Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary Sidebar */}
            <div className="space-y-6">
              <div className="bg-neutral-900/50 backdrop-blur-sm border border-gray-800/30 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-100 mb-4">
                  Order Summary
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Subtotal</span>
                    <span className="text-gray-100">
                      N$ {total.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Shipping</span>
                    <span
                      className={`text-lg font-bold ${
                        shippingCost === 0 ? "text-gray-300" : "text-gray-100"
                      }`}
                    >
                      {shippingCost === 0
                        ? "Complimentary"
                        : `N$ ${shippingCost.toLocaleString()}`}
                    </span>
                  </div>
                </div>

                <div className="flex justify-between items-center py-6 border-t border-b border-gray-800/30 mb-8">
                  <span className="text-xl font-serif font-bold text-gray-100">
                    Total
                  </span>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-gray-300">
                      N$ {orderTotal.toLocaleString()}
                    </div>
                    {shippingCost === 0 && (
                      <div className="text-gray-500 text-sm mt-1">
                        Free priority shipping included
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  <Link
                    to="/checkout"
                    className="group flex items-center justify-center gap-2 w-full bg-gray-800 text-gray-100 text-base font-bold py-4 rounded-lg hover:bg-gray-700 transition-all duration-300"
                  >
                    Proceed to Checkout
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </Link>
                  <Link
                    to="/products"
                    className="group flex items-center justify-center gap-2 w-full border-2 border-gray-700/50 text-gray-300 hover:border-gray-600 hover:bg-gray-800/30 text-base font-bold py-4 rounded-lg transition-all duration-300"
                  >
                    Continue Browsing
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </Link>
                </div>

                {/* Assurance */}
                <div className="mt-12 pt-6 border-t border-gray-800/30">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-gray-800/50 rounded-full flex items-center justify-center text-gray-400">
                        <span className="text-sm">✓</span>
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-100 mb-1">
                          Authenticity Guaranteed
                        </div>
                        <div className="text-xs text-gray-500">
                          Direct from producers
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-gray-800/50 rounded-full flex items-center justify-center">
                        <Truck className="h-5 w-5 text-gray-400" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-100 mb-1">
                          Secure Delivery
                        </div>
                        <div className="text-xs text-gray-500">
                          Insured & tracked
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
