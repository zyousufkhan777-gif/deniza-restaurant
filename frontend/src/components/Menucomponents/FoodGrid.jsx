import React, { useContext, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";

import FoodCard from "./FoodCard";
import { appContext } from "../../Context/AppContext";

const FoodGrid = ({ category }) => {
  const navigate = useNavigate();

  // =========================
  // Search Params
  // =========================
  const [searchParams] = useSearchParams();

  const search = searchParams.get("search") || "";

  // =========================
  // Context
  // =========================
  const { foods, foodsLoading, token, backendUrl, setCartCount } =
    useContext(appContext);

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
  // Add To Cart
  // =========================
  const addToCart = async (food) => {
    if (!token) {
      toast.error("Please login first");

      navigate("/login");

      window.scrollTo(0, 0);

      return;
    }

    try {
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
  // Filter Foods
  // =========================
  const filteredFoods = useMemo(() => {
    let result = foods || [];

    // Category filter
    if (category) {
      result = result.filter(
        (food) => food.category?.toLowerCase() === category.toLowerCase(),
      );
    }

    // Search filter
    if (search.trim()) {
      const searchText = search.trim().toLowerCase();

      result = result.filter((food) => {
        const name = food.name?.toLowerCase() || "";

        const description = food.description?.toLowerCase() || "";

        const foodCategory = food.category?.toLowerCase() || "";

        return (
          name.includes(searchText) ||
          description.includes(searchText) ||
          foodCategory.includes(searchText)
        );
      });
    }

    return result;
  }, [foods, category, search]);

  // =========================
  // Loading
  // =========================
  if (foodsLoading) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="flex min-h-[300px] items-center justify-center">
          <div className="text-center">
            <div
              className="
                mx-auto
                h-10
                w-10
                animate-spin
                rounded-full
                border-4
                border-gray-200
                border-t-orange-500
              "
            />

            <p className="mt-4 text-gray-500">Loading foods...</p>
          </div>
        </div>
      </section>
    );
  }

  // =========================
  // Render
  // =========================
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      {/* =========================
          Header
      ========================= */}
      <div data-aos="fade-up" className="mb-8">
        <p className="font-semibold text-orange-500">Our Menu</p>

        <h2 className="text-3xl font-bold sm:text-4xl">
          {search
            ? `Search Results for "${search}"`
            : category
              ? category
              : "Popular Foods"}
        </h2>

        <p className="mt-2 text-gray-500">
          {search
            ? `Showing foods matching "${search}".`
            : "Discover our most delicious and popular dishes."}
        </p>
      </div>

      {/* =========================
          No Foods
      ========================= */}
      {filteredFoods.length === 0 ? (
        <div className="rounded-2xl bg-white py-12 text-center shadow-sm">
          <p className="text-lg font-semibold text-gray-700">No foods found.</p>

          {search && (
            <p className="mt-2 text-sm text-gray-500">
              Try searching for another food.
            </p>
          )}
        </div>
      ) : (
        /* =========================
            Food Grid
        ========================= */
        <div
          className="
            grid
            grid-cols-1
            gap-6
            sm:grid-cols-2
            lg:grid-cols-3
            xl:grid-cols-4
          "
        >
          {filteredFoods.map((food, index) => (
            <div key={food._id} data-aos="fade-up" data-aos-delay={index * 100}>
              <FoodCard food={food} onAddToCart={addToCart} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default FoodGrid;
