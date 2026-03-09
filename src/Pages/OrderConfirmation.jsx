// Updated OrderConfirmation.jsx (Simplified and professionalized; removed inline styles for consistency with Tailwind)
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { orderService } from "../services/orderService";
import { Check, X, ShoppingBag, Truck, Shield } from "lucide-react";

export default function OrderConfirmation() {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (orderId) {
      loadOrder();
    }
  }, [orderId]);

  const loadOrder = async () => {
    try {
      const orderData = await orderService.getOrderById(orderId);
      setOrder(orderData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-950 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-2 border-gray-600 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
          <h3 className="text-gray-300 text-lg">Loading Order Details...</h3>
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-neutral-950 py-20">
        <div className="max-w-md mx-auto text-center px-6">
          <X className="h-16 w-16 text-gray-500 mx-auto mb-6 opacity-50" />
          <h1 className="text-3xl font-serif font-bold text-gray-100 mb-4">
            Order Not Found
          </h1>
          <p className="text-gray-500 mb-8">
            {error ||
              "The order you are looking for does not exist or you do not have permission to view it."}
          </p>
          <Link
            to="/"
            className="inline-block px-8 py-3 bg-gray-800 text-gray-100 font-bold rounded-lg hover:bg-gray-700 transition-all"
          >
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-neutral-950 py-20">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <Check className="h-16 w-16 text-gray-300 mx-auto mb-6" />
          <h1 className="text-4xl font-serif font-bold text-gray-100 mb-2">
            Order Confirmed
          </h1>
          <p className="text-gray-500 text-lg">
            Thank you for your purchase! Here are your order details.
          </p>
        </div>

        <div className="bg-neutral-900/50 backdrop-blur-sm border border-gray-800/30 rounded-xl p-8 mb-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Order Details */}
            <div>
              <h3 className="text-lg font-bold text-gray-100 mb-4 flex items-center gap-2">
                <ShoppingBag className="h-5 w-5" /> Order #{order.id}
              </h3>
              <p className="text-gray-500 mb-2">
                Placed on {formatDate(order.created_at)}
              </p>
              <p className="text-gray-500">
                Status:{" "}
                <span className="text-gray-300 font-medium">Confirmed</span>
              </p>
            </div>

            {/* Total */}
            <div className="text-right md:text-left">
              <div className="text-3xl font-bold text-gray-300 mb-1">
                N$ {order.total.toLocaleString()}
              </div>
              <p className="text-gray-500">Including shipping and taxes</p>
            </div>
          </div>
        </div>

        {/* Items Summary */}
        <div className="bg-neutral-900/50 backdrop-blur-sm border border-gray-800/30 rounded-xl p-8 mb-8">
          <h3 className="text-lg font-bold text-gray-100 mb-6">Order Items</h3>
          <div className="space-y-4">
            {order.items.map((item, index) => (
              <div
                key={index}
                className="flex justify-between items-center py-2 border-b border-gray-800/30 last:border-b-0"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 object-cover rounded"
                  />
                  <div>
                    <div className="text-gray-100">{item.name}</div>
                    <div className="text-gray-500 text-sm">
                      Qty: {item.quantity}
                    </div>
                  </div>
                </div>
                <div className="text-gray-300 font-medium">
                  N$ {(item.price * item.quantity).toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Customer Info */}
        <div className="bg-neutral-900/50 backdrop-blur-sm border border-gray-800/30 rounded-xl p-8 mb-8">
          <h3 className="text-lg font-bold text-gray-100 mb-6">
            Shipping Details
          </h3>
          <div className="grid md:grid-cols-2 gap-6 text-gray-400">
            <div>
              <h4 className="text-gray-100 mb-2">Contact Information</h4>
              <div className="space-y-1 text-sm">
                <div>{order.customer_name}</div>
                <div>{order.customer_email}</div>
                <div>{order.customer_phone}</div>
              </div>
            </div>

            <div>
              <h4 className="text-gray-100 mb-2">Shipping Address</h4>
              <div className="text-sm">
                <div>{order.shipping_address.street}</div>
                <div>
                  {order.shipping_address.city},{" "}
                  {order.shipping_address.postal_code}
                </div>
                <div>
                  {order.shipping_address.region &&
                    `${order.shipping_address.region}, `}
                  {order.shipping_address.country}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Method */}
        <div className="bg-neutral-900/50 backdrop-blur-sm border border-gray-800/30 rounded-xl p-8 mb-8">
          <h3 className="text-lg font-bold text-gray-100 mb-4">
            Payment Method
          </h3>
          <div className="text-sm text-gray-400">
            <div className="font-medium text-gray-100 mb-1">
              {order.payment_method === "card" && "Credit/Debit Card"}
              {order.payment_method === "bank" && "Bank Transfer"}
              {order.payment_method === "cod" && "Cash on Delivery"}
              {order.payment_method === "eft" && "EFT"}
            </div>
            <div>
              Status:{" "}
              {order.payment_status.charAt(0).toUpperCase() +
                order.payment_status.slice(1)}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/products"
            className="px-8 py-3 bg-gray-800 text-gray-100 font-bold rounded-lg hover:bg-gray-700 transition-all text-center"
          >
            Continue Shopping
          </Link>

          <button
            onClick={() => window.print()}
            className="px-8 py-3 bg-gray-700 text-gray-100 font-bold rounded-lg hover:bg-gray-600 transition-all"
          >
            Print Invoice
          </button>
        </div>

        {/* Assurance */}
        <div className="mt-12 pt-8 border-t border-gray-800/30">
          <div className="grid grid-cols-3 gap-6 text-center">
            <div className="flex flex-col items-center">
              <Shield className="h-6 w-6 text-gray-500 mb-2" />
              <div className="text-xs text-gray-500 font-medium">
                Secure Payment
              </div>
            </div>
            <div className="flex flex-col items-center">
              <Truck className="h-6 w-6 text-gray-500 mb-2" />
              <div className="text-xs text-gray-500 font-medium">
                Insured Shipping
              </div>
            </div>
            <div className="flex flex-col items-center">
              <Check className="h-6 w-6 text-gray-500 mb-2" />
              <div className="text-xs text-gray-500 font-medium">
                Guaranteed Authenticity
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
