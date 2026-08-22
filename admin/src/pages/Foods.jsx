import { useContext, useEffect, useState } from "react";
import { AdminContext } from "../context/AdminContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";

const Foods = () => {
  const { backendUrl, atoken } = useContext(AdminContext);

  const [foods, setFoods] = useState([]);

  const navigate = useNavigate();

  // Get All Foods
  const handleFoods = async () => {
    try {
      const { data } = await axios.get(backendUrl + "api/admin/all-foods", {
        headers: {
          Authorization: `Bearer ${atoken}`,
        },
      });

      if (data.success) {
        setFoods(data.foods);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  // Delete Food
  const handleDelete = async (id) => {
    try {
      const { data } = await axios.post(
        backendUrl + `api/admin/delete-food/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${atoken}`,
          },
        },
      );

      if (data.success) {
        toast.success(data.message);

        handleFoods();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  useEffect(() => {
    handleFoods();
  }, []);

  return (
    <div className="p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">Foods</h1>

          <p className="text-sm text-gray-500 mt-1">
            Manage all restaurant foods
          </p>
        </div>

        <button
          onClick={() => navigate("/admin-panel/foods/add")}
          className="bg-black text-white px-5 py-2.5 rounded-lg hover:bg-gray-800 transition"
        >
          + Add Food
        </button>
      </div>

      {/* Foods */}
      {foods.length === 0 ? (
        <div className="bg-white rounded-xl p-10 text-center shadow-sm">
          <p className="text-gray-500">No foods found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {foods.map((food) => (
            <div
              key={food._id}
              className="bg-white rounded-xl overflow-hidden shadow-sm border"
            >
              {/* Image */}
              <div className="h-48 bg-gray-100">
                <img
                  src={food.image}
                  alt={food.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-4">
                <h2 className="font-semibold text-lg text-gray-800">
                  {food.name}
                </h2>

                <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                  {food.description}
                </p>

                <div className="flex items-center justify-between mt-4">
                  <span className="font-semibold text-gray-800">
                    ${food.price}
                  </span>

                  <span className="text-xs bg-gray-100 px-2 py-1 rounded-md">
                    {food.category}
                  </span>
                </div>

                {/* Actions */}
                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() =>
                      navigate(`/admin-panel/foods/edit/${food._id}`)
                    }
                    className="flex-1 border border-gray-300 py-2 rounded-lg hover:bg-gray-100 transition"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(food._id)}
                    className="flex-1 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Foods;
