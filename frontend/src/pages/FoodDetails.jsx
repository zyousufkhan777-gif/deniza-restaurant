import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  FiStar,
  FiShoppingCart,
  FiArrowLeft,
  FiPlus,
  FiMinus,
  FiTrash2,
} from "react-icons/fi";
import { toast } from "react-toastify";
import axios from "axios";

import { appContext } from "../Context/AppContext";

const FoodDetails = () => {
  const { foodId } = useParams();
  const navigate = useNavigate();

  // =========================
  // Context
  // =========================
  const { backendUrl, token, setCartCount } = useContext(appContext);

  // =========================
  // States
  // =========================
  const [food, setFood] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cartLoading, setCartLoading] = useState(false);
  const [quantity, setQuantity] = useState(0);

  // =========================
  // Update Navbar Cart Count
  // =========================
  const updateNavbarCount = (cart) => {
    const count =
      cart?.items?.reduce((sum, item) => sum + Number(item.quantity || 0), 0) ||
      0;

    setCartCount(count);
  };

  // =========================
  // Get Food By ID
  // =========================
  const getFoodById = async () => {
    try {
      setLoading(true);

      const { data } = await axios.get(`${backendUrl}api/food/${foodId}`);

      if (data.success) {
        setFood(data.food);
      } else {
        toast.error(data.message || "Food not found");
      }
    } catch (error) {
      console.log("Get Food By ID Error:", error);

      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // Get Current Cart
  // =========================
  const getCart = async () => {
    if (!token) {
      setQuantity(0);
      return;
    }

    try {
      const { data } = await axios.get(`${backendUrl}api/cart`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (data.success) {
        const currentItem = data.cart?.items?.find(
          (item) => item.foodId?._id === foodId,
        );

        setQuantity(currentItem ? Number(currentItem.quantity) : 0);

        updateNavbarCount(data.cart);
      }
    } catch (error) {
      console.log("Get Cart Error:", error);
    }
  };

  // =========================
  // Load Food
  // =========================
  useEffect(() => {
    if (foodId) {
      getFoodById();
    }
  }, [foodId]);

  // =========================
  // Load Cart
  // =========================
  useEffect(() => {
    if (foodId) {
      getCart();
    }
  }, [foodId, token]);

  // =========================
  // Add To Cart
  // =========================
  const addToCart = async () => {
    if (!token) {
      toast.error("Please login first");

      navigate("/login");

      return;
    }

    try {
      setCartLoading(true);

      const { data } = await axios.post(
        `${backendUrl}api/cart/add`,
        {
          foodId: food._id,
          quantity: 1,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (data.success) {
        const newQuantity = quantity + 1;

        setQuantity(newQuantity);

        updateNavbarCount(data.cart);

        toast.success(`${food.name} added to cart`);
      } else {
        toast.error(data.message || "Failed to add food to cart");
      }
    } catch (error) {
      console.log("Add To Cart Error:", error);

      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setCartLoading(false);
    }
  };

  // =========================
  // Update Quantity
  // =========================
  const updateQuantity = async (newQuantity) => {
    if (!token) {
      navigate("/login");
      return;
    }

    if (newQuantity < 1) {
      await removeFromCart();
      return;
    }

    try {
      setCartLoading(true);

      const { data } = await axios.put(
        `${backendUrl}api/cart/update`,
        {
          foodId: food._id,
          quantity: newQuantity,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (data.success) {
        setQuantity(newQuantity);

        updateNavbarCount(data.cart);
      } else {
        toast.error(data.message || "Failed to update cart");
      }
    } catch (error) {
      console.log("Update Cart Error:", error);

      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setCartLoading(false);
    }
  };

  // =========================
  // Remove From Cart
  // =========================
  const removeFromCart = async () => {
    if (!token) return;

    try {
      setCartLoading(true);

      const { data } = await axios.delete(`${backendUrl}api/cart/remove`, {
        data: {
          foodId: food._id,
        },
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (data.success) {
        setQuantity(0);

        updateNavbarCount(data.cart);

        toast.success(`${food.name} removed from cart`);
      } else {
        toast.error(data.message || "Failed to remove food");
      }
    } catch (error) {
      console.log("Remove Cart Error:", error);

      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setCartLoading(false);
    }
  };

  // =========================
  // Loading
  // =========================
  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-orange-500" />

          <p className="mt-4 text-lg text-gray-500">Loading food...</p>
        </div>
      </div>
    );
  }

  // =========================
  // Food Not Found
  // =========================
  if (!food) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4">
        <h1 className="text-3xl font-bold">Food Not Found</h1>

        <button
          type="button"
          onClick={() => navigate("/menu")}
          className="mt-5 cursor-pointer rounded-xl bg-orange-500 px-5 py-3 text-white transition hover:bg-orange-600"
        >
          Back to Menu
        </button>
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-16">
      {/* =========================
          Back
      ========================= */}
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="mb-8 flex cursor-pointer items-center gap-2 text-gray-600 transition-colors hover:text-orange-500"
      >
        <FiArrowLeft />
        Back
      </button>

      {/* =========================
          Details
      ========================= */}
      <div
        data-aos="fade-up"
        className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16"
      >
        {/* =========================
            Image
        ========================= */}
        <div className="overflow-hidden rounded-3xl shadow-lg">
          <img
            src={food.image}
            alt={food.name}
            className="h-[350px] w-full object-cover sm:h-[450px]"
          />
        </div>

        {/* =========================
            Content
        ========================= */}
        <div>
          {/* Category */}
          <span className="inline-block rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-600">
            {food.category}
          </span>

          {/* Name */}
          <h1 className="mt-4 text-4xl font-bold sm:text-5xl">{food.name}</h1>

          {/* Rating */}
          <div className="mt-5 flex items-center gap-2">
            <FiStar className="fill-orange-500 text-orange-500" />

            <span className="font-semibold">{food.rating || "4.8"}</span>

            <span className="text-gray-400">• Popular</span>
          </div>

          {/* Description */}
          <p className="mt-6 leading-7 text-gray-600">{food.description}</p>

          {/* Price */}
          <p className="mt-6 text-3xl font-bold text-orange-500">
            ${Number(food.price).toFixed(2)}
          </p>

          {/* =========================
              Cart Controls
          ========================= */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            {quantity === 0 ? (
              /* Add To Cart */
              <button
                type="button"
                onClick={addToCart}
                disabled={cartLoading}
                className="flex cursor-pointer items-center gap-2 rounded-xl bg-orange-500 px-6 py-3 font-semibold text-white transition-colors hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <FiShoppingCart />

                {cartLoading ? "Adding..." : "Add to Cart"}
              </button>
            ) : (
              /* =========================
                  Quantity Controls
              ========================= */
              <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-2 shadow-sm">
                {/* Minus */}
                <button
                  type="button"
                  onClick={() => updateQuantity(quantity - 1)}
                  disabled={cartLoading}
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-gray-300 text-gray-700 transition hover:border-orange-500 hover:text-orange-500 disabled:cursor-not-allowed disabled:opacity-50"
                  aria-label="Decrease Quantity"
                >
                  <FiMinus />
                </button>

                {/* Quantity */}
                <span className="w-10 text-center text-lg font-bold">
                  {quantity}
                </span>

                {/* Plus */}
                <button
                  type="button"
                  onClick={() => updateQuantity(quantity + 1)}
                  disabled={cartLoading}
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg bg-orange-500 text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
                  aria-label="Increase Quantity"
                >
                  <FiPlus />
                </button>
              </div>
            )}

            {/* Remove */}
            {quantity > 0 && (
              <button
                type="button"
                onClick={removeFromCart}
                disabled={cartLoading}
                className="flex cursor-pointer items-center gap-2 rounded-xl border border-red-200 px-5 py-3 font-semibold text-red-500 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <FiTrash2 />
                Remove
              </button>
            )}

            {/* Continue Shopping */}
            <button
              type="button"
              onClick={() => navigate("/menu")}
              className="cursor-pointer rounded-xl border border-gray-300 px-6 py-3 font-semibold transition-colors hover:border-orange-500 hover:text-orange-500"
            >
              Continue Shopping
            </button>
          </div>

          {/* Quantity Info */}
          {quantity > 0 && (
            <p className="mt-4 text-sm text-gray-500">
              {quantity} {quantity === 1 ? "item" : "items"} in your cart
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default FoodDetails;
