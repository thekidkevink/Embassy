import { useState } from "react";
import { orderService } from "../services/orderService";
import { useNavigate } from "react-router-dom";
import { useCart } from "../Context/CartContext";
import { Link } from "react-router-dom";
import { Lock, Shield, Truck } from "lucide-react";
import { ShoppingBag } from "lucide-react";

export default function Checkout() {
  const { cart, total } = useCart();

  const shippingCost = total > 5000 ? 0 : 250;
  const orderTotal = total + shippingCost;
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    firstName: "",
    lastName: "",
    street: "",
    city: "",
    postalCode: "",
    country: "Namibia",
    paymentMethod: "card",
  });

  const handleSubmit = async () => {
    try {
      // 1) Create order in Supabase
      const order = await orderService.createOrder({
        customerEmail: form.email,
        customerName: `${form.firstName} ${form.lastName}`,
        shippingStreet: form.street,
        shippingCity: form.city,
        shippingPostalCode: form.postalCode,
        shippingCountry: form.country,
        paymentMethod: "paygate",
        items: cart,
        subtotal: total,
        shippingFee: shippingCost,
        taxAmount: 0,
        totalAmount: orderTotal,
      });

      // 2) Call edge function
      const res = await fetch(
        "https://YOUR_PROJECT_ID.supabase.co/functions/v1/create-paygate-payment",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            orderId: order.id,
            amount: orderTotal,
            email: form.email,
          }),
        },
      );

      const data = await res.json();

      // 3) Redirect to PayGate
      const form = document.createElement("form");
      form.method = "POST";
      form.action = data.redirectUrl;

      Object.entries(data.payload).forEach(([key, value]) => {
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = key;
        input.value = value;
        form.appendChild(input);
      });

      document.body.appendChild(form);
      form.submit();
    } catch (err) {
      console.error(err);
      alert("Payment initiation failed");
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-8 lg:px-12">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="text-gray-500 text-sm tracking-widest uppercase block mb-6">
            COMPLETE YOUR ORDER
          </span>
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-gray-100 mb-6">
            Checkout
          </h1>
          <div className="w-96 h-px bg-gray-800 mx-auto mb-10"></div>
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
              Add some premium spirits to proceed with checkout.
            </p>
            <Link
              to="/products"
              className="inline-flex items-center px-12 py-4 bg-gray-800 text-gray-100 font-bold rounded-lg text-base tracking-wide hover:bg-gray-700 transition-all duration-300"
            >
              Shop Collections
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left Column - Form */}
            <div>
              <div className="bg-neutral-900/50 backdrop-blur-sm border border-gray-800/30 rounded-xl p-8 mb-6">
                <h2 className="text-xl font-bold text-red-100 mb-6">
                  Contact Information
                </h2>
                <div className="space-y-4">
                  <input
                    type="email"
                    className="text-gray-100 placeholder:text-gray-500 bg-gray-900/50 border border-gray-700/30 rounded-lg w-full px-4 py-3 focus:outline-none focus:border-gray-600/50"
                    placeholder="Email Address"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="bg-neutral-900/50 backdrop-blur-sm border border-gray-800/30 rounded-xl p-8 mb-6">
                <h2 className="text-xl font-bold text-gray-100 mb-6">
                  Shipping Address
                </h2>
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <input
                    type="text"
                    placeholder="First Name"
                    value={form.firstName}
                    onChange={(e) =>
                      setForm({ ...form, firstName: e.target.value })
                    }
                    className="px-4 py-3 bg-gray-900/50 border border-gray-700/30 rounded-lg text-gray-100 placeholder:text-gray-500 focus:outline-none focus:border-gray-600/50"
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    value={form.lastName}
                    onChange={(e) =>
                      setForm({ ...form, lastName: e.target.value })
                    }
                    className="px-4 py-3 bg-gray-900/50 border border-gray-700/30 rounded-lg text-gray-100 placeholder:text-gray-500 focus:outline-none focus:border-gray-600/50"
                  />
                </div>
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Address"
                    value={form.street}
                    onChange={(e) =>
                      setForm({ ...form, street: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700/30 rounded-lg text-gray-100 placeholder:text-gray-500 focus:outline-none focus:border-gray-600/50"
                  />
                  <input
                    type="text"
                    placeholder="City"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="px-4 py-3 bg-gray-900/50 border border-gray-700/30 rounded-lg text-gray-100 placeholder:text-gray-500 focus:outline-none focus:border-gray-600/50"
                  />
                  <input
                    type="text"
                    placeholder="Postal Code"
                    value={form.postalCode}
                    onChange={(e) =>
                      setForm({ ...form, postalCode: e.target.value })
                    }
                    className="px-4 py-3 bg-gray-900/50 border border-gray-700/30 rounded-lg text-gray-100 placeholder:text-gray-500 focus:outline-none focus:border-gray-600/50"
                  />
                  <select className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700/30 rounded-lg text-gray-100 focus:outline-none focus:border-gray-600/50">
                    <option>Namibia</option>
                  </select>
                </div>
              </div>

              <div className="bg-neutral-900/50 backdrop-blur-sm border border-gray-800/30 rounded-xl p-8">
                <h2 className="text-xl font-bold text-gray-100 mb-6">
                  Payment Method
                </h2>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      id="card"
                      name="payment"
                      className="text-gray-600"
                    />
                    <label htmlFor="card" className="text-gray-400">
                      Credit/Debit Card
                    </label>
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      id="bank"
                      name="payment"
                      className="text-gray-600"
                    />
                    <label htmlFor="bank" className="text-gray-400">
                      Bank Transfer
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Summary */}
            <div>
              <div className="bg-neutral-900/50 backdrop-blur-sm border border-gray-800/30 rounded-xl p-8 sticky top-32">
                <h2 className="text-xl font-bold text-gray-100 mb-6">
                  Order Summary
                </h2>
                <div className="space-y-4 mb-6">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex justify-between items-center py-2 border-b border-gray-800/30"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={item.image_url}
                          alt={item.name}
                          className="w-12 h-12 object-cover rounded"
                        />
                        <div>
                          <div className="text-gray-100 font-medium">
                            {item.name}
                          </div>
                          <div className="text-gray-500 text-sm">
                            Qty: {item.qty}
                          </div>
                        </div>
                      </div>
                      <div className="text-gray-300 font-bold">
                        N$ {(item.price * item.qty).toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Summary */}
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Subtotal</span>
                    <span className="text-gray-100 font-medium">
                      N$ {total.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Shipping</span>
                    <span
                      className={`font-medium ${
                        shippingCost === 0 ? "text-gray-300" : "text-gray-100"
                      }`}
                    >
                      {shippingCost === 0 ? "Free" : `N$ ${shippingCost}`}
                    </span>
                  </div>
                  <div className="flex justify-between pt-4 border-t border-gray-800/30">
                    <span className="text-lg font-bold text-gray-100">
                      Total
                    </span>
                    <span className="text-2xl font-bold text-gray-300">
                      N$ {orderTotal.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Assurance */}
                <div className="mb-6 p-4 bg-gray-800/30 border border-gray-700/20 rounded-lg">
                  <div className="flex items-start gap-3">
                    <Lock className="h-5 w-5 text-gray-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-gray-100 font-medium mb-1">
                        Secure Checkout
                      </div>
                      <div className="text-gray-500 text-sm">
                        Your payment information is encrypted and secure.
                      </div>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <button className="w-full bg-gray-800 text-gray-100 text-base font-bold py-4 rounded-lg hover:bg-gray-700 transition-all duration-300">
                  Pay N$ {orderTotal.toLocaleString()}
                </button>

                {/* Additional Info */}
                <div className="mt-6 pt-6 border-t border-gray-800/30">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="flex flex-col items-center">
                      <Shield className="h-5 w-5 text-gray-400 mb-2" />
                      <div className="text-xs text-gray-500">Secure</div>
                    </div>
                    <div className="flex flex-col items-center">
                      <Truck className="h-5 w-5 text-gray-400 mb-2" />
                      <div className="text-xs text-gray-500">Insured</div>
                    </div>
                    <div className="flex flex-col items-center">
                      <span className="text-gray-400 mb-2">✓</span>
                      <div className="text-xs text-gray-500">Guaranteed</div>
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
