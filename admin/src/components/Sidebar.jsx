import React from "react";
import { NavLink } from "react-router-dom";
import {
  MdDashboard,
  MdFastfood,
  MdShoppingCart,
  MdPeople,
  MdContacts,
  MdClose,
} from "react-icons/md";

const Sidebar = ({ open, setOpen }) => {
  const menuItems = [
    {
      name: "Dashboard",
      path: "/admin-panel",
      icon: <MdDashboard size={21} />,
    },
    {
      name: "Foods",
      path: "/admin-panel/foods",
      icon: <MdFastfood size={21} />,
    },
    {
      name: "Orders",
      path: "/admin-panel/orders",
      icon: <MdShoppingCart size={21} />,
    },
    {
      name: "Users",
      path: "/admin-panel/users",
      icon: <MdPeople size={21} />,
    },
    {
      name: "Contacts",
      path: "/admin-panel/contacts",
      icon: <MdContacts size={21} />,
    },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
        ></div>
      )}

      <aside
        className={`
          fixed md:static
          top-0 left-0
          z-50
          w-64
          bg-[#111827]
          text-white
          flex flex-col
          transform transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        {/* Mobile close */}
        <div className="flex items-center justify-between p-5 md:hidden">
          <h2 className="text-lg font-bold">Dineza Admin</h2>

          <button onClick={() => setOpen(false)} className="text-white">
            <MdClose size={25} />
          </button>
        </div>

        {/* Menu */}
        <nav className="flex flex-col gap-2 p-4 flex-1">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                  isActive
                    ? "bg-orange-500 text-white"
                    : "text-gray-300 hover:bg-gray-800 hover:text-white"
                }`
              }
            >
              {item.icon}
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>

        {/* Bottom */}
        <div className="border-t border-gray-700 p-5 text-center text-sm text-gray-400">
          Dineza Admin Panel
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
