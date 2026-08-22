import React, { useContext, useEffect, useState } from "react";
import {
  FiMinus,
  FiPlus,
  FiTrash2,
  FiArrowLeft,
  FiX,
  FiShoppingCart,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";

import { appContext } from "../../Context/AppContext";

const Cart = ({ cart: isOpen, setCart: setIsOpen }) => {
  const navigate = useNavigate();

  // =========================
  // Context
  // =========================
  const { token, backendUrl, setCartCount, getCartCount } =
    useContext(appContext);

  // =========================
  // States
  // =========================
  const [cartData, setCartData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  // =========================
  // Update Cart Count
  // =========================
  const updateCartCount = (cart) => {
    const items = cart?.items || [];

    const count = items.reduce(
      (sum, item) => sum + Number(item.quantity || 0),
      0,
    );

    setCartCount(count);
  };

  // =========================
  // Get Cart
  // =========================
  const getCart = async () => {
    if (!token) {
      setCartData(null);
      setCartCount(0);
      return;
    }

    try {
      setLoading(true);

      const { data } = await axios.get(`${backendUrl}api/cart`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (data.success) {
        setCartData(data.cart);

        updateCartCount(data.cart);
      } else {
        setCartData(null);
        setCartCount(0);

        toast.error(data.message || "Failed to get cart");
      }
    } catch (error) {
      console.error("Get Cart Error:", error);

      setCartData(null);
      setCartCount(0);

      toast.error(error.response?.data?.message || "Failed to load cart");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // Update Quantity
  // =========================
  const updateQuantity = async (foodId, quantity) => {
    if (!token) {
      navigate("/login");
      return;
    }

    if (!foodId) return;

    if (quantity < 1) {
      return;
    }

    try {
      setActionLoading(true);

      const { data } = await axios.put(
        `${backendUrl}api/cart/update`,
        {
          foodId,
          quantity: Number(quantity),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (data.success) {
        setCartData(data.cart);

        updateCartCount(data.cart);
      } else {
        toast.error(data.message || "Failed to update cart");
      }
    } catch (error) {
      console.error("Update Cart Error:", error);

      toast.error(error.response?.data?.message || "Failed to update cart");
    } finally {
      setActionLoading(false);
    }
  };

  // =========================
  // Remove Food
  // =========================
  const removeFromCart = async (foodId) => {
    if (!token) {
      navigate("/login");
      return;
    }

    if (!foodId) return;

    try {
      setActionLoading(true);

      const { data } = await axios.delete(`${backendUrl}api/cart/remove`, {
        data: {
          foodId,
        },
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (data.success) {
        setCartData(data.cart);

        updateCartCount(data.cart);

        toast.success("Food removed from cart");
      } else {
        toast.error(data.message || "Failed to remove food");
      }
    } catch (error) {
      console.error("Remove Cart Error:", error);

      toast.error(error.response?.data?.message || "Failed to remove food");
    } finally {
      setActionLoading(false);
    }
  };

  // =========================
  // Get Cart When Token Changes
  // =========================
  useEffect(() => {
    if (token) {
      getCart();
    } else {
      setCartData(null);
      setCartCount(0);
    }
  }, [token]);

  // =========================
  // Refresh Cart When Open
  // =========================
  useEffect(() => {
    if (isOpen && token) {
      getCart();
    }
  }, [isOpen]);

  // =========================
  // Close Cart
  // =========================
  const closeCart = () => {
    setIsOpen(false);
  };

  // =========================
  // Go Login
  // =========================
  const goToLogin = () => {
    closeCart();

    navigate("/login");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =========================
  // Go Menu
  // =========================
  const goToMenu = () => {
    closeCart();

    navigate("/menu");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =========================
  // Go Checkout
  // =========================
  const goToCheckout = () => {
    if (!token) {
      goToLogin();
      return;
    }

    if (!items.length) {
      toast.error("Your cart is empty");
      return;
    }

    closeCart();

    navigate("/checkout");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =========================
  // Cart Items
  // =========================
  const items = cartData?.items || [];

  // =========================
  // Cart Count
  // =========================
  const cartCount = items.reduce(
    (sum, item) => sum + Number(item.quantity || 0),
    0,
  );

  // =========================
  // Subtotal
  // =========================
  const subtotal = items.reduce((sum, item) => {
    const food = item.foodId;

    if (!food) {
      return sum;
    }

    const price = Number(food.price || 0);
    const quantity = Number(item.quantity || 0);

    return sum + price * quantity;
  }, 0);

  // =========================
  // Delivery
  // =========================
  const deliveryFee = subtotal > 0 ? 5 : 0;

  // =========================
  // Total
  // =========================
  const total = subtotal + deliveryFee;

  // =========================
  // Render
  // =========================
  return (
    <>
      {/* =========================
          Overlay
      ========================= */}
      <div
        onClick={closeCart}
        className={`
          fixed inset-0 z-40
          bg-black/50
          transition-opacity duration-300
          ${
            isOpen
              ? "visible opacity-100"
              : "pointer-events-none invisible opacity-0"
          }
        `}
      />

      {/* =========================
          Cart Drawer
      ========================= */}
      <div
        className={`
          fixed right-0 top-0 z-50
          flex h-full w-full flex-col
          bg-white shadow-2xl
          transition-transform duration-300
          ease-in-out
          sm:w-[430px]
          ${isOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        {/* =========================
            Header
        ========================= */}
        <div className="flex items-center justify-between border-b px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100">
              <FiShoppingCart className="text-2xl text-orange-500" />
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-900">Your Cart</h2>

              {token && (
                <p className="text-sm text-gray-500">
                  {cartCount} {cartCount === 1 ? "item" : "items"}
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={closeCart}
            className="
              flex h-10 w-10
              cursor-pointer
              items-center justify-center
              rounded-full
              text-gray-500
              transition
              hover:bg-gray-100
              hover:text-red-500
            "
            aria-label="Close Cart"
          >
            <FiX size={24} />
          </button>
        </div>

        {/* =========================
            Not Logged In
        ========================= */}
        {!token ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gray-100">
              <FiShoppingCart className="text-5xl text-gray-300" />
            </div>

            <h3 className="mt-5 text-2xl font-bold text-gray-900">
              Please Login
            </h3>

            <p className="mt-2 max-w-sm text-gray-500">
              You need to login to see your cart and place an order.
            </p>

            <button
              type="button"
              onClick={goToLogin}
              className="
                mt-6
                cursor-pointer
                rounded-xl
                bg-orange-500
                px-8
                py-3
                font-semibold
                text-white
                transition
                hover:bg-orange-600
              "
            >
              Login
            </button>
          </div>
        ) : loading ? (
          /* =========================
              Loading
          ========================= */
          <div className="flex flex-1 items-center justify-center">
            <div className="text-center">
              <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-orange-500" />

              <p className="mt-4 text-gray-500">Loading cart...</p>
            </div>
          </div>
        ) : items.length === 0 ? (
          /* =========================
              Empty Cart
          ========================= */
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <div className="flex h-28 w-28 items-center justify-center rounded-full bg-gray-100">
              <FiShoppingCart className="text-6xl text-gray-300" />
            </div>

            <h3 className="mt-5 text-2xl font-bold text-gray-900">
              Your Cart is Empty
            </h3>

            <p className="mt-2 text-gray-500">
              Add some delicious food to your cart.
            </p>

            <button
              type="button"
              onClick={goToMenu}
              className="
                mt-6
                flex
                cursor-pointer
                items-center
                gap-2
                rounded-xl
                bg-orange-500
                px-7
                py-3
                font-semibold
                text-white
                transition
                hover:bg-orange-600
              "
            >
              <FiArrowLeft />
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            {/* =========================
                Cart Items
            ========================= */}
            <div className="flex-1 space-y-4 overflow-y-auto px-4 py-5">
              {items.map((item, index) => {
                const food = item.foodId;

                if (!food) {
                  return null;
                }

                const price = Number(food.price || 0);

                const quantity = Number(item.quantity || 0);

                const itemTotal = price * quantity;

                return (
                  <div
                    key={item._id || food._id || index}
                    className="
                      rounded-2xl
                      border
                      border-gray-200
                      p-3
                      transition
                      hover:border-orange-200
                    "
                  >
                    <div className="flex gap-3">
                      {/* =========================
                          Image
                      ========================= */}
                      <img
                        src={food.image}
                        alt={food.name}
                        className="
                          h-24
                          w-24
                          flex-shrink-0
                          rounded-xl
                          object-cover
                        "
                      />

                      {/* =========================
                          Content
                      ========================= */}
                      <div className="min-w-0 flex-1">
                        {/* Name + Delete */}
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            {food.category && (
                              <p className="text-xs font-medium text-orange-500">
                                {food.category}
                              </p>
                            )}

                            <h3 className="mt-1 truncate font-bold text-gray-900">
                              {food.name}
                            </h3>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeFromCart(food._id)}
                            disabled={actionLoading}
                            className="
                              flex-shrink-0
                              cursor-pointer
                              text-gray-400
                              transition
                              hover:text-red-500
                              disabled:cursor-not-allowed
                              disabled:opacity-40
                            "
                            aria-label="Remove Food"
                          >
                            <FiTrash2 size={19} />
                          </button>
                        </div>

                        {/* Price */}
                        <p className="mt-2 font-bold text-orange-500">
                          ${price.toFixed(2)}
                        </p>

                        {/* Quantity */}
                        <div className="mt-3 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2">
                            {/* Minus */}
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(food._id, quantity - 1)
                              }
                              disabled={quantity <= 1 || actionLoading}
                              className="
                                flex h-8 w-8
                                cursor-pointer
                                items-center justify-center
                                rounded-lg
                                border
                                border-gray-300
                                transition
                                hover:border-orange-500
                                hover:text-orange-500
                                disabled:cursor-not-allowed
                                disabled:opacity-40
                              "
                              aria-label="Decrease Quantity"
                            >
                              <FiMinus size={15} />
                            </button>

                            {/* Quantity */}
                            <span className="w-7 text-center font-semibold">
                              {quantity}
                            </span>

                            {/* Plus */}
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(food._id, quantity + 1)
                              }
                              disabled={actionLoading}
                              className="
                                flex h-8 w-8
                                cursor-pointer
                                items-center justify-center
                                rounded-lg
                                bg-orange-500
                                text-white
                                transition
                                hover:bg-orange-600
                                disabled:cursor-not-allowed
                                disabled:opacity-50
                              "
                              aria-label="Increase Quantity"
                            >
                              <FiPlus size={15} />
                            </button>
                          </div>

                          {/* Item Total */}
                          <p className="shrink-0 font-bold text-gray-900">
                            ${itemTotal.toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* =========================
                Bottom Summary
            ========================= */}
            <div className="border-t bg-white px-5 py-5">
              {/* Subtotal */}
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>

                <span>${subtotal.toFixed(2)}</span>
              </div>

              {/* Delivery */}
              <div className="mt-2 flex justify-between text-gray-600">
                <span>Delivery</span>

                <span>${deliveryFee.toFixed(2)}</span>
              </div>

              {/* Total */}
              <div className="mt-4 flex justify-between border-t border-gray-200 pt-4">
                <span className="text-lg font-bold text-gray-900">Total</span>

                <span className="text-xl font-bold text-orange-500">
                  ${total.toFixed(2)}
                </span>
              </div>

              {/* Checkout */}
              <button
                type="button"
                onClick={goToCheckout}
                disabled={actionLoading}
                className="
                  mt-5
                  w-full
                  cursor-pointer
                  rounded-xl
                  bg-orange-500
                  py-3.5
                  font-semibold
                  text-white
                  transition
                  hover:bg-orange-600
                  disabled:cursor-not-allowed
                  disabled:opacity-50
                "
              >
                Proceed to Checkout
              </button>

              {/* Continue Shopping */}
              <button
                type="button"
                onClick={goToMenu}
                className="
                  mt-3
                  flex
                  w-full
                  cursor-pointer
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  border
                  border-gray-300
                  py-3
                  font-semibold
                  text-gray-700
                  transition
                  hover:border-orange-500
                  hover:text-orange-500
                "
              >
                <FiArrowLeft />
                Continue Shopping
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default Cart;
