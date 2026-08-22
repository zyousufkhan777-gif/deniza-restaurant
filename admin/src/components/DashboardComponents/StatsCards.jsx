import React, { useContext, useEffect, useState } from "react";
import { AdminContext } from "../../context/AdminContext";
import axios from "axios";

import {
  LuUsers,
  LuShoppingCart,
  LuUtensils,
  LuMessageSquare,
  LuDollarSign,
} from "react-icons/lu";

const StatsCards = () => {
  const [cards, setCards] = useState([]);

  const { backendUrl, atoken } = useContext(AdminContext);

  const HandleCards = async () => {
    try {
      const { data } = await axios.get(backendUrl + "api/admin/dashboard", {
        headers: {
          Authorization: `Bearer ${atoken}`,
        },
      });

      if (data.success) {
        const dashboard = data.data;

        setCards([
          {
            title: "Total Users",
            value: dashboard.users,
            icon: LuUsers,
          },
          {
            title: "Total Orders",
            value: dashboard.orders,
            icon: LuShoppingCart,
          },
          {
            title: "Total Foods",
            value: dashboard.foods,
            icon: LuUtensils,
          },
          {
            title: "Total Contacts",
            value: dashboard.contacts,
            icon: LuMessageSquare,
          },
          {
            title: "Total Revenue",
            value: `R$ ${dashboard.revenue}`,
            icon: LuDollarSign,
          },
        ]);
      } else {
        console.log(data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    HandleCards();
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className="bg-white p-5 rounded-2xl shadow-md
                     transition-all duration-300
                     hover:-translate-y-1 hover:shadow-xl
                     flex items-center gap-4"
          >
            <div className="bg-orange-500 h-12 w-12 rounded-full flex items-center justify-center shrink-0">
              <Icon className="text-2xl text-white" />
            </div>

            <div>
              <p className="text-sm font-medium text-gray-500">{card.title}</p>

              <h2 className="mt-1 text-2xl font-bold text-gray-800">
                {card.value}
              </h2>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StatsCards;
