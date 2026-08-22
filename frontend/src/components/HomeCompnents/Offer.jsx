import React from "react";
import { useNavigate } from "react-router-dom";

const Offer = () => {
  const navigate = useNavigate();

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-16">
      <div
        data-aos="fade-up"
        className="bg-orange-500 rounded-3xl px-6 py-10 sm:px-10 lg:px-16 flex flex-col md:flex-row items-center justify-between gap-8 text-white"
      >
        {/* Content */}
        <div>
          <p className="font-semibold text-orange-100">SPECIAL OFFER</p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-2">
            Get 20% OFF
          </h2>

          <p className="text-lg mt-3">Your first order with Dineza</p>

          <p className="mt-4">
            Use code{" "}
            <span className="font-bold bg-white text-orange-500 px-3 py-1 rounded-lg">
              DINEZA20
            </span>
          </p>
        </div>

        {/* Button */}
        <button
          onClick={() => {navigate("/menu"), scrollTo(0,0)}}
          className="bg-white text-orange-500 px-7 py-3 rounded-2xl font-semibold transition-all duration-300 hover:scale-105 hover:bg-gray-100"
        >
          Order Now
        </button>
      </div>
    </section>
  );
};

export default Offer;
