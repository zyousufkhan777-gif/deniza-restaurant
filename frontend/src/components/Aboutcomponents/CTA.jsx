import React from "react";
import { useNavigate } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

const CTA = () => {
  const navigate = useNavigate();

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-20">
      <div
        data-aos="fade-up"
        className="
          relative overflow-hidden
          bg-gray-900
          rounded-3xl
          px-6 py-12
          sm:px-10 sm:py-14
          lg:px-16 lg:py-16
          text-center
        "
      >
        {/* Decorative circles */}
        <div className="absolute -top-20 -left-20 w-40 h-40 bg-orange-500/20 rounded-full" />

        <div className="absolute -bottom-24 -right-20 w-52 h-52 bg-orange-500/20 rounded-full" />

        {/* Content */}
        <div className="relative z-10 max-w-2xl mx-auto text-white">
          <p className="text-orange-500 font-semibold mb-3">
            Ready to Eat?
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            Your Favorite Food
            <span className="block text-orange-500">
              Is Waiting For You
            </span>
          </h2>

          <p className="text-gray-400 mt-5 text-base sm:text-lg">
            Discover delicious meals, choose your favorite dish, and
            enjoy a great food experience with Dineza.
          </p>

          {/* Button */}
          <button
            onClick={() => {navigate("/menu"), scrollTo(0,0)}}
            className="
              mt-8
              inline-flex items-center gap-3
              bg-orange-500
              hover:bg-orange-600
              text-white
              font-semibold
              px-6 py-3
              rounded-xl
              transition-all duration-300
              hover:scale-105
              cursor-pointer
            "
          >
            Explore Menu
            <FiArrowRight className="text-xl" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTA;