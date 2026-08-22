import React from "react";

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Ahmed Khan",
      role: "Customer",
      comment:
        "The food was delicious and the delivery was really fast. I will definitely order again!",
      rating: 5,
    },
    {
      id: 2,
      name: "Sarah Williams",
      role: "Customer",
      comment:
        "Amazing food, great service, and everything arrived fresh and hot.",
      rating: 5,
    },
    {
      id: 3,
      name: "David Smith",
      role: "Customer",
      comment:
        "Dineza makes ordering food so easy. The quality and taste were excellent.",
      rating: 4,
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-16">
      {/* Title */}
      <div data-aos="fade-up" className="text-center mb-10">
        <p className="text-orange-500 font-semibold">Testimonials</p>

        <h2 className="text-3xl sm:text-4xl font-bold">
          What Our Customers Say
        </h2>

        <p className="text-gray-500 mt-3">
          See what our happy customers think about Dineza
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((item, index) => (
          <div
            key={item.id}
            data-aos="fade-up"
            data-aos-delay={index * 100}
            className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300"
          >
            {/* Rating */}
            <div className="text-orange-500 text-lg mb-4">
              {"★".repeat(item.rating)}
            </div>

            {/* Comment */}
            <p className="text-gray-600 leading-7">{item.comment}</p>

            {/* User */}
            <div className="mt-6">
              <h3 className="font-bold text-lg">{item.name}</h3>

              <p className="text-sm text-gray-500">{item.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
