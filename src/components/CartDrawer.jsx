// Updated CartDrawer.jsx
import { useCart } from "../Context/CartContext";
import { Link } from "react-router-dom";
import { X, ShoppingBag, Plus, Minus, ArrowRight, Truck } from "lucide-react";

export default function CartDrawer({ isOpen, onClose }) {
  const { cart, removeFromCart, updateQty, total } = useCart();

  if (!isOpen) return null;

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  const handleQtyChange = (id, newQty) => {
    if (newQty < 1) removeFromCart(id);
    else updateQty(id, newQty);
  };

  const shippingCost = total > 2000 ? 0 : 250;

  return (
    <>
      {/* Overlay */}
      <div
        onClick={handleOverlayClick}
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-50 transition-all duration-500 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 bottom-0 w-full max-w-lg bg-neutral-900 shadow-2xl z-50 flex flex-col transition-all duration-500 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        } border-l border-gray-800/30`}
      >
        {/* Header */}
        <div className="p-8 border-b border-gray-800/30 bg-neutral-900/80 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <ShoppingBag className="h-8 w-8 text-gray-300" />
            <div>
              <h2 className="text-2xl font-bold text-gray-100">Your Cart</h2>
              <p className="text-gray-500 text-sm mt-1">
                {cart.length} premium item{cart.length !== 1 ? "s" : ""}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-12 h-12 flex items-center justify-center text-gray-500 hover:text-gray-100 hover:bg-gray-800/50 rounded-full transition-all duration-300"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-8">
          {cart.length === 0 ? (
            <div className="text-center py-24">
              <div className="text-6xl text-gray-700 mb-8 opacity-20">
                <ShoppingBag />
              </div>
              <h3 className="text-2xl text-gray-100 mb-4">
                Your cart is empty
              </h3>
              <p className="text-gray-500 mb-12 max-w-xs mx-auto">
                Add some exceptional spirits to begin your collection
              </p>
              <button
                onClick={onClose}
                className="px-8 py-4 bg-gray-800 text-gray-100 font-bold rounded-lg hover:bg-gray-700 transition-all duration-300"
              >
                Explore Collections
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {cart.map((item) => (
                <div
                  key={`${item.id}-${item.qty}`}
                  className="bg-neutral-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-800/30 flex gap-6"
                >
                  {/* Image */}
                  <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={item.image_url}
                      alt={item.name}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex-grow">
                    <Link to={`/products/${item.id}`} className="block mb-2">
                      <h4 className="text-lg font-bold text-gray-100">
                        {item.name}
                      </h4>
                    </Link>
                    <p className="text-gray-500 text-sm mb-4">
                      {item.category}
                    </p>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-2xl font-bold text-gray-300">
                        N$ {item.price.toLocaleString()}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleQtyChange(item.id, item.qty - 1)}
                          className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-gray-100 transition-colors"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="text-gray-100 font-bold w-8 text-center">
                          {item.qty}
                        </span>
                        <button
                          onClick={() => handleQtyChange(item.id, item.qty + 1)}
                          className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-gray-100 transition-colors"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-gray-500 hover:text-gray-100 transition-colors text-sm"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-8 border-t border-gray-800/30 bg-neutral-900/80">
            {/* Summary */}
            <div className="space-y-6 mb-8">
              <div className="flex justify-between items-center">
                <span className="text-gray-500">Subtotal</span>
                <span className="text-2xl font-bold text-gray-300">
                  N$ {total.toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-gray-500">Shipping</span>
                <span
                  className={`text-lg font-bold ${
                    shippingCost === 0 ? "text-gray-300" : "text-gray-100"
                  }`}
                >
                  {shippingCost === 0 ? "Free" : `N$ ${shippingCost}`}
                </span>
              </div>

              <div className="pt-6 border-t border-gray-800/30">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-100">Total</span>
                  <span className="text-3xl font-bold text-gray-300">
                    N$ {(total + shippingCost).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-4">
              <Link
                to="/cart"
                onClick={onClose}
                className="group flex items-center justify-center gap-3 w-full border-2 border-gray-700/50 text-gray-300 hover:border-gray-600 hover:bg-gray-800/30 py-4 rounded-lg transition-all duration-300 font-bold"
              >
                View Full Cart
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>

              <Link
                to="/checkout"
                onClick={onClose}
                className="group flex items-center justify-center gap-3 w-full bg-gray-800 text-gray-100 py-4 rounded-lg hover:bg-gray-700 transition-all duration-300 font-bold"
              >
                Proceed to Checkout
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </div>

            {/* Assurance */}
            <div className="mt-8 pt-8 border-t border-gray-800/30">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gray-800/50 rounded-full flex items-center justify-center">
                    <span className="text-gray-400 text-sm">✓</span>
                  </div>
                  <span className="text-xs text-gray-500">Authenticity</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gray-800/50 rounded-full flex items-center justify-center">
                    <Truck className="h-4 w-4 text-gray-400" />
                  </div>
                  <span className="text-xs text-gray-500">Secure Delivery</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
