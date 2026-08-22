import React, { useContext, useState } from "react";
import { IoFilterOutline } from "react-icons/io5";
import { FaChevronDown } from "react-icons/fa";
import { toast } from "react-toastify";
import axios from "axios";

import { appContext } from "../../Context/AppContext";

const FoodFilter = () => {
  const { backendUrl, setFoods, setFoodsLoading, getFoods } =
    useContext(appContext);

  const [showFilter, setShowFilter] = useState(false);

  const [price, setPrice] = useState("All");
  const [dietary, setDietary] = useState("All");
  const [sort, setSort] = useState("Popular");

  // =========================
  // Apply Filter
  // =========================
  const handleFilter = async (e) => {
    e.preventDefault();

    try {
      setFoodsLoading(true);

      const params = {};

      // Price
      if (price !== "All") {
        params.price = price;
      }

      // Dietary
      if (dietary !== "All") {
        params.dietary = dietary;
      }

      // Sort
      if (sort !== "Popular") {
        params.sortBy = sort;
      }

      const { data } = await axios.get(`${backendUrl}api/food/filter`, {
        params,
      });

      if (data.success) {
        setFoods(data.foods || []);

        toast.success(`${data.foods?.length || 0} foods found`);

        // Close filter on mobile
        setShowFilter(false);
      } else {
        setFoods([]);

        toast.error(data.message || "Failed to filter foods");
      }
    } catch (error) {
      console.error("Filter Foods Error:", error);

      setFoods([]);

      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setFoodsLoading(false);
    }
  };

  // =========================
  // Reset Filter
  // =========================
  const resetFilter = async () => {
    try {
      setPrice("All");
      setDietary("All");
      setSort("Popular");

      setFoodsLoading(true);

      await getFoods();

      setShowFilter(false);

      toast.success("Filters reset");
    } catch (error) {
      console.error("Reset Filter Error:", error);

      toast.error("Failed to reset filters");
    } finally {
      setFoodsLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      {/* =========================
          Header
      ========================= */}
      <div
        data-aos="fade-up"
        className="flex items-center justify-between gap-4"
      >
        <div>
          <p className="font-semibold text-orange-500">Filter</p>

          <h2 className="text-2xl font-bold sm:text-3xl">Find Your Food</h2>

          <p className="mt-2 text-gray-500">
            Filter and sort foods to find what you like.
          </p>
        </div>

        {/* Mobile Filter Button */}
        <button
          type="button"
          onClick={() => setShowFilter((prev) => !prev)}
          className="
            flex
            cursor-pointer
            items-center
            gap-2
            rounded-xl
            border
            border-gray-200
            px-4
            py-2
            transition-all
            hover:border-orange-500
            hover:text-orange-500
            md:hidden
          "
        >
          <IoFilterOutline className="text-xl" />
          Filter
        </button>
      </div>

      {/* =========================
          Filter Form
      ========================= */}
      <form
        onSubmit={handleFilter}
        className={`
          mt-6
          grid
          grid-cols-1
          gap-4
          sm:grid-cols-2
          md:grid-cols-3
          ${showFilter ? "grid" : "hidden md:grid"}
        `}
      >
        {/* =========================
            Price
        ========================= */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-600">
            Price
          </label>

          <div className="relative">
            <select
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="
                w-full
                cursor-pointer
                appearance-none
                rounded-xl
                border
                border-gray-200
                bg-white
                px-4
                py-3
                pr-10
                outline-none
                transition-colors
                focus:border-orange-500
              "
            >
              <option value="All">All Prices</option>

              <option value="low">$0 - $10</option>

              <option value="medium">$10 - $20</option>

              <option value="high">$20+</option>
            </select>

            <FaChevronDown
              className="
                pointer-events-none
                absolute
                right-4
                top-1/2
                -translate-y-1/2
                text-sm
                text-gray-400
              "
            />
          </div>
        </div>

        {/* =========================
            Dietary
        ========================= */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-600">
            Dietary
          </label>

          <div className="relative">
            <select
              value={dietary}
              onChange={(e) => setDietary(e.target.value)}
              className="
                w-full
                cursor-pointer
                appearance-none
                rounded-xl
                border
                border-gray-200
                bg-white
                px-4
                py-3
                pr-10
                outline-none
                transition-colors
                focus:border-orange-500
              "
            >
              <option value="All">All</option>

              <option value="Vegetarian">Vegetarian</option>

              <option value="Vegan">Vegan</option>

              <option value="Halal">Halal</option>
            </select>

            <FaChevronDown
              className="
                pointer-events-none
                absolute
                right-4
                top-1/2
                -translate-y-1/2
                text-sm
                text-gray-400
              "
            />
          </div>
        </div>

        {/* =========================
            Sort
        ========================= */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-600">
            Sort By
          </label>

          <div className="relative">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="
                w-full
                cursor-pointer
                appearance-none
                rounded-xl
                border
                border-gray-200
                bg-white
                px-4
                py-3
                pr-10
                outline-none
                transition-colors
                focus:border-orange-500
              "
            >
              <option value="Popular">Most Popular</option>

              <option value="PriceLow">Price: Low to High</option>

              <option value="PriceHigh">Price: High to Low</option>

              <option value="Rating">Highest Rated</option>
            </select>

            <FaChevronDown
              className="
                pointer-events-none
                absolute
                right-4
                top-1/2
                -translate-y-1/2
                text-sm
                text-gray-400
              "
            />
          </div>
        </div>

        {/* =========================
            Buttons
        ========================= */}
        <div
          className="
            flex
            flex-wrap
            justify-end
            gap-3
            pt-2
            sm:col-span-2
            md:col-span-3
          "
        >
          {/* Reset */}
          <button
            type="button"
            onClick={resetFilter}
            className="
              cursor-pointer
              rounded-xl
              border
              border-gray-200
              px-5
              py-3
              text-gray-600
              transition-all
              hover:border-gray-400
            "
          >
            Reset
          </button>

          {/* Apply */}
          <button
            type="submit"
            className="
              cursor-pointer
              rounded-xl
              bg-orange-500
              px-6
              py-3
              font-medium
              text-white
              transition-all
              hover:bg-orange-600
              hover:shadow-md
            "
          >
            Apply Filter
          </button>
        </div>
      </form>
    </section>
  );
};

export default FoodFilter;
