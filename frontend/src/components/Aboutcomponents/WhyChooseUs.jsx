import React from "react";
import { FiHeart, FiClock, FiStar, FiTruck } from "react-icons/fi";

const WhyChooseUs = () => {
  const features = [
    {
      icon: <FiHeart />,
      title: "Fresh & Delicious",
      description:
        "We use fresh ingredients to make every meal delicious and satisfying.",
    },
    {
      icon: <FiClock />,
      title: "Fast Service",
      description:
        "We make ordering simple and work hard to get your food to you quickly.",
    },
    {
      icon: <FiStar />,
      title: "Best Quality",
      description:
        "Quality and great taste are at the heart of everything we serve.",
    },
    {
      icon: <FiTruck />,
      title: "Easy Delivery",
      description:
        "Order your favorite meals easily and enjoy them wherever you are.",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-20">
      {/* Header */}
      <div data-aos="fade-up" className="text-center max-w-2xl mx-auto mb-12">
        <p className="text-orange-500 font-semibold">Why Dineza?</p>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-2">
          Why Choose Us
        </h2>

        <p className="text-gray-500 mt-4">
          We care about quality, taste, and making your food experience simple
          and enjoyable.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, index) => (
          <div
            key={feature.title}
            data-aos="fade-up"
            data-aos-delay={index * 100}
            className="
              group
              bg-white
              rounded-3xl
              p-7
              text-center
              shadow-md
              hover:shadow-xl
              transition-all duration-300
              hover:-translate-y-2
            "
          >
            {/* Icon */}
            <div
              className="
                w-16 h-16
                mx-auto
                flex items-center justify-center
                rounded-2xl
                bg-orange-100
                text-orange-500
                text-3xl
                transition-all duration-300
                group-hover:bg-orange-500
                group-hover:text-white
                group-hover:scale-110
              "
            >
              {feature.icon}
            </div>

            {/* Title */}
            <h3 className="text-xl font-bold mt-6 group-hover:text-orange-500 transition-colors">
              {feature.title}
            </h3>

            {/* Description */}
            <p className="text-gray-500 text-sm leading-6 mt-3">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;
