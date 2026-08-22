import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const CategoryFilter = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const navigate = useNavigate();

  const categories = [
    "All",
    "Burgers",
    "Pizza",
    "Chicken",
    "Salad",
    "Pasta",
    "Desserts",
    "Drinks",
  ];

  const handleCategoryClick = (category) => {
    setActiveCategory(category);

    if (category === "All") {
      navigate("/menu");
    } else {
      navigate(`/menu/${category}`);
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      {/* Header */}
      <div data-aos="fade-up" className="mb-5">
        <p className="text-orange-500 font-semibold">Categories</p>

        <h2 className="text-2xl sm:text-3xl font-bold mt-1">
          Choose Your Favorite
        </h2>
      </div>

      {/* Categories */}
      <div data-aos="fade-up" className="flex gap-3 overflow-x-auto pb-3">
        {categories.map((category) => {
          const isActive = activeCategory === category;

          return (
            <button
              key={category}
              onClick={() => handleCategoryClick(category)}
              className={`
                shrink-0
                px-5
                py-3
                rounded-full
                font-medium
                border
                transition-all
                duration-300
                ${
                  isActive
                    ? "bg-orange-500 text-white border-orange-500 shadow-md"
                    : "bg-white text-gray-700 border-gray-200 hover:border-orange-500 hover:text-orange-500 hover:shadow-md"
                }
              `}
            >
              {category}
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default CategoryFilter;
