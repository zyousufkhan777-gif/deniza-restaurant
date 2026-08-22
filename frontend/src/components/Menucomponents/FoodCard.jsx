import React, { useContext, useEffect, useState } from "react";
import {
  FiShoppingCart,
  FiStar,
  FiPlus,
  FiMinus,
  FiTrash2,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";

import { appContext } from "../../Context/AppContext";

const FoodCard = ({ food, onAddToCart }) => {
  const navigate = useNavigate();

  const { token, backendUrl, setCartCount } = useContext(appContext);

  const [quantity, setQuantity] = useState(0);
  const [loading, setLoading] = useState(false);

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
  // Get Cart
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
          (item) => item.foodId?._id === food._id,
        );

        setQuantity(currentItem ? Number(currentItem.quantity) : 0);

        updateNavbarCount(data.cart);
      }
    } catch (error) {
      console.log("Get Cart Error:", error);
    }
  };

  // =========================
  // Load Cart
  // =========================
  useEffect(() => {
    getCart();
  }, [token, food._id]);

  // =========================
  // Add To Cart
  // =========================
  const addToCart = async () => {
    if (!token) {
      toast.error("Please login first");

      navigate("/login");

      window.scrollTo(0, 0);

      return;
    }

    try {
      setLoading(true);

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
        setQuantity((prev) => prev + 1);

        updateNavbarCount(data.cart);

        toast.success(`${food.name} added to cart`);
      } else {
        toast.error(data.message || "Failed to add food");
      }
    } catch (error) {
      console.log("Add To Cart Error:", error);

      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // Update Quantity
  // =========================
  const updateQuantity = async (newQuantity) => {
    if (!token) return;

    if (newQuantity < 1) {
      await removeFromCart();
      return;
    }

    try {
      setLoading(true);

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
        toast.error(data.message || "Failed to update quantity");
      }
    } catch (error) {
      console.log("Update Quantity Error:", error);

      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // Remove From Cart
  // =========================
  const removeFromCart = async () => {
    if (!token) return;

    try {
      setLoading(true);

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
      } else {
        toast.error(data.message || "Failed to remove food");
      }
    } catch (error) {
      console.log("Remove Cart Error:", error);

      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // View Details
  // =========================
  const handleViewDetails = () => {
    navigate(`/food/${food._id}`);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div
      data-aos="fade-up"
      className="
        group
        overflow-hidden
        rounded-2xl
        bg-white
        shadow-md
        transition-all
        duration-300
        hover:-translate-y-2
        hover:shadow-xl
      "
    >
      {/* =========================
          Image
      ========================= */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={food.image}
          alt={food.name}
          className="
            h-full
            w-full
            object-cover
            transition-transform
            duration-500
            group-hover:scale-110
          "
        />

        {/* Category */}
        {food.category && (
          <span
            className="
              absolute
              left-3
              top-3
              rounded-full
              bg-white/90
              px-3
              py-1
              text-xs
              font-semibold
              text-gray-800
              shadow-sm
            "
          >
            {food.category}
          </span>
        )}

        {/* =========================
            Cart Controls
        ========================= */}
        {quantity === 0 ? (
          <button
            type="button"
            onClick={addToCart}
            disabled={loading}
            className="
              absolute
              bottom-3
              right-3
              flex
              h-11
              w-11
              cursor-pointer
              items-center
              justify-center
              rounded-full
              bg-orange-500
              text-white
              shadow-md
              transition-all
              duration-200
              hover:scale-110
              hover:bg-orange-600
              disabled:cursor-not-allowed
              disabled:opacity-50
            "
          >
            <FiShoppingCart size={19} />
          </button>
        ) : (
          <div
            className="
              absolute
              bottom-3
              right-3
              flex
              items-center
              gap-2
              rounded-xl
              bg-white
              p-2
              shadow-lg
            "
          >
            {/* Minus */}
            <button
              type="button"
              onClick={() => updateQuantity(quantity - 1)}
              disabled={loading}
              className="
                flex
                h-8
                w-8
                cursor-pointer
                items-center
                justify-center
                rounded-lg
                border
                border-gray-300
                text-gray-700
                transition
                hover:border-orange-500
                hover:text-orange-500
                disabled:cursor-not-allowed
                disabled:opacity-50
              "
            >
              <FiMinus size={15} />
            </button>

            {/* Quantity */}
            <span className="w-6 text-center font-bold text-gray-900">
              {quantity}
            </span>

            {/* Plus */}
            <button
              type="button"
              onClick={() => updateQuantity(quantity + 1)}
              disabled={loading}
              className="
                flex
                h-8
                w-8
                cursor-pointer
                items-center
                justify-center
                rounded-lg
                bg-orange-500
                text-white
                transition
                hover:bg-orange-600
                disabled:cursor-not-allowed
                disabled:opacity-50
              "
            >
              <FiPlus size={15} />
            </button>
          </div>
        )}
      </div>

      {/* =========================
          Content
      ========================= */}
      <div className="p-5">
        {/* Name */}
        <h3
          className="
            line-clamp-1
            text-lg
            font-bold
            text-gray-900
            transition-colors
            group-hover:text-orange-500
          "
        >
          {food.name}
        </h3>

        {/* Rating */}
        <div className="mt-2 flex items-center gap-2">
          <div className="flex items-center gap-1 text-orange-500">
            <FiStar className="fill-orange-500" size={17} />

            <span className="font-medium">{food.rating || "4.8"}</span>
          </div>

          <span className="text-sm text-gray-400">• Popular</span>
        </div>

        {/* Price + Details */}
        <div className="mt-5 flex items-center justify-between gap-3">
          <span className="text-xl font-bold text-gray-900">
            ${Number(food.price || 0).toFixed(2)}
          </span>

          <button
            type="button"
            onClick={handleViewDetails}
            className="
              cursor-pointer
              text-sm
              font-semibold
              text-orange-500
              transition-colors
              hover:text-orange-600
            "
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
