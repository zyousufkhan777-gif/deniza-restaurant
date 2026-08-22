import React from "react";
import hero from "../../assets/hero.png";
import { useNavigate } from "react-router-dom";
import  Aos from 'aos'
const Hero = () => {
    const navigate = useNavigate('')
  return (
    <section data-aos='fade-up' className="max-w-7xl mx-auto px-8 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-12 bg-amber-50 rounded-2xl overflow-hidden">
        {/* Content */}
        <div data-aos='fade-up' className="p-6 sm:p-8 lg:p-12">
          <div className="flex flex-col gap-5">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-orange-500">
              Welcome to Dineza
            </h2>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Delicious Food,
              <span className="block text-orange-600">Fast Delivery</span>
            </h1>

            <p className="max-w-md text-base sm:text-lg leading-7 text-gray-600">
              Order your favorite meals from the best restaurants and get them
              delivered to your doorstep.
            </p>
          </div>

          {/* Buttons */}
          <div  className="flex flex-wrap gap-4 pt-6">
            <button  onClick={() => navigate('/menu')} className="rounded-2xl border border-gray-400 px-20 py-3 transition duration-300 cursor-pointer hover:scale-105 hover:bg-gray-100">
              View Menu
            </button>
          </div>
        </div>

        {/* Image */}
        <div className="w-full">
          <img
            src={hero}
            alt="Delicious burger"
            className="h-full w-full rounded-2xl object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
