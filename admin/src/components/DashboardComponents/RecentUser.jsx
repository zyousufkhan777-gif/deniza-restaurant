import React, { useContext, useEffect } from "react";
import { AdminContext } from "../../context/AdminContext";

const RecentUsers = () => {
  const { handleUsers, users } = useContext(AdminContext);

  useEffect(() => {
    handleUsers();
  }, []);

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm">
      <h2 className="text-lg font-semibold mb-4">Recent Users</h2>

      <div className="flex flex-col gap-3">
        {Array.isArray(users) &&
          users.slice(0, 5).map((user) => (
            <div
              key={user._id}
              className="flex items-center justify-between border-b pb-3"
            >
              <div>
                <p className="font-medium text-gray-800">{user.name}</p>

                <p className="text-sm text-gray-500">{user.email}</p>
              </div>

              <span className="text-sm text-gray-400">User</span>
            </div>
          ))}
      </div>
    </div>
  );
};

export default RecentUsers;
