import React, { useContext, useEffect, useMemo, useState } from "react";
import { FiArrowLeft, FiCheck } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";

import { appContext } from "../Context/AppContext";

const Checkout = () => {
  const navigate = useNavigate();

  const { backendUrl, token, setCartCount, getCartCount } =
    useContext(appContext);

  // =========================
  // Cart
  // =========================
  const [cart, setCart] = useState(null);
  const [cartLoading, setCartLoading] = useState(true);

  // =========================
  // Form
  // =========================
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    street: "",
    city: "São Paulo",
    state: "SP",
    zipCode: "",
    notes: "",
  });

  // =========================
  // Payment
  // =========================
  const [paymentMethod, setPaymentMethod] = useState("cash");

  const [loading, setLoading] = useState(false);

  // =========================
  // Get Cart
  // =========================
  const getCart = async () => {
    if (!token) {
      toast.error("Please login first");
      navigate("/login");
      return;
    }

    try {
      setCartLoading(true);

      const { data } = await axios.get(`${backendUrl}api/cart`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (data.success) {
        setCart(data.cart);
      } else {
        setCart(null);
        toast.error(data.message || "Failed to load cart");
      }
    } catch (error) {
      console.error("Get Cart Error:", error);

      toast.error(error.response?.data?.message || "Failed to load cart");
    } finally {
      setCartLoading(false);
    }
  };

  useEffect(() => {
    getCart();
  }, [token]);

  // =========================
  // Handle Change
  // =========================
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =========================
  // Cart Items
  // =========================
  const cartItems = cart?.items || [];

  // =========================
  // Subtotal
  // =========================
  const subtotal = useMemo(() => {
    return cartItems.reduce((total, item) => {
      const food = item.foodId;

      if (!food) return total;

      const price = Number(food.price || 0);
      const quantity = Number(item.quantity || 0);

      return total + price * quantity;
    }, 0);
  }, [cartItems]);

  // =========================
  // Delivery Fee
  // =========================
  const deliveryFee = subtotal > 0 ? 5 : 0;

  // =========================
  // Total
  // =========================
  const total = subtotal + deliveryFee;

  // =========================
  // Clear Cart
  // =========================
  const clearCart = async () => {
    if (!cartItems.length) return;

    try {
      // Remove every item using your existing
      // DELETE /api/cart/remove API
      for (const item of cartItems) {
        const foodId = item.foodId?._id;

        if (!foodId) continue;

        await axios.delete(`${backendUrl}api/cart/remove`, {
          data: {
            foodId,
          },
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
      }

      setCart(null);
      setCartCount(0);

      if (getCartCount) {
        await getCartCount();
      }
    } catch (error) {
      console.error("Clear Cart Error:", error);

      // Order is already created, so don't
      // show checkout as failed only because
      // cart clearing failed.
    }
  };

  // =========================
  // Create Order
  // =========================
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token) {
      toast.error("Please login first");
      navigate("/login");
      return;
    }

    if (!cartItems.length) {
      toast.error("Your cart is empty");
      navigate("/menu");
      return;
    }

    // =========================
    // Validation
    // =========================
    if (
      !formData.name.trim() ||
      !formData.phone.trim() ||
      !formData.street.trim() ||
      !formData.city.trim() ||
      !formData.state.trim() ||
      !formData.zipCode.trim()
    ) {
      toast.error("Please complete your delivery information");
      return;
    }

    try {
      setLoading(true);

      // =========================
      // Prepare Items
      // =========================
      const orderItems = cartItems.map((item) => ({
        food: item.foodId?._id,
        quantity: Number(item.quantity || 1),
      }));

      // Check food IDs
      const invalidItem = orderItems.find((item) => !item.food);

      if (invalidItem) {
        toast.error("Some food items are invalid");
        return;
      }

      // =========================
      // Order Data
      // =========================
      const orderData = {
        items: orderItems,

        paymentMethod,

        deliveryAddress: {
          street: formData.street,
          city: formData.city,
          state: formData.state,
          zipCode: formData.zipCode,
        },

        notes: formData.notes,
      };

      console.log("Order Data:", orderData);

      // =========================
      // Create Order
      // =========================
      const { data } = await axios.post(
        `${backendUrl}api/order/create`,
        orderData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (!data.success) {
        toast.error(data.message || "Failed to create order");
        return;
      }

      const order = data.order;

      // =========================
      // IMPORTANT
      // Order created successfully
      // =========================

      // Clear cart
      await clearCart();

      // =========================
      // Online Payment
      // =========================
      if (paymentMethod === "online") {
        toast.success("Order created successfully!");

        // Go to PayPal page
        navigate(`/paypal-payment/${order._id}`);

        return;
      }

      // =========================
      // Cash / Card
      // =========================
      toast.success("Order placed successfully!");

      // Go My Orders
      navigate("/my-order");
    } catch (error) {
      console.error("Checkout Error:", error);

      toast.error(
        error.response?.data?.message || "Something went wrong during checkout",
      );
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // Loading
  // =========================
  if (cartLoading) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="flex min-h-[300px] items-center justify-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-orange-500 border-t-transparent" />
        </div>
      </section>
    );
  }

  // =========================
  // Empty Cart
  // =========================
  if (!cartItems.length) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="mx-auto max-w-xl rounded-3xl bg-white p-8 text-center shadow-lg">
          <h2 className="text-2xl font-bold">Your Cart Is Empty</h2>

          <p className="mt-3 text-gray-500">
            Add some delicious food before checkout.
          </p>

          <button
            onClick={() => navigate("/menu")}
            className="mt-6 rounded-xl bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
          >
            Browse Foods
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-16">
      {/* =========================
          Header
      ========================= */}
      <div className="mb-8">
        <button
          type="button"
          onClick={() => navigate("/cart")}
          className="mb-5 flex items-center gap-2 text-gray-600 transition hover:text-orange-500"
        >
          <FiArrowLeft />
          Back to Cart
        </button>

        <p className="font-semibold text-orange-500">Checkout</p>

        <h1 className="mt-1 text-3xl font-bold sm:text-4xl">
          Complete Your Order
        </h1>

        <p className="mt-2 text-gray-500">
          Enter your delivery information and choose your payment method.
        </p>
      </div>

      {/* =========================
          Form
      ========================= */}
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-8 lg:grid-cols-3"
      >
        {/* =========================
            Left
        ========================= */}
        <div className="space-y-6 lg:col-span-2">
          {/* Delivery Information */}
          <div className="rounded-3xl bg-white p-6 shadow-lg sm:p-8">
            <h2 className="text-xl font-bold">Delivery Information</h2>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {/* Name */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  required
                  disabled={loading}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-orange-500"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Phone
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Your phone number"
                  required
                  disabled={loading}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-orange-500"
                />
              </div>

              {/* Street */}
              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Address
                </label>

                <input
                  type="text"
                  name="street"
                  value={formData.street}
                  onChange={handleChange}
                  placeholder="Street, number, apartment..."
                  required
                  disabled={loading}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-orange-500"
                />
              </div>

              {/* City */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  City
                </label>

                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-orange-500"
                />
              </div>

              {/* State */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  State
                </label>

                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  placeholder="SP"
                  required
                  disabled={loading}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-orange-500"
                />
              </div>

              {/* ZIP */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Postal Code
                </label>

                <input
                  type="text"
                  name="zipCode"
                  value={formData.zipCode}
                  onChange={handleChange}
                  placeholder="00000-000"
                  required
                  disabled={loading}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-orange-500"
                />
              </div>

              {/* Notes */}
              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Order Notes
                </label>

                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Any special instructions?"
                  rows={4}
                  disabled={loading}
                  className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-orange-500"
                />
              </div>
            </div>
          </div>

          {/* =========================
              Payment
          ========================= */}
          <div className="rounded-3xl bg-white p-6 shadow-lg sm:p-8">
            <h2 className="text-xl font-bold">Payment Method</h2>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {/* Cash */}
              <label
                className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 transition ${
                  paymentMethod === "cash"
                    ? "border-orange-500 bg-orange-50"
                    : "border-gray-200"
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cash"
                  checked={paymentMethod === "cash"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="accent-orange-500"
                />

                <div>
                  <p className="font-semibold">Cash</p>

                  <p className="text-sm text-gray-500">Pay on delivery</p>
                </div>
              </label>

              {/* Card */}
              <label
                className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 transition ${
                  paymentMethod === "card"
                    ? "border-orange-500 bg-orange-50"
                    : "border-gray-200"
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="card"
                  checked={paymentMethod === "card"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="accent-orange-500"
                />

                <div>
                  <p className="font-semibold">Card</p>

                  <p className="text-sm text-gray-500">Credit / Debit Card</p>
                </div>
              </label>

              {/* PayPal */}
              <label
                className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 transition ${
                  paymentMethod === "online"
                    ? "border-orange-500 bg-orange-50"
                    : "border-gray-200"
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="online"
                  checked={paymentMethod === "online"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="accent-orange-500"
                />

                <div>
                  <p className="font-semibold">PayPal</p>

                  <p className="text-sm text-gray-500">
                    Pay online with PayPal
                  </p>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* =========================
            Order Summary
        ========================= */}
        <div>
          <div className="sticky top-24 rounded-3xl bg-white p-6 shadow-lg sm:p-8">
            <h2 className="text-xl font-bold">Order Summary</h2>

            {/* Items */}
            <div className="mt-6 space-y-4">
              {cartItems.map((item, index) => {
                const food = item.foodId;

                if (!food) return null;

                const price = Number(food.price || 0);
                const quantity = Number(item.quantity || 0);

                return (
                  <div
                    key={food._id || index}
                    className="flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-medium">{food.name}</p>

                      <p className="text-sm text-gray-500">Qty: {quantity}</p>
                    </div>

                    <p className="shrink-0 font-semibold">
                      ${(price * quantity).toFixed(2)}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="my-6 border-t border-gray-200" />

            {/* Subtotal */}
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

            {/* Delivery */}
            <div className="mt-3 flex justify-between text-gray-600">
              <span>Delivery</span>
              <span>${deliveryFee.toFixed(2)}</span>
            </div>

            {/* Total */}
            <div className="mt-5 flex items-center justify-between border-t border-gray-200 pt-5">
              <span className="text-lg font-bold">Total</span>

              <span className="text-2xl font-bold text-orange-500">
                ${total.toFixed(2)}
              </span>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-orange-500 py-3.5 font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Processing...
                </>
              ) : (
                <>
                  <FiCheck />
                  {paymentMethod === "online"
                    ? "Continue to PayPal"
                    : "Place Order"}
                </>
              )}
            </button>

            <p className="mt-4 text-center text-xs text-gray-400">
              Your order information is securely processed.
            </p>
          </div>
        </div>
      </form>
    </section>
  );
};

export default Checkout;
