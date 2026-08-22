import React from "react";
import sandiwach from "../../assets/sandiwach.png";

const MenuHero = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 lg:py-12">
        
      <div
        data-aos="fade-up"
        className="
          relative overflow-hidden rounded-3xl
          min-h-[320px] lg:min-h-[400px]
          bg-gray-900
          flex items-center
        "
      >
        {/* Background Image */}
        <div className="absolute inset-0 ">
          <img
            src={sandiwach}
            alt="Delicious sandwich"
            className="w-full h-full object-cover"
          />

          {/* Image Overlay */}
          <div className="absolute inset-0 bg-black/20" />
        </div>

        {/* Dark Gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/90 to-transparent"/>

        {/* Content */}
        <div className="relative z-10 p-7 sm:p-10 lg:p-14 max-w-2xl text-white">
          <p className="text-orange-500 font-semibold text-lg mb-3">
            Dineza Menu
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
            Explore Our
            <span className="block text-orange-500">Delicious Menu</span>
          </h1>

          <p className="mt-5 text-gray-300 text-base sm:text-lg leading-7 max-w-xl">
            Discover delicious meals made with fresh ingredients. Choose your
            favorite food and enjoy fast delivery.
          </p>

          {/* Small Info */}
          <div className="flex flex-wrap gap-6 mt-7">
            <div>
              <p className="text-2xl font-bold text-orange-500">50+</p>
              <p className="text-sm text-gray-300">Dishes</p>
            </div>

            <div>
              <p className="text-2xl font-bold text-orange-500">100%</p>
              <p className="text-sm text-gray-300">Fresh</p>
            </div>

            <div>
              <p className="text-2xl font-bold text-orange-500">Fast</p>
              <p className="text-sm text-gray-300">Delivery</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MenuHero;
