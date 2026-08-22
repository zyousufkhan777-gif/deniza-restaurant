import React from "react";
import { useNavigate } from "react-router-dom";

const Categories = () => {

    const navigate = useNavigate('')

  const categories = [
    {
      name: "Burgers",
      icon: "🍔",
    },
    {
      name: "Pizza",
      icon: "🍕",
    },
    {
      name: "Chicken",
      icon: "🍗",
    },
    {
      name: "Salad",
      icon: "🥗",
    },
    {
      name: "Pasta",
      icon: "🍝",
    },
    {
      name: "Desserts",
      icon: "🍰",
    },
    {
      name: "Drinks",
      icon: "🥤",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      {/* Title */}
      <div data-aos="fade-up" className="text-center mb-10">
        <p className="text-orange-500 font-semibold">Explore</p>

        <h2 className="text-3xl sm:text-4xl font-bold">Browse Categories</h2>

        <p className="text-gray-500 mt-3">Choose your favorite food category</p>
      </div>

      {/* Categories */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-5">
        {categories.map((category, index) => (
          <div
          onClick={() => navigate(`/menu/${category.name}`)}
            key={category.name}
            data-aos="fade-up"
            data-aos-delay={index * 100}
            className="
              group
              cursor-pointer
              flex flex-col items-center justify-center
              gap-3
              p-5
              bg-white
              rounded-2xl
              shadow-md
              transition-all duration-300
              hover:-translate-y-2
              hover:shadow-xl
            "
          >
            {/* Icon */}
            <div className="text-5xl transition-transform duration-300 group-hover:scale-110">
              {category.icon}
            </div>

            {/* Name */}
            <h3 className="font-semibold transition-colors duration-300 group-hover:text-orange-500">
              {category.name}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Categories;
