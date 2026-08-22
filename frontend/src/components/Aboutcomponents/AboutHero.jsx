import React from "react";
import pizza from "../../assets/pizza.jpg";

const AboutHero = () => {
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
        <div className="absolute inset-0 md:left-1/2">
          <img
            src={pizza}
            alt="Dineza food"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/90 to-transparent" />

        {/* Content */}
        <div
          className="
            relative z-10
            p-7 sm:p-10 lg:p-14
            max-w-2xl
            text-white
          "
        >
          <p className="text-orange-400 font-semibold mb-3">
            About Dineza
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
            We Make Food
            <span className="block text-orange-500">
              More Enjoyable
            </span>
          </h1>

          <p className="mt-5 text-gray-300 text-base sm:text-lg max-w-xl">
            At Dineza, we bring delicious food and fast delivery together
            to make every meal simple, enjoyable, and memorable.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;