import React, { useContext, useEffect, useState } from "react";
import { FiShoppingCart, FiPlus, FiMinus } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";

import { appContext } from "../../Context/AppContext";

const PopularFoods = () => {
  const navigate = useNavigate();

  const { foods, foodsLoading, token, backendUrl, setCartCount } =
    useContext(appContext);

  // =========================
  // Food Quantities
  // =========================
  const [quantities, setQuantities] = useState({});

  // =========================
  // Get Cart
  // =========================
  const getCart = async () => {
    if (!token) return;

    try {
      const { data } = await axios.get(`${backendUrl}api/cart`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (data.success) {
        const newQuantities = {};

        data.cart?.items?.forEach((item) => {
          if (item.foodId) {
            newQuantities[item.foodId._id] = item.quantity;
          }
        });

        setQuantities(newQuantities);

        // Navbar cart count
        const count =
          data.cart?.items?.reduce(
            (sum, item) => sum + Number(item.quantity || 0),
            0,
          ) || 0;

        setCartCount(count);
      }
    } catch (error) {
      console.log("Get Cart Error:", error);
    }
  };

  // =========================
  // Load Cart
  // =========================
  useEffect(() => {
    if (token) {
      getCart();
    } else {
      setQuantities({});
      setCartCount(0);
    }
  }, [token]);

  // =========================
  // Add To Cart
  // =========================
  const addToCart = async (food) => {
    try {
      if (!token) {
        toast.error("Please login first");
        navigate("/login");
        return;
      }

      const currentQuantity = quantities[food._id] || 0;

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
        setQuantities((prev) => ({
          ...prev,
          [food._id]: currentQuantity + 1,
        }));

        updateNavbarCount(data.cart);

        toast.success(`${food.name} added to cart`);
      } else {
        toast.error(data.message || "Failed to add food to cart");
      }
    } catch (error) {
      console.log("Add To Cart Error:", error);

      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  // =========================
  // Update Quantity
  // =========================
  const updateQuantity = async (food, newQuantity) => {
    if (!token) return;

    if (newQuantity < 1) {
      removeFromCart(food);
      return;
    }

    try {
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
        setQuantities((prev) => ({
          ...prev,
          [food._id]: newQuantity,
        }));

        updateNavbarCount(data.cart);
      } else {
        toast.error(data.message || "Failed to update quantity");
      }
    } catch (error) {
      console.log("Update Quantity Error:", error);

      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  // =========================
  // Remove From Cart
  // =========================
  const removeFromCart = async (food) => {
    if (!token) return;

    try {
      const { data } = await axios.delete(`${backendUrl}api/cart/remove`, {
        data: {
          foodId: food._id,
        },
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (data.success) {
        setQuantities((prev) => {
          const updated = { ...prev };
          delete updated[food._id];
          return updated;
        });

        updateNavbarCount(data.cart);

        toast.success(`${food.name} removed from cart`);
      } else {
        toast.error(data.message || "Failed to remove food");
      }
    } catch (error) {
      console.log("Remove Cart Error:", error);

      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  // =========================
  // Update Navbar Count
  // =========================
  const updateNavbarCount = (cart) => {
    const count =
      cart?.items?.reduce((sum, item) => sum + Number(item.quantity || 0), 0) ||
      0;

    setCartCount(count);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-16">
      {/* =========================
          Title
      ========================= */}
      <div data-aos="fade-up" className="mb-10 text-center">
        <p className="font-semibold text-orange-500">Our Menu</p>

        <h2 className="text-3xl font-bold sm:text-4xl">Popular Foods</h2>

        <p className="mt-3 text-gray-500">
          Discover our most popular and delicious meals
        </p>
      </div>

      {/* =========================
          Loading
      ========================= */}
      {foodsLoading && (
        <div className="py-10 text-center">
          <p className="text-gray-500">Loading foods...</p>
        </div>
      )}

      {/* =========================
          No Foods
      ========================= */}
      {!foodsLoading && foods.length === 0 && (
        <div className="py-10 text-center">
          <p className="text-gray-500">No foods available.</p>
        </div>
      )}

      {/* =========================
          Foods
      ========================= */}
      {!foodsLoading && foods.length > 0 && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {foods.slice(0, 4).map((food, index) => {
            const quantity = quantities[food._id] || 0;

            return (
              <div
                key={food._id}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                className="group overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                {/* =========================
                    Image
                ========================= */}
                <div className="relative overflow-hidden">
                  <img
                    src={food.image}
                    alt={food.name}
                    className="h-52 w-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />

                  {/* =========================
                      Cart / Quantity
                  ========================= */}
                  {quantity === 0 ? (
                    /* Add Cart */
                    <button
                      type="button"
                      onClick={() => addToCart(food)}
                      className="absolute bottom-3 right-3 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-orange-500 text-white transition hover:bg-orange-600"
                    >
                      <FiShoppingCart size={20} />
                    </button>
                  ) : (
                    /* =========================
                        Minus + Quantity + Plus
                    ========================= */
                    <div className="absolute bottom-3 right-3 flex items-center gap-2 rounded-full bg-white p-1.5 shadow-lg">
                      {/* Minus */}
                      <button
                        type="button"
                        onClick={() => updateQuantity(food, quantity - 1)}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-gray-100 text-gray-800 transition hover:bg-orange-500 hover:text-white"
                      >
                        <FiMinus size={16} />
                      </button>

                      {/* Quantity */}
                      <span className="w-6 text-center font-bold text-gray-900">
                        {quantity}
                      </span>

                      {/* Plus */}
                      <button
                        type="button"
                        onClick={() => updateQuantity(food, quantity + 1)}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-orange-500 text-white transition hover:bg-orange-600"
                      >
                        <FiPlus size={16} />
                      </button>
                    </div>
                  )}
                </div>

                {/* =========================
                    Content
                ========================= */}
                <div className="p-5">
                  <p className="text-sm font-medium text-orange-500">
                    {food.category}
                  </p>

                  <h3 className="mt-1 text-xl font-bold">{food.name}</h3>

                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-lg font-bold text-orange-600">
                      ${Number(food.price).toFixed(2)}
                    </span>

                    <button
                      type="button"
                      onClick={() => {
                        navigate(`/food/${food._id}`);

                        window.scrollTo(0, 0);
                      }}
                      className="cursor-pointer text-sm font-semibold hover:text-orange-500"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default PopularFoods;
