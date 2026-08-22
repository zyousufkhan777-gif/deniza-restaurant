import React from "react";
import storyImage from "../../assets/storyImage.jpg";
const OurStory = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        {/* Image */}
        <div data-aos="fade-right" className="relative">
          <img
            src={storyImage}
            alt="Dineza restaurant food"
            className="w-full h-[350px] sm:h-[450px] object-cover rounded-3xl shadow-lg"
          />

          {/* Experience Badge */}
          <div className="absolute -bottom-5 -right-3 sm:right-6 bg-orange-500 text-white rounded-2xl px-6 py-4 shadow-lg">
            <p className="text-2xl font-bold">Fresh</p>
            <p className="text-sm">Every Day</p>
          </div>
        </div>

        {/* Content */}
        <div data-aos="fade-left">
          <p className="text-orange-500 font-semibold mb-2">Our Story</p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            Good Food Brings
            <span className="block text-orange-500">People Together</span>
          </h2>

          <p className="text-gray-600 mt-6 leading-7">
            Dineza started with a simple idea: make delicious food easy to
            discover and order. We wanted to create a place where everyone could
            enjoy their favorite meals without the hassle.
          </p>

          <p className="text-gray-600 mt-4 leading-7">
            From fresh ingredients to careful preparation, we focus on quality
            and great taste. Every meal we serve is made with care because we
            believe good food can make every day better.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-5 mt-8">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-orange-500">
                10+
              </h3>
              <p className="text-sm text-gray-500 mt-1">Food Choices</p>
            </div>

            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-orange-500">
                5K+
              </h3>
              <p className="text-sm text-gray-500 mt-1">Happy Customers</p>
            </div>

            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-orange-500">
                30+
              </h3>
              <p className="text-sm text-gray-500 mt-1">Food Partners</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurStory;
